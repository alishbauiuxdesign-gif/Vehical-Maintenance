# GitHub Upload Guide for VehicleMaintenanceApp

This guide will walk you through the process of uploading your Vehicle Maintenance App to GitHub.

## Prerequisites

Before you begin, you need to:

1. **Install Git** (if not already installed)
   - Download Git from: https://git-scm.com/download/win
   - Run the installer and follow the installation wizard
   - After installation, restart your terminal/PowerShell

2. **Create a GitHub Account** (if you don't have one)
   - Go to: https://github.com
   - Click "Sign up" and follow the registration process

3. **Create a New Repository on GitHub**
   - Log in to GitHub
   - Click the "+" icon in the top right corner
   - Select "New repository"
   - Enter repository name (e.g., `VehicleMaintenanceApp`)
   - Choose visibility (Public or Private)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
   - Click "Create repository"

## Step-by-Step Upload Process

### Step 1: Install Git

Open PowerShell and verify Git installation:

```powershell
git --version
```

If Git is not installed, download and install it from https://git-scm.com/download/win

### Step 2: Configure Git (First Time Only)

Set your Git username and email (use your GitHub email):

```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 3: Navigate to Your Project Directory

```powershell
cd d:\websites\reactnative\new\VehicleMaintenanceApp
```

### Step 4: Initialize Git Repository

```powershell
git init
```

This creates a new Git repository in your project folder.

### Step 5: Add All Files to Git

```powershell
git add .
```

This stages all your files for the first commit. The `.gitignore` file will automatically exclude `node_modules` and other unnecessary files.

### Step 6: Create Your First Commit

```powershell
git commit -m "Initial commit: Vehicle Maintenance App"
```

### Step 7: Add Remote Repository

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

Example:
```powershell
git remote add origin https://github.com/johndoe/VehicleMaintenanceApp.git
```

### Step 8: Rename Branch to Main (if needed)

GitHub uses `main` as the default branch name:

```powershell
git branch -M main
```

### Step 9: Push to GitHub

```powershell
git push -u origin main
```

You may be prompted to enter your GitHub credentials:
- **Username**: Your GitHub username
- **Password**: Your GitHub Personal Access Token (not your account password)

> **Note**: GitHub no longer accepts account passwords for Git operations. You need to create a Personal Access Token:
> 1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
> 2. Click "Generate new token (classic)"
> 3. Give it a name, select scopes (at minimum: `repo`)
> 4. Click "Generate token"
> 5. Copy the token and use it as your password

## Future Updates

After the initial upload, when you make changes to your project:

### 1. Check Status

```powershell
git status
```

### 2. Add Changed Files

```powershell
# Add all changed files
git add .

# Or add specific files
git add path/to/file.js
```

### 3. Commit Changes

```powershell
git commit -m "Description of changes"
```

### 4. Push to GitHub

```powershell
git push
```

## Common Git Commands

| Command | Description |
|---------|-------------|
| `git status` | Check current status and changed files |
| `git add .` | Stage all changes |
| `git add <file>` | Stage specific file |
| `git commit -m "message"` | Commit staged changes |
| `git push` | Push commits to GitHub |
| `git pull` | Pull latest changes from GitHub |
| `git log` | View commit history |
| `git branch` | List branches |
| `git checkout -b <branch>` | Create and switch to new branch |

## Troubleshooting

### Problem: Git is not recognized

**Solution**: Install Git from https://git-scm.com/download/win and restart your terminal.

### Problem: Authentication failed

**Solution**: Use a Personal Access Token instead of your password. See Step 9 above.

### Problem: Large files or node_modules being uploaded

**Solution**: Make sure `.gitignore` file exists and contains `node_modules/`. Run:
```powershell
git rm -r --cached node_modules
git commit -m "Remove node_modules"
git push
```

### Problem: Repository already exists

**Solution**: If you get an error about the repository already existing, use:
```powershell
git pull origin main --allow-unrelated-histories
git push -u origin main
```

## Best Practices

1. **Commit Often**: Make small, frequent commits with clear messages
2. **Write Descriptive Commit Messages**: Explain what changed and why
3. **Don't Commit Sensitive Data**: Never commit API keys, passwords, or tokens
4. **Use .gitignore**: Always exclude `node_modules`, build files, and environment variables
5. **Pull Before Push**: Always pull latest changes before pushing your own
6. **Create Branches**: Use branches for new features or experiments

## What Gets Uploaded?

Based on your `.gitignore` file, the following will **NOT** be uploaded:
- `node_modules/` (dependencies - can be reinstalled)
- Build artifacts (`build/`, `dist/`, `.expo/`)
- IDE settings (`.vscode/`, `.idea/`)
- Environment variables (`.env` files)
- Log files
- OS-specific files (`.DS_Store`)

Everything else in your project will be uploaded, including:
- Source code (`src/` folder)
- Configuration files (`package.json`, `babel.config.js`, etc.)
- Documentation (`README.md`, `PROJECT_REPORT.md`, etc.)
- App entry point (`index.js`, `App.js`)

## Additional Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [GitHub Desktop](https://desktop.github.com/) - GUI alternative to command line
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

---

**Ready to upload?** Follow the steps above in order, and your project will be on GitHub! 🚀
