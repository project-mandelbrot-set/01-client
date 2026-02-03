#!/usr/bin/env python3
"""
Transcript Cleaner

This script cleans raw transcript markdown files from the parent transcripts/
directory and outputs them to a ../cleaned subdirectory. It's designed to be 
idempotent:
- Creates the ../cleaned directory if it doesn't exist
- Skips files that already have a cleaned version
- To regenerate a cleaned file, delete it from ../cleaned and re-run

Usage:
    Run from the scripts folder:
    $ python3 clean_transcripts.py
    
    Or specify a pattern:
    $ python3 clean_transcripts.py "*.md"
"""

import re
import os
import sys
import glob
from pathlib import Path


def clean_content(text):
    """Clean transcript content by removing noise and consolidating planner responses."""
    
    # Multi-line noise patterns (using re.DOTALL and re.MULTILINE)
    text = re.sub(r"^\*User accepted the command .*?\*$\n?", "", text, flags=re.DOTALL | re.MULTILINE)
    text = re.sub(r"^\*Listed directory .*?\*$\n?", "", text, flags=re.DOTALL | re.MULTILINE)
    
    # Single-line noise patterns
    noise_patterns = [
        r"^\*Edited relevant file\*$",
        r"^\*Searched filesystem\*$",
        r"^\*Checked command status\*$",
        r"^\*Grep searched codebase\*$",
    ]
    
    # Pattern to extract Viewed links
    viewed_pattern = r"^\*Viewed \[(.*?)\]\((.*?)\) \*$"
    
    lines = text.splitlines()
    viewed_links = set()
    
    # First pass: extract viewed links and collect blocks
    blocks = []
    pre_header_lines = []
    current_header = None
    
    for line in lines:
        stripped_line = line.strip()
        
        # Check for noise
        is_noise = False
        for pattern in noise_patterns:
            if re.match(pattern, stripped_line):
                is_noise = True
                break
        if is_noise:
            continue
            
        # Check for Viewed links
        match = re.match(viewed_pattern, stripped_line)
        if match:
            filename = match.group(1)
            url = match.group(2)
            viewed_links.add(f"- [{filename}]({url})")
            continue
            
        if stripped_line in ["### Planner Response", "### User Input"]:
            current_header = stripped_line
            blocks.append((current_header, []))
            continue
            
        if current_header:
            blocks[-1][1].append(line)
        else:
            pre_header_lines.append(line)
            
    # Second pass: categorize each block
    categorized_blocks = []
    for orig_header, blk_lines in blocks:
        if orig_header == "### Planner Response":
            has_subheaders = any(l.strip().startswith('#') for l in blk_lines)
            header = "### Detailed Planner Response" if has_subheaders else "### Summarize Planner Response"
        else:
            header = orig_header
        categorized_blocks.append((header, blk_lines))
            
    # Third pass: consolidate consecutive blocks of same type
    consolidated = []
    for header, blk_lines in categorized_blocks:
        if consolidated and consolidated[-1]['type'] == header:
            consolidated[-1]['responses'].append(blk_lines)
        else:
            consolidated.append({
                'type': header,
                'responses': [blk_lines]
            })
            
    # Fourth pass: format
    cleaned_lines = pre_header_lines
    for block in consolidated:
        header = block['type']
        
        if cleaned_lines and cleaned_lines[-1].strip() != "":
            cleaned_lines.append("")
        cleaned_lines.append(header)
        
        for resp in block['responses']:
            first_content = True
            for line in resp:
                if line.strip() == "":
                    continue
                if first_content:
                    cleaned_lines.append(f"- {line}")
                    first_content = False
                else:
                    cleaned_lines.append(line)
                    
    # Reconstruct text
    result = "\n".join(cleaned_lines)
    
    # Remove excessive newlines (more than 2)
    result = re.sub(r"\n{3,}", "\n\n", result)
    
    # Add consolidated Viewed links
    if viewed_links:
        result = result.rstrip() + "\n\n## Files Viewed\n"
        for link in sorted(list(viewed_links)):
            result += link + "\n"
            
    return result


def extract_conversation_ids(content):
    """Extract potential conversation IDs (UUIDs) from transcript content."""
    uuid_pattern = r'[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}'
    return list(set(re.findall(uuid_pattern, content, re.IGNORECASE)))


