#!/usr/bin/env python3
import os
import hashlib
import sys
from collections import defaultdict
from pathlib import Path

def calculate_file_hash(filepath):
    """Calculate SHA-256 hash of a file"""
    hash_sha256 = hashlib.sha256()
    try:
        with open(filepath, "rb") as f:
            for chunk in iter(lambda: f.read(4096), b""):
                hash_sha256.update(chunk)
        return hash_sha256.hexdigest()
    except (IOError, OSError):
        return None

def find_duplicates(directory_path, min_size=1024):
    """Find duplicate files by hash, ignoring files smaller than min_size bytes"""
    file_hashes = defaultdict(list)
    total_files = 0
    
    print(f"Scanning directory: {directory_path}")
    print(f"Minimum file size: {min_size} bytes")
    print("-" * 50)
    
    # Walk through all files
    for root, dirs, files in os.walk(directory_path):
        # Skip common directories that shouldn't be touched
        dirs[:] = [d for d in dirs if d not in {
            '.git', 'node_modules', '__pycache__', '.DS_Store', 
            'venv', '.env', 'staticfiles', 'LogFiles'
        }]
        
        for filename in files:
            filepath = os.path.join(root, filename)
            
            try:
                file_size = os.path.getsize(filepath)
                if file_size < min_size:
                    continue
                    
                total_files += 1
                if total_files % 100 == 0:
                    print(f"Processed {total_files} files...", end='\r')
                
                file_hash = calculate_file_hash(filepath)
                if file_hash:
                    file_hashes[file_hash].append((filepath, file_size))
                    
            except (OSError, IOError):
                continue
    
    print(f"\nProcessed {total_files} files total.")
    
    # Find duplicates
    duplicates = {hash_val: files for hash_val, files in file_hashes.items() if len(files) > 1}
    
    return duplicates

def format_size(size_bytes):
    """Convert bytes to human readable format"""
    for unit in ['B', 'KB', 'MB', 'GB']:
        if size_bytes < 1024:
            return f"{size_bytes:.1f} {unit}"
        size_bytes /= 1024
    return f"{size_bytes:.1f} TB"

def main():
    if len(sys.argv) > 1:
        search_path = sys.argv[1]
    else:
        search_path = os.getcwd()
    
    if not os.path.exists(search_path):
        print(f"Error: Path '{search_path}' does not exist")
        return
    
    print("DUPLICATE FILE FINDER")
    print("=" * 50)
    
    duplicates = find_duplicates(search_path)
    
    if not duplicates:
        print("No duplicate files found!")
        return
    
    total_wasted_space = 0
    duplicate_count = 0
    
    print(f"\nFound {len(duplicates)} sets of duplicate files:")
    print("=" * 50)
    
    for hash_val, files in duplicates.items():
        files.sort(key=lambda x: x[1], reverse=True)  # Sort by size, largest first
        file_size = files[0][1]
        wasted_space = file_size * (len(files) - 1)
        total_wasted_space += wasted_space
        duplicate_count += len(files) - 1
        
        print(f"\nDuplicate set (Size: {format_size(file_size)}, Wasted: {format_size(wasted_space)}):")
        for i, (filepath, size) in enumerate(files):
            status = "KEEP" if i == 0 else "DUPLICATE"
            print(f"  [{status}] {filepath}")
    
    print("\n" + "=" * 50)
    print(f"SUMMARY:")
    print(f"Total duplicate files: {duplicate_count}")
    print(f"Total wasted space: {format_size(total_wasted_space)}")
    print(f"Total duplicate sets: {len(duplicates)}")
    
    print(f"\nTo remove duplicates, run:")
    print(f"python3 remove_duplicates.py '{search_path}'")

if __name__ == "__main__":
    main()