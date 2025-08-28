# Windows Transfer Guide for AttyWrite-4

## 🎯 Git LFS Setup Complete!

Git LFS has been successfully installed and configured for your repository.

### What's Configured for LFS:
- ✅ `*.zip` files (like your 123MB webdream-app.zip)
- ✅ `*.tar.gz` files (like your 118MB google-cloud-sdk archive)
- ✅ `*.sqlite3` and `*.db` database files
- ✅ `*.pdf` and `*.docx` documents  
- ✅ `*.mp4` and `*.mov` video files

---

## 🪟 Steps to Transfer to Windows PC

### Step 1: Push to GitHub with LFS
On your Mac, run:
```bash
git push origin main
```

This will upload all large files to Git LFS storage automatically.

### Step 2: Install Git LFS on Windows
On your Windows PC:

**Option A: Download from GitHub**
1. Go to https://git-lfs.github.io/
2. Download the Windows installer
3. Run the installer

**Option B: Using Chocolatey (if installed)**
```cmd
choco install git-lfs
```

**Option C: Using Winget**
```cmd
winget install GitHub.GitLFS
```

### Step 3: Configure Git LFS on Windows
Open Command Prompt or PowerShell:
```cmd
git lfs install
```

### Step 4: Clone the Repository on Windows
```cmd
git clone https://github.com/elshamha/attywrite.git attywrite-4
cd attywrite-4
```

Git LFS will automatically download the large files during the clone.

### Step 5: Verify LFS Files
Check that large files downloaded correctly:
```cmd
git lfs ls-files
dir /s *.zip
```

---

## 🐍 Python Environment Setup on Windows

### Install Python 3.11+
1. Download from https://python.org
2. **Important**: Check "Add Python to PATH" during installation

### Create Virtual Environment
```cmd
python -m venv venv
venv\Scripts\activate
```

### Install Dependencies
```cmd
pip install -r requirements.txt
```

### Database Setup
```cmd
python manage.py migrate
python manage.py createsuperuser
```

### Run Development Server
```cmd
python manage.py runserver
```

---

## 📱 React Native / Expo Setup (Optional)

If you want to work on the mobile app:

### Install Node.js
Download from https://nodejs.org

### Install Expo CLI
```cmd
npm install -g @expo/cli
```

### Setup Mobile App
```cmd
cd phoneapp-expo
npm install
npx expo start
```

---

## 🔧 Windows-Specific Notes

### Path Differences
- Windows uses `\` instead of `/` for paths
- Update any hardcoded paths in your code
- Use `os.path.join()` in Python for cross-platform paths

### Environment Variables
Create a `.env` file for Windows-specific settings:
```
DEBUG=True
DATABASE_URL=sqlite:///db.sqlite3
```

### Virtual Environment Activation
- Windows: `venv\Scripts\activate`
- Mac/Linux: `source venv/bin/activate`

---

## 📊 Current Repository Stats

**Total Size**: ~2.8GB (before LFS optimization)
**Large Files Tracked by LFS**:
- webdream-app.zip: 123MB
- google-cloud-sdk-456.0.0-darwin-x86_64.tar.gz: 118MB
- Various log zips: ~6MB total

**Cleaned Up**:
- ✅ Removed 16,472 duplicate files (514MB saved)
- ✅ Removed 1,553 old temporary files (180MB saved)
- ✅ Total cleanup: **694MB** of disk space freed

---

## 🚨 Important Notes

1. **GitHub LFS Bandwidth**: Free accounts get 1GB/month. Large files will use this quota.

2. **Alternative Transfer Methods**:
   - If LFS quota is exceeded, use a direct file transfer (USB drive, cloud storage)
   - Or use `git bundle` to create a single file containing the entire repo

3. **First-Time Clone**: May take longer due to LFS file downloads

4. **Exclude Unnecessary Files**: Consider adding to `.gitignore`:
   ```
   google-cloud-sdk/
   *.log
   venv/
   __pycache__/
   .DS_Store
   ```

---

## 🎯 Quick Start Checklist for Windows

- [ ] Install Git LFS on Windows
- [ ] Run `git lfs install`  
- [ ] Clone repository: `git clone https://github.com/elshamha/attywrite.git`
- [ ] Install Python 3.11+
- [ ] Create virtual environment: `python -m venv venv`
- [ ] Activate environment: `venv\Scripts\activate`
- [ ] Install dependencies: `pip install -r requirements.txt`
- [ ] Run migrations: `python manage.py migrate`
- [ ] Start server: `python manage.py runserver`

You're all set! 🎉