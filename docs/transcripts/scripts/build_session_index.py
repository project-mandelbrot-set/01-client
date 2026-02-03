#!/usr/bin/env python3
"""
Session Timeline Index Builder

Builds a chronological index of session transcripts using multiple timestamp sources:
1. Git commits mentioned in transcripts (highest precision)
2. Conversation ID matched to .pb file modification time
3. Date patterns in filename (e.g., 2026-01-08-session-name)
4. Export file modification time (fallback)

Usage:
    python3 build_session_index.py
    
Output: SESSION_INDEX.md in the transcripts directory (parent of scripts/)
"""

import os
import re
import sys
import subprocess
from pathlib import Path
from datetime import datetime
from collections import defaultdict


def get_pb_timestamps(conversations_dir: Path) -> dict:
    """Get modification timestamps for all .pb files."""
    timestamps = {}
    if not conversations_dir.exists():
        return timestamps
    
    for pb_file in conversations_dir.glob("*.pb"):
        conv_id = pb_file.stem
        mtime = pb_file.stat().st_mtime
        timestamps[conv_id] = datetime.fromtimestamp(mtime)
    
    return timestamps


def get_git_commit_timestamps(repo_dir: Path) -> dict:
    """Get timestamps for all commits in the repository."""
    timestamps = {}
    try:
        result = subprocess.run(
            ['git', 'log', '--format=%H %ci', '--all'],
            cwd=repo_dir,
            capture_output=True,
            text=True,
            timeout=30
        )
        if result.returncode == 0:
            for line in result.stdout.strip().split('\n'):
                if line:
                    parts = line.split(' ', 1)
                    if len(parts) == 2:
                        commit_hash = parts[0]
                        try:
                            # Parse "2026-01-09 10:47:36 -0700"
                            ts_str = parts[1].rsplit(' ', 1)[0]  # Remove timezone
                            ts = datetime.strptime(ts_str, '%Y-%m-%d %H:%M:%S')
                            # Store both full and short hash
                            timestamps[commit_hash] = ts
                            timestamps[commit_hash[:7]] = ts
                            timestamps[commit_hash[:8]] = ts
                            timestamps[commit_hash[:10]] = ts
                        except ValueError:
                            pass
    except (subprocess.TimeoutExpired, FileNotFoundError):
        pass
    
    return timestamps


def extract_conversation_ids(content: str) -> list[str]:
    """Extract potential conversation IDs (UUIDs) from transcript content."""
    uuid_pattern = r'[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}'
    return list(set(re.findall(uuid_pattern, content, re.IGNORECASE)))


def extract_git_commits(content: str) -> list[str]:
    """Extract git commit hashes from transcript content."""
    # Match: `abc1234` or commit abc1234 or hash abc1234
    commit_pattern = r'\b([0-9a-f]{7,40})\b'
    candidates = re.findall(commit_pattern, content.lower())
    
    # Filter: likely commits (7-12 chars, not UUID parts)
    commits = []
    for c in candidates:
        if 7 <= len(c) <= 12:
            commits.append(c)
    
    return list(set(commits))


def extract_filename_date(filename: str) -> datetime | None:
    """Extract date from filename like '2026-01-08-session-name.md'."""
    date_pattern = r'(\d{4}-\d{2}-\d{2})'
    match = re.search(date_pattern, filename)
    if match:
        try:
            return datetime.strptime(match.group(1), '%Y-%m-%d')
        except ValueError:
            pass
    return None


def check_summary_exists(title: str, summaries_dir: Path) -> bool:
    """Check if a summary file exists for this session."""
    summary_file = summaries_dir / f"{title}.summary.md"
    return summary_file.exists()


