# Quick Reference: GitHub Upload Commands

## ⚠️ IMPORTANT: Install Git First!

Git is **NOT** currently installed on your system. You need to install it before proceeding.

**Download Git:** https://git-scm.com/download/win

After installation, restart PowerShell and verify:
```powershell
git --version
```

---

## Quick Command Sequence

Once Git is installed, run these commands in order:

### 1️⃣ Navigate to your project
```powershell
cd d:\websites\reactnative\new\VehicleMaintenanceApp
```

### 2️⃣ Configure Git (first time only)
```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 3️⃣ Initialize Git repository
```powershell
git init
```

### 4️⃣ Add all files
```powershell
git add .
```

### 5️⃣ Create first commit
```powershell
git commit -m "Initial commit: Vehicle Maintenance App"
```

### 6️⃣ Add GitHub remote
Replace `YOUR_USERNAME` and `YOUR_REPO_NAME`:
```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### 7️⃣ Rename branch to main
```powershell
git branch -M main
```

### 8️⃣ Push to GitHub
```powershell
git push -u origin main
```

---

## Before Running Commands

### Create GitHub Repository First:
1. Go to https://github.com
2. Click "+" → "New repository"
3. Name it (e.g., `VehicleMaintenanceApp`)
4. Choose Public or Private
5. **DO NOT** initialize with README
6. Click "Create repository"
7. Copy the repository URL

### Get Personal Access Token (for authentication):
1. GitHub → Settings → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token (classic)
4. Select `repo` scope
5. Generate and copy the token
6. Use this token as your password when pushing

---

## Future Updates

After initial upload, use these commands for updates:

```powershell
# Check what changed
git status

# Add changes
git add .

# Commit changes
git commit -m "Description of changes"

# Push to GitHub
git push
```

---

## Common Issues

**Problem:** `git: command not found`  
**Solution:** Install Git from https://git-scm.com/download/win

**Problem:** Authentication failed  
**Solution:** Use Personal Access Token (not password)

**Problem:** node_modules being uploaded  
**Solution:** `.gitignore` file already excludes it

---

For detailed guide, see: [GITHUB_UPLOAD_GUIDE.md](GITHUB_UPLOAD_GUIDE.md)
