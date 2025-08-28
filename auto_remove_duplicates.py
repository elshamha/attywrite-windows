#!/usr/bin/env python3
import os
import sys
from find_duplicates import find_duplicates, format_size

def safe_remove_file(filepath):
    """Safely remove a file with error handling"""
    try:
        os.remove(filepath)
        return True
    except (OSError, IOError) as e:
        print(f"    ERROR: Could not remove {filepath}: {e}")
        return False

def main():
    if len(sys.argv) > 1:
        search_path = sys.argv[1]
    else:
        search_path = os.getcwd()
    
    if not os.path.exists(search_path):
        print(f"Error: Path '{search_path}' does not exist")
        return
    
    print("AUTOMATIC DUPLICATE FILE REMOVER")
    print("=" * 50)
    
    # Find duplicates
    duplicates = find_duplicates(search_path)
    
    if not duplicates:
        print("No duplicate files found!")
        return
    
    total_wasted_space = 0
    files_to_remove = []
    
    # Collect files to remove (all but the first in each set)
    for hash_val, files in duplicates.items():
        files.sort(key=lambda x: x[1], reverse=True)  # Sort by size, largest first
        file_size = files[0][1]
        total_wasted_space += file_size * (len(files) - 1)
        
        # Add all but the first file to removal list
        for filepath, size in files[1:]:
            files_to_remove.append(filepath)
    
    print(f"\nSUMMARY:")
    print(f"Duplicate sets found: {len(duplicates)}")
    print(f"Files to remove: {len(files_to_remove)}")
    print(f"Space to recover: {format_size(total_wasted_space)}")
    
    if not files_to_remove:
        print("No files to remove!")
        return
    
    # Remove files automatically
    print(f"\nRemoving {len(files_to_remove)} duplicate files...")
    removed_count = 0
    recovered_space = 0
    failed_files = []
    
    for i, filepath in enumerate(files_to_remove, 1):
        try:
            file_size = os.path.getsize(filepath)
            if safe_remove_file(filepath):
                removed_count += 1
                recovered_space += file_size
                if i % 500 == 0:
                    print(f"  Progress: {i}/{len(files_to_remove)} files processed...")
            else:
                failed_files.append(filepath)
        except OSError:
            failed_files.append(filepath)
    
    print(f"\n" + "=" * 50)
    print(f"COMPLETION SUMMARY:")
    print(f"Files successfully removed: {removed_count:,}/{len(files_to_remove):,}")
    print(f"Space recovered: {format_size(recovered_space)}")
    
    if failed_files:
        print(f"⚠️  {len(failed_files)} files could not be removed:")
        for failed_file in failed_files[:10]:  # Show first 10 failed files
            print(f"    {failed_file}")
        if len(failed_files) > 10:
            print(f"    ... and {len(failed_files) - 10} more")
    
    print(f"\n✅ Cleanup completed successfully!")
    print(f"   Freed up {format_size(recovered_space)} of disk space")

if __name__ == "__main__":
    main()