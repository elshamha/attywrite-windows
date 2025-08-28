#!/usr/bin/env python3
import os
import sys
from find_old_files import find_old_worthless_files, format_size, format_date

def safe_remove_file(filepath):
    """Safely remove a file with error handling"""
    try:
        os.remove(filepath)
        return True
    except (OSError, IOError, PermissionError) as e:
        print(f"    ERROR: Could not remove {filepath}: {e}")
        return False

def main():
    if len(sys.argv) < 2:
        print("Usage: python3 cleanup_old_files.py <directory> [days_old]")
        print("Example: python3 cleanup_old_files.py /Users/elshamha/attywrite-4 30")
        return
    
    search_path = sys.argv[1]
    days_old = 30
    if len(sys.argv) > 2:
        days_old = int(sys.argv[2])
    
    if not os.path.exists(search_path):
        print(f"Error: Path '{search_path}' does not exist")
        return
    
    print("OLD FILE CLEANUP TOOL")
    print("=" * 50)
    print(f"⚠️  WARNING: This will permanently delete old files!")
    print(f"   Searching in: {search_path}")
    print(f"   Files older than: {days_old} days")
    print()
    
    # Find old files
    old_files, total_size = find_old_worthless_files(search_path, days_old)
    
    if not old_files:
        print("No old worthless files found!")
        return
    
    print(f"\nFound {len(old_files):,} old worthless files")
    print(f"Total size to recover: {format_size(total_size)}")
    
    # Group files by reason for better organization
    files_by_reason = {}
    for file_info in old_files:
        reason = file_info['reason']
        if reason not in files_by_reason:
            files_by_reason[reason] = []
        files_by_reason[reason].append(file_info)
    
    print(f"\nBreakdown by type:")
    for reason, files in files_by_reason.items():
        size = sum(f['size'] for f in files)
        print(f"  {reason}: {len(files):,} files, {format_size(size)}")
    
    print(f"\n" + "=" * 50)
    print("PREVIEW - Top 10 largest files to be removed:")
    old_files.sort(key=lambda x: x['size'], reverse=True)
    for i, file_info in enumerate(old_files[:10], 1):
        print(f"{i:2d}. {format_size(file_info['size']):>10} | {file_info['reason']}")
        print(f"     {file_info['path']}")
    
    # Auto-remove files (be very careful here)
    print(f"\n" + "=" * 50)
    print(f"AUTOMATIC CLEANUP")
    print(f"Removing {len(old_files):,} old files...")
    
    removed_count = 0
    recovered_space = 0
    failed_files = []
    
    for i, file_info in enumerate(old_files, 1):
        filepath = file_info['path']
        size = file_info['size']
        
        try:
            if safe_remove_file(filepath):
                removed_count += 1
                recovered_space += size
                if i % 100 == 0:
                    print(f"  Progress: {i:,}/{len(old_files):,} files processed...")
            else:
                failed_files.append(filepath)
        except Exception as e:
            failed_files.append(filepath)
            print(f"  Error removing {filepath}: {e}")
    
    print(f"\n" + "=" * 50)
    print(f"CLEANUP SUMMARY:")
    print(f"Files successfully removed: {removed_count:,}/{len(old_files):,}")
    print(f"Space recovered: {format_size(recovered_space)}")
    
    if failed_files:
        print(f"⚠️  {len(failed_files)} files could not be removed:")
        for failed_file in failed_files[:5]:  # Show first 5 failed files
            print(f"    {failed_file}")
        if len(failed_files) > 5:
            print(f"    ... and {len(failed_files) - 5} more")
    
    print(f"\n✅ Old file cleanup completed!")
    print(f"   Freed up {format_size(recovered_space)} of disk space")

if __name__ == "__main__":
    main()