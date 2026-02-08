# ✅ GitHub Push Checklist

## Before You Start

### 1. Install Git
- [ ] Download Git from: https://git-scm.com/download/win
- [ ] Run installer (use default settings)
- [ ] **RESTART YOUR COMPUTER** (very important!)

### 2. Create GitHub Account
- [ ] Go to: https://github.com/signup
- [ ] Sign up with email
- [ ] Verify email address

### 3. Create New Repository on GitHub
- [ ] Login to GitHub
- [ ] Click green "New" button (top-right)
- [ ] Repository name: `MHS-Ecom` (or your choice)
- [ ] Choose: Public or Private
- [ ] **DON'T** check "Add README" (we already have one)
- [ ] Click "Create repository"
- [ ] **COPY the repository URL** (you'll need this!)
  - Example: `https://github.com/YOUR-USERNAME/MHS-Ecom.git`

---

## Commands to Run (After Computer Restart)

Open **PowerShell** or **Command Prompt** and run these commands **one by one**:

### Step 1: Configure Git (First Time Only)
```powershell
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```
✅ Replace with your actual name and email

---

### Step 2: Navigate to Project
```powershell
cd "c:\Users\huzai\OneDrive\Desktop\MHS-Ecom"
```

---

### Step 3: Initialize Git
```powershell
git init
```
✅ This creates a .git folder in your project

---

### Step 4: Add All Files
```powershell
git add .
```
✅ The dot (.) means "add everything"

---

### Step 5: Create First Commit
```powershell
git commit -m "Initial commit: MHS E-commerce store"
```
✅ This saves your changes with a message

---

### Step 6: Rename Branch to 'main'
```powershell
git branch -M main
```
✅ GitHub uses 'main' as default branch name

---

### Step 7: Connect to GitHub
```powershell
git remote add origin https://github.com/YOUR-USERNAME/MHS-Ecom.git
```
⚠️ **IMPORTANT:** Replace `YOUR-USERNAME` with your actual GitHub username!

---

### Step 8: Push to GitHub
```powershell
git push -u origin main
```

**When prompted:**
- Username: `your-github-username`
- Password: `your-personal-access-token` (NOT your GitHub password!)

---

## How to Create Personal Access Token

If password doesn't work, you need a Personal Access Token:

1. **Go to:** https://github.com/settings/tokens
2. **Click:** "Generate new token (classic)"
3. **Note:** `MHS-Ecom-Token`
4. **Expiration:** 90 days (or your choice)
5. **Select scopes:** 
   - ✅ Check **repo** (this will check all sub-items)
6. **Click:** "Generate token"
7. **COPY THE TOKEN** (you won't see it again!)
8. **Use this token as password** when pushing to GitHub

---

## Verification

After successful push:

1. **Go to your GitHub repository:**
   - `https://github.com/YOUR-USERNAME/MHS-Ecom`

2. **Check that you see:**
   - ✅ All your code files
   - ✅ README.md with nice formatting
   - ✅ app/, components/, public/ folders
   - ❌ NO node_modules/ (should be ignored)
   - ❌ NO .env files (we deleted them)

---

## Common Errors & Solutions

### Error: "git is not recognized"
**Solution:** Restart your computer after installing Git

### Error: "remote origin already exists"
**Solution:**
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/MHS-Ecom.git
```

### Error: "Authentication failed"
**Solution:** Use Personal Access Token instead of password

### Error: "src refspec main does not exist"
**Solution:**
```powershell
git branch -M main
git push -u origin main
```

---

## Future Updates (After Initial Push)

When you make changes to your code:

```powershell
# 1. Check what changed
git status

# 2. Add changed files
git add .

# 3. Commit with message
git commit -m "Description of what you changed"

# 4. Push to GitHub
git push
```

---

## Quick Reference

| Command | What it does |
|---------|-------------|
| `git status` | Show what files changed |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Save changes with message |
| `git push` | Upload to GitHub |
| `git pull` | Download from GitHub |
| `git log` | Show commit history |

---

## Need Help?

1. **Read the error message carefully**
2. **Check:** Is Git installed? (restart computer!)
3. **Check:** Is the repository URL correct?
4. **Check:** Are you using Personal Access Token?

---

## Files That Will Be Pushed ✅

- ✅ All .tsx, .ts, .js files (your code)
- ✅ package.json, tsconfig.json (config)
- ✅ README.md (documentation)
- ✅ components/, app/, public/ (folders)
- ✅ .gitignore (tells Git what to ignore)

## Files That Will NOT Be Pushed ❌

- ❌ node_modules/ (too large, in .gitignore)
- ❌ .next/ (build files, in .gitignore)
- ❌ .env files (we deleted them)

---

**You're ready to push! 🚀**

Follow the steps above one by one, and you'll have your code on GitHub in no time!