def build_index(transcripts_dir: Path, conversations_dir: Path, repo_dir: Path) -> str:
    """Build the session index document."""
    
    print("   Loading .pb timestamps...")
    pb_times = get_pb_timestamps(conversations_dir)
    print(f"   Found {len(pb_times)} conversation files")
    
    print("   Loading git commit timestamps...")
    commit_times = get_git_commit_timestamps(repo_dir)
    print(f"   Found {len(commit_times)} commit hashes")
    
    # Find all transcripts
    cleaned_dir = transcripts_dir / "cleaned"
    transcript_files = list(cleaned_dir.glob("*.cleaned.md")) if cleaned_dir.exists() else []
    
    sessions = []
    
    for tf in transcript_files:
        content = tf.read_text(encoding='utf-8')
        title = tf.stem.replace('.cleaned', '')
        
        # === Multi-source timestamp resolution ===
        timestamp = None
        source = None
        matched_id = None
        matched_commits = []
        
        # Source 1: Git commits (highest precision)
        commits_in_file = extract_git_commits(content)
        commit_timestamps = []
        for c in commits_in_file:
            if c in commit_times:
                commit_timestamps.append((c, commit_times[c]))
                matched_commits.append(c)
        
        if commit_timestamps:
            # Use the latest commit as the session timestamp
            commit_timestamps.sort(key=lambda x: x[1], reverse=True)
            timestamp = commit_timestamps[0][1]
            source = 'git'
        
        # Source 2: Conversation ID matched to .pb file
        if timestamp is None:
            conv_ids = extract_conversation_ids(content)
            for conv_id in conv_ids:
                if conv_id in pb_times:
                    if timestamp is None or pb_times[conv_id] > timestamp:
                        timestamp = pb_times[conv_id]
                        matched_id = conv_id
                        source = 'pb'
        elif matched_id is None:
            # Still record matched ID even if we have git timestamp
            conv_ids = extract_conversation_ids(content)
            for conv_id in conv_ids:
                if conv_id in pb_times:
                    matched_id = conv_id
                    break
        
        # Source 3: Filename date
        if timestamp is None:
            filename_date = extract_filename_date(tf.name)
            if filename_date:
                timestamp = filename_date
                source = 'filename'
        
        # Source 4: Export file mtime (fallback)
        if timestamp is None:
            complete_file = transcripts_dir / "complete" / tf.name.replace('.cleaned.md', '.md')
            if complete_file.exists():
                timestamp = datetime.fromtimestamp(complete_file.stat().st_mtime)
                source = 'export'
        
        # Check if summary exists
        has_summary = check_summary_exists(title, transcripts_dir / "summaries")
        
        sessions.append({
            'title': title,
            'has_summary': has_summary,
            'file': tf.name,
            'timestamp': timestamp,
            'source': source,
            'conv_id': matched_id,
            'commits': matched_commits[:5]  # Top 5 commits
        })
    
    # Sort by timestamp
    sessions.sort(key=lambda x: (x['timestamp'] is None, x['timestamp'] or datetime.min), reverse=True)
    
    # Group by date
    by_date = defaultdict(list)
    unknown = []
    
    for s in sessions:
        if s['timestamp']:
            date_key = s['timestamp'].strftime('%Y-%m-%d')
            by_date[date_key].append(s)
        else:
            unknown.append(s)
    
    # Source indicators
    source_icons = {
        'git': '🔀',      # Git commit
        'pb': '💬',       # Conversation file
        'filename': '📅',  # Filename date
        'export': '📤',   # Export time
    }
    
    # Build markdown
    lines = [
        "# Session Timeline Index",
        "",
        f"_Generated: {datetime.now().strftime('%Y-%m-%d %H:%M')}_",
        "",
        "This index provides chronological ordering of session transcripts.",
        "",
        "**Timestamp sources:** 🔀 Git commit | 💬 Conversation file | 📅 Filename | 📤 Export time",
        "",
    ]
    
    # By date, newest first
    for date_key in sorted(by_date.keys(), reverse=True):
        lines.append(f"## {date_key}")
        lines.append("")
        lines.append("| Time | Src | Session | Status |")
        lines.append("|------|-----|---------|--------|")
        
        day_sessions = sorted(by_date[date_key], key=lambda x: x['timestamp'], reverse=True)
        
        for s in day_sessions:
            time_str = s['timestamp'].strftime('%H:%M')
            src_icon = source_icons.get(s['source'], '❓')
            title_link = f"[{s['title']}](../cleaned/{s['file']})"
            status = '✅ Summarized' if s['has_summary'] else '📋 Pending'
            lines.append(f"| {time_str} | {src_icon} | {title_link} | {status} |")
        
        lines.append("")
    
    # Unknown timestamps
    if unknown:
        lines.append("## ❓ Unknown Timestamp")
        lines.append("")
        for s in unknown:
            lines.append(f"- [{s['title']}](../cleaned/{s['file']})")
        lines.append("")
    
    # Detailed mapping
    lines.append("---")
    lines.append("")
    lines.append("## Session Details")
    lines.append("")
    
    for s in sessions:
        if s['timestamp']:
            lines.append(f"### {s['title']}")
            lines.append("")
            ts = s['timestamp'].strftime('%Y-%m-%d %H:%M')
            src = s['source']
            lines.append(f"- **Timestamp:** {ts} (source: {src})")
            if s['conv_id']:
                lines.append(f"- **Conversation:** `{s['conv_id']}`")
            if s['commits']:
                commit_list = ', '.join(f"`{c}`" for c in s['commits'][:3])
                lines.append(f"- **Commits:** {commit_list}")
            lines.append("")
    
    return '\n'.join(lines)


def find_git_root(start_path: Path) -> Path | None:
    """Find the git repository root by walking up the directory tree."""
    current = start_path.resolve()
    while current != current.parent:
        if (current / '.git').exists():
            return current
        current = current.parent
    return None


def main():
    script_dir = Path(__file__).parent.resolve()
    # Parent is the transcripts directory
    transcripts_dir = script_dir.parent
    
    conversations_dir = Path("/config/.gemini/antigravity/conversations")
    repo_dir = find_git_root(script_dir) or script_dir
    
    if len(sys.argv) >= 2:
        conversations_dir = Path(sys.argv[1])
    
    print(f"📊 Building session index...")
    print(f"   Transcripts: {transcripts_dir}")
    print(f"   Conversations: {conversations_dir}")
    print(f"   Repository: {repo_dir}")
    
    index_content = build_index(transcripts_dir, conversations_dir, repo_dir)
    
    # Save index to scripts folder (same dir as this script)
    index_path = script_dir / "SESSION_INDEX.md"
    index_path.write_text(index_content, encoding='utf-8')
    
    print(f"✅ Saved to {index_path}")


if __name__ == "__main__":
    main()
