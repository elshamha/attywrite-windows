#!/usr/bin/env python3
import os
import time
from pathlib import Path
from datetime import datetime, timedelta
import stat

def format_size(size_bytes):
    """Convert bytes to human readable format"""
    for unit in ['B', 'KB', 'MB', 'GB']:
        if size_bytes < 1024:
            return f"{size_bytes:.1f} {unit}"
        size_bytes /= 1024
    return f"{size_bytes:.1f} TB"

def format_date(timestamp):
    """Format timestamp to readable date"""
    return datetime.fromtimestamp(timestamp).strftime('%Y-%m-%d %H:%M')

def is_safe_to_delete(filepath):
    """Check if file is safe to delete (not system critical)"""
    path_str = str(filepath).lower()
    
    # Never delete these critical paths
    critical_paths = [
        '/system', '/usr', '/bin', '/sbin', '/etc', '/var/log',
        '/applications', '/library', '/volumes'
    ]
    
    for critical in critical_paths:
        if path_str.startswith(critical):
            return False
    
    return True

def find_old_worthless_files(directory_path, days_old=30):
    """Find old files that are likely worthless"""
    
    # File patterns that are typically worthless when old
    worthless_patterns = {
        # Temporary files
        '*.tmp', '*.temp', '*.cache', '*.bak', '*.backup',
        # Log files
        '*.log', '*.out', '*.err',
        # Build artifacts  
        '*.pyc', '*.pyo', '*.class', '*.o', '*.obj',
        # OS files
        '.DS_Store', 'Thumbs.db', 'desktop.ini',
        # Archive extractions
        '__MACOSX',
        # Editor temp files
        '*~', '*.swp', '*.swo', '.#*',
        # Package manager caches
        '.npm', '.yarn', '.pip',
        # Development
        '.coverage', '*.prof', '*.trace'
    }
    
    # Directories that often contain worthless files
    worthless_dirs = {
        '__pycache__', '.pytest_cache', '.mypy_cache',
        'node_modules/.cache', '.sass-cache', '.parcel-cache',
        'coverage', '.coverage', 'htmlcov',
        '.tox', '.nox', 'build', 'dist', '.eggs',
        'logs', 'log', 'temp', 'tmp', 'cache'
    }
    
    cutoff_time = time.time() - (days_old * 24 * 60 * 60)
    old_files = []
    
    print(f"Scanning for files older than {days_old} days...")
    print(f"Cutoff date: {format_date(cutoff_time)}")
    print("-" * 50)
    
    total_size = 0
    file_count = 0
    
    for root, dirs, files in os.walk(directory_path):
        # Skip common directories we don't want to touch
        dirs[:] = [d for d in dirs if d not in {
            '.git', '.svn', '.hg', 'venv', '.venv', 'env',
            'Library', 'Applications', 'System'
        }]
        
        root_path = Path(root)
        
        # Check if we're in a worthless directory
        in_worthless_dir = any(worthless_dir in root.lower() for worthless_dir in worthless_dirs)
        
        for filename in files:
            filepath = root_path / filename
            
            if not is_safe_to_delete(filepath):
                continue
                
            try:
                stat_info = filepath.stat()
                mtime = stat_info.st_mtime
                size = stat_info.st_size
                
                # Check if file is old enough
                if mtime < cutoff_time:
                    file_extension = filepath.suffix.lower()
                    file_pattern = filename.lower()
                    
                    # Check if it matches worthless patterns
                    is_worthless = (
                        any(filepath.match(pattern) for pattern in worthless_patterns) or
                        in_worthless_dir or
                        file_extension in ['.tmp', '.log', '.cache', '.bak'] or
                        filename.startswith('.') and len(filename) > 1
                    )
                    
                    # Special cases for large old files
                    if size > 100 * 1024 * 1024:  # Files larger than 100MB
                        age_days = (time.time() - mtime) / (24 * 60 * 60)
                        if age_days > 90:  # Older than 3 months
                            is_worthless = True
                    
                    if is_worthless:
                        old_files.append({
                            'path': str(filepath),
                            'size': size,
                            'modified': mtime,
                            'age_days': (time.time() - mtime) / (24 * 60 * 60),
                            'reason': get_worthless_reason(filepath, in_worthless_dir, size, mtime)
                        })
                        total_size += size
                        file_count += 1
                        
                        if file_count % 100 == 0:
                            print(f"Found {file_count} old files...", end='\r')
                            
            except (OSError, IOError, PermissionError):
                continue
    
    return old_files, total_size

def get_worthless_reason(filepath, in_worthless_dir, size, mtime):
    """Determine why a file is considered worthless"""
    filename = filepath.name.lower()
    age_days = (time.time() - mtime) / (24 * 60 * 60)
    
    if in_worthless_dir:
        return "In cache/temp directory"
    elif filename.endswith(('.tmp', '.temp', '.bak', '.backup')):
        return "Temporary/backup file"
    elif filename.endswith(('.log', '.out', '.err')):
        return "Log file"
    elif filename.endswith(('.pyc', '.pyo', '.class', '.o')):
        return "Compiled/build artifact"
    elif filename in ['.ds_store', 'thumbs.db', 'desktop.ini']:
        return "OS metadata file"
    elif filename.startswith('.') and len(filename) > 1:
        return "Hidden system file"
    elif size > 100 * 1024 * 1024 and age_days > 90:
        return f"Large old file ({format_size(size)}, {age_days:.0f} days old)"
    else:
        return f"Old file ({age_days:.0f} days old)"

def main():
    import sys
    
    if len(sys.argv) > 1:
        search_path = sys.argv[1]
    else:
        search_path = os.getcwd()
    
    days_old = 30
    if len(sys.argv) > 2:
        days_old = int(sys.argv[2])
    
    if not os.path.exists(search_path):
        print(f"Error: Path '{search_path}' does not exist")
        return
    
    print("OLD FILE FINDER")
    print("=" * 50)
    print(f"Searching in: {search_path}")
    
    old_files, total_size = find_old_worthless_files(search_path, days_old)
    
    if not old_files:
        print("No old worthless files found!")
        return
    
    # Sort by size (largest first)
    old_files.sort(key=lambda x: x['size'], reverse=True)
    
    print(f"\nFound {len(old_files):,} old worthless files")
    print(f"Total size: {format_size(total_size)}")
    print("=" * 80)
    
    # Show top 20 largest files
    print("\nTOP 20 LARGEST OLD FILES:")
    print("-" * 80)
    for i, file_info in enumerate(old_files[:20], 1):
        print(f"{i:2d}. {format_size(file_info['size']):>10} | {format_date(file_info['modified'])} | {file_info['reason']}")
        print(f"     {file_info['path']}")
        print()
    
    if len(old_files) > 20:
        print(f"... and {len(old_files) - 20:,} more files")
    
    print(f"\nTo remove these files, run:")
    print(f"python3 cleanup_old_files.py '{search_path}' {days_old}")

if __name__ == "__main__":
    main()