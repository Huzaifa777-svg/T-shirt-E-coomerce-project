# GitHub Push Guide - MHS E-commerce

## Prerequisites Checklist
- [ ] Git installed (download from: https://git-scm.com/download/win)
- [ ] Computer restarted after Git installation
- [ ] GitHub account created (https://github.com/signup)
- [ ] New repository created on GitHub

---

## Step 1: Configure Git (First Time Only)

```powershell
# Set your name (replace with your actual name)
git config --global user.name "Your Name"

# Set your email (use the same email as GitHub account)
git config --global user.email "your-email@example.com"

# Verify configuration
git config --list
```

---

## Step 2: Initialize Git Repository

```powershell
# Navigate to project folder
cd "c:\Users\huzai\OneDrive\Desktop\MHS-Ecom"

# Initialize Git
git init

# Check status
git status
```

---

## Step 3: Add Files and Commit

```powershell
# Add all files to staging
git add .

# Create first commit
git commit -m "Initial commit: MHS E-commerce store with localStorage"

# Verify commit
git log --oneline
```

---

## Step 4: Connect to GitHub

```powershell
# Add remote repository (replace YOUR-USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/MHS-Ecom.git

# Verify remote
git remote -v

# Push to GitHub (main branch)
git push -u origin main
```

**Note:** If you get an error about "master" vs "main", use:
```powershell
git branch -M main
git push -u origin main
```

---

## Step 5: Authentication

When prompted for credentials:
- **Username:** Your GitHub username
- **Password:** Your Personal Access Token (NOT your GitHub password)

### How to Create Personal Access Token:
1. Go to: https://github.com/settings/tokens
2. Click: "Generate new token (classic)"
3. Name: `MHS-Ecom-Token`
4. Expiration: 90 days (or your preference)
5. Select scopes: ✅ **repo** (all checkboxes under repo)
6. Click: "Generate token"
7. **COPY THE TOKEN** (you won't see it again!)
8. Use this token as your password when pushing

---

## Future Updates (After Initial Push)

```powershell
# Check what changed
git status

# Add changed files
git add .

# Commit changes
git commit -m "Description of changes"

# Push to GitHub
git push
```

---

## Common Issues & Solutions

### Issue 1: Git not recognized
**Solution:** Restart computer after installing Git

### Issue 2: Permission denied
**Solution:** Use Personal Access Token instead of password

### Issue 3: Branch name mismatch (master vs main)
**Solution:** 
```powershell
git branch -M main
git push -u origin main
```

### Issue 4: Remote already exists
**Solution:**
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/MHS-Ecom.git
```

---

## Files Being Pushed (Safe ✅)

✅ All source code (.tsx, .ts, .js files)
✅ Configuration files (package.json, tsconfig.json, etc.)
✅ Components and pages
✅ Public assets
✅ README.md
✅ .gitignore

❌ NOT being pushed (already in .gitignore):
- node_modules/
- .next/
- Build files

---

## Verification

After successful push, verify on GitHub:
1. Go to: https://github.com/YOUR-USERNAME/MHS-Ecom
2. You should see all your files
3. Check that node_modules is NOT there (good!)
4. Check that .env is NOT there (good!)

---

## Need Help?

If you encounter any issues:
1. Check the error message carefully
2. Make sure Git is installed and computer is restarted
3. Verify GitHub repository URL is correct
4. Ensure Personal Access Token has correct permissions

---

**Created:** 2026-02-08
**Project:** MHS E-commerce Store
**Database:** Removed (using localStorage)
**Status:** Ready for GitHub ✅
