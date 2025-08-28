#!/usr/bin/env python3
import os
import sys
import shutil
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
    
    print("DUPLICATE FILE REMOVER")
    print("=" * 50)
    print("⚠️  WARNING: This will permanently delete duplicate files!")
    print("   Make sure you have backups of important data.")
    print()
    
    # Find duplicates first
    duplicates = find_duplicates(search_path)
    
    if not duplicates:
        print("No duplicate files found!")
        return
    
    total_wasted_space = 0
    files_to_remove = []
    
    print(f"\nFound {len(duplicates)} sets of duplicate files:")
    print("-" * 50)
    
    for hash_val, files in duplicates.items():
        files.sort(key=lambda x: x[1], reverse=True)  # Sort by size, largest first
        file_size = files[0][1]
        wasted_space = file_size * (len(files) - 1)
        total_wasted_space += wasted_space
        
        print(f"\nDuplicate set (Size: {format_size(file_size)}):")
        print(f"  [KEEP] {files[0][0]}")  # Keep the first (largest) file
        
        for filepath, size in files[1:]:
            print(f"  [REMOVE] {filepath}")
            files_to_remove.append(filepath)
    
    print(f"\n" + "=" * 50)
    print(f"SUMMARY:")
    print(f"Files to remove: {len(files_to_remove)}")
    print(f"Space to recover: {format_size(total_wasted_space)}")
    
    if not files_to_remove:
        print("No files to remove!")
        return
    
    # Confirmation
    print(f"\n⚠️  About to remove {len(files_to_remove)} duplicate files")
    print(f"   This will free up {format_size(total_wasted_space)} of space")
    
    while True:
        response = input("\nProceed with removal? [y/N]: ").lower().strip()
        if response in ['y', 'yes']:
            break
        elif response in ['n', 'no', '']:
            print("Operation cancelled.")
            return
        else:
            print("Please enter 'y' for yes or 'n' for no.")
    
    # Remove files
    print(f"\nRemoving {len(files_to_remove)} duplicate files...")
    removed_count = 0
    recovered_space = 0
    
    for filepath in files_to_remove:
        try:
            file_size = os.path.getsize(filepath)
            if safe_remove_file(filepath):
                removed_count += 1
                recovered_space += file_size
                print(f"  ✓ Removed: {filepath}")
            else:
                print(f"  ✗ Failed: {filepath}")
        except OSError:
            print(f"  ✗ Failed: {filepath} (could not get size)")
    
    print(f"\n" + "=" * 50)
    print(f"COMPLETION SUMMARY:")
    print(f"Files successfully removed: {removed_count}/{len(files_to_remove)}")
    print(f"Space recovered: {format_size(recovered_space)}")
    
    if removed_count < len(files_to_remove):
        print(f"⚠️  {len(files_to_remove) - removed_count} files could not be removed")

if __name__ == "__main__":
    main()