#!/usr/bin/env python3
"""
Backfill Brain Artifacts into Existing Summaries

One-off script to update existing summary files with brain artifacts
that were added to cleaned transcripts after the summaries were created.

Usage:
    python3 backfill_brain_artifacts.py
    
    Or dry-run to see what would be updated:
    python3 backfill_brain_artifacts.py --dry-run
"""

import sys
from pathlib import Path


def extract_brain_artifacts_section(content: str) -> str | None:
    """Extract the 'Resolved Brain Artifacts' section from a cleaned transcript."""
    marker = "## Resolved Brain Artifacts"
    if marker not in content:
        return None
    
    # Find the section
    idx = content.find(marker)
    return content[idx:]


def has_brain_artifacts_section(content: str) -> bool:
    """Check if a summary already has brain artifacts."""
    return "## Resolved Brain Artifacts" in content


def main():
    dry_run = "--dry-run" in sys.argv
    
    script_dir = Path(__file__).parent.resolve()
    transcripts_dir = script_dir.parent
    cleaned_dir = transcripts_dir / "cleaned"
    summaries_dir = transcripts_dir / "summaries"
    
    if not cleaned_dir.exists():
        print("❌ No cleaned/ directory found")
        return
    
    if not summaries_dir.exists():
        print("❌ No summaries/ directory found")
        return
    
    updated = 0
    skipped_no_artifacts = 0
    skipped_already_has = 0
    skipped_no_summary = 0
    
    for cleaned_file in sorted(cleaned_dir.glob("*.cleaned.md")):
        # Derive session name
        session_name = cleaned_file.stem.replace('.cleaned', '')
        summary_file = summaries_dir / f"{session_name}.summary.md"
        
        # Read cleaned transcript
        cleaned_content = cleaned_file.read_text(encoding='utf-8')
        
        # Check for brain artifacts in cleaned file
        artifacts_section = extract_brain_artifacts_section(cleaned_content)
        if not artifacts_section:
            print(f"⏭  {session_name}: No brain artifacts in cleaned transcript")
            skipped_no_artifacts += 1
            continue
        
        # Check if summary exists
        if not summary_file.exists():
            print(f"⏭  {session_name}: No summary file exists yet")
            skipped_no_summary += 1
            continue
        
        # Read summary
        summary_content = summary_file.read_text(encoding='utf-8')
        
        # Check if summary already has brain artifacts
        if has_brain_artifacts_section(summary_content):
            print(f"⏭  {session_name}: Summary already has brain artifacts")
            skipped_already_has += 1
            continue
        
        # Append brain artifacts to summary
        new_summary = summary_content.rstrip() + "\n\n---\n\n" + artifacts_section
        
        if dry_run:
            print(f"🔍 {session_name}: Would add brain artifacts section")
        else:
            summary_file.write_text(new_summary, encoding='utf-8')
            print(f"✅ {session_name}: Added brain artifacts section")
        
        updated += 1
    
    print()
    print("=" * 50)
    print(f"Updated: {updated}")
    print(f"Skipped (no artifacts in transcript): {skipped_no_artifacts}")
    print(f"Skipped (summary already has artifacts): {skipped_already_has}")
    print(f"Skipped (no summary file yet): {skipped_no_summary}")
    
    if dry_run and updated > 0:
        print()
        print("💡 Run without --dry-run to apply changes")


if __name__ == "__main__":
    main()