def find_resolved_artifacts(conv_ids):
    """Find .resolved artifacts in the brain directory for given conversation IDs."""
    # Cross-platform brain directory detection
    if os.name == 'nt':  # Windows
        brain_dir = Path(os.environ.get('USERPROFILE', '')) / '.gemini' / 'antigravity' / 'brain'
    else:  # Linux/Mac (container environment)
        brain_dir = Path("/config/.gemini/antigravity/brain")
    artifacts = []
    
    if not brain_dir.exists():
        return artifacts
        
    for conv_id in conv_ids:
        conv_dir = brain_dir / conv_id
        if conv_dir.exists():
            for resolved_file in conv_dir.glob("*.resolved"):
                artifacts.append({
                    'path': resolved_file,
                    'content': resolved_file.read_text(encoding='utf-8'),
                    'name': resolved_file.name.replace('.resolved', '')
                })
                
    return artifacts


def get_cleaned_basename(original_name):
    """Convert original filename to cleaned filename."""
    stem = Path(original_name).stem
    return f"{stem}.cleaned.md"


def main():
    # Get the directory where the script lives (scripts/)
    script_dir = Path(__file__).parent.resolve()
    # Parent is the transcripts directory where raw files live
    transcripts_dir = script_dir.parent
    cleaned_dir = transcripts_dir / "cleaned"
    processing_dir = transcripts_dir / "processing"
    
    # Create directories if they don't exist
    cleaned_dir.mkdir(exist_ok=True)
    processing_dir.mkdir(exist_ok=True)
    
    # Determine which files to process
    if len(sys.argv) >= 2:
        pattern = sys.argv[1]
    else:
        pattern = "*.md"
    
    # Find all matching files in the transcripts directory (parent of scripts/)
    source_files = list(transcripts_dir.glob(pattern))
    
    # Filter out:
    # - Files already in subdirectories
    # - Files that are already .cleaned.md
    # - Infrastructure files (METHODOLOGY, SESSION_CATALOG, SESSION_INDEX)
    excluded_files = {'METHODOLOGY.md', 'SESSION_CATALOG.md', 'SESSION_INDEX.md'}
    source_files = [
        f for f in source_files
        if f.parent == transcripts_dir  # Only files in transcripts dir, not subdirs
        and not f.name.endswith('.cleaned.md')
        and f.suffix == '.md'
        and f.name not in excluded_files
    ]
    
    # Get existing cleaned files
    existing_cleaned = set(f.name for f in cleaned_dir.glob("*.cleaned.md"))
    
    processed = 0
    skipped = 0
    
    for source_file in source_files:
        cleaned_name = get_cleaned_basename(source_file.name)
        cleaned_path = cleaned_dir / cleaned_name
        
        # Skip if already cleaned
        if cleaned_name in existing_cleaned:
            print(f"⏭  Skipping {source_file.name} (already cleaned)")
            skipped += 1
            continue
            
        print(f"🧹 Cleaning {source_file.name}...")
        
        with open(source_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        cleaned = clean_content(content)
        
        # Check for brain artifacts
        conv_ids = extract_conversation_ids(content)
        artifacts = find_resolved_artifacts(conv_ids)
        
        if artifacts:
            print(f"   🧠 Found {len(artifacts)} resolved brain artifacts")
            cleaned += "\n\n---\n\n## Resolved Brain Artifacts\n"
            for artifact in artifacts:
                cleaned += f"\n### {artifact['name']}\n\n"
                cleaned += artifact['content']
                cleaned += "\n"
        
        with open(cleaned_path, 'w', encoding='utf-8') as f:
            f.write(cleaned)
            
        print(f"   ✅ Saved to cleaned/{cleaned_name}")
        
        # Move source file to processing folder
        processing_path = processing_dir / source_file.name
        source_file.rename(processing_path)
        print(f"   📦 Moved original to processing/{source_file.name}")
        
        processed += 1
    
    print()
    print(f"Done! Processed: {processed}, Skipped: {skipped}")
    
    if skipped > 0:
        print(f"💡 To regenerate skipped files, delete from ./cleaned and restore from ./processing")


if __name__ == "__main__":
    main()

