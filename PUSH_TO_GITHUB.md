# Push to GitHub - Complete Guide

## Before You Push - IMPORTANT! 🔒

### 1. Create .gitignore (CRITICAL - Protect Secrets!)

Create a `.gitignore` file in your root directory to exclude sensitive files:

```bash
# Create .gitignore in root directory
cd "C:\Users\ayush\OneDrive\Desktop\HackOverflow 4.0"
```

Create `.gitignore` with this content:

```
# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
venv/
env/
ENV/
*.egg-info/
dist/
build/

# Django
*.log
db.sqlite3
db.sqlite3-journal
/media
/staticfiles
*.pot

# Environment variables (IMPORTANT!)
.env
.env.local
*.env

# API Keys (NEVER commit these!)
**/settings_local.py
**/*_secret.py

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db
desktop.ini

# Node.js (Frontend)
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*
dist/
build/

# Reports and data files
reports/*.csv
reports/*.txt
*.nc
*.nc4

# Temporary files
*.tmp
*.bak
*.swp
```

### 2. Remove Sensitive Data from Code

**IMPORTANT:** Check these files and remove any hardcoded API keys:

```powershell
# Search for API keys in your code
cd "C:\Users\ayush\OneDrive\Desktop\HackOverflow 4.0"
findstr /s /i "sk-proj" *.py *.js *.jsx
findstr /s /i "OPENAI_API_KEY" *.py *.js *.jsx
```

If you find any hardcoded keys, replace them with environment variables.

## Step-by-Step: Push to GitHub

### Option 1: New Repository (Recommended)

#### Step 1: Create Repository on GitHub
1. Go to: https://github.com/new
2. Repository name: `climate-data-extraction-app` (or your choice)
3. Description: "Climate Data Extraction and Analysis Application with AI Chatbot"
4. Choose: **Public** or **Private**
5. **DO NOT** initialize with README (you already have files)
6. Click "Create repository"

#### Step 2: Initialize Git (if not already done)
```powershell
cd "C:\Users\ayush\OneDrive\Desktop\HackOverflow 4.0"

# Check if git is initialized
git status

# If not initialized, run:
git init
```

#### Step 3: Add .gitignore
```powershell
# Create .gitignore file (use the content above)
# Then add it:
git add .gitignore
git commit -m "Add .gitignore to protect sensitive files"
```

#### Step 4: Add All Files
```powershell
# Add all files (respecting .gitignore)
git add .

# Check what will be committed
git status

# Commit
git commit -m "Initial commit: Climate Data Extraction App with AI Chatbot"
```

#### Step 5: Connect to GitHub
```powershell
# Replace YOUR-USERNAME and YOUR-REPO with your actual values
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git

# Verify remote
git remote -v
```

#### Step 6: Push to GitHub
```powershell
# Push to main branch
git branch -M main
git push -u origin main
```

### Option 2: Existing Repository

If you already have a GitHub repo:

```powershell
cd "C:\Users\ayush\OneDrive\Desktop\HackOverflow 4.0"

# Add changes
git add .

# Commit
git commit -m "Update: Add Compare page, fix chatbot, improve UI"

# Push
git push origin main
```

## Common Git Commands

### Check Status
```powershell
git status
```

### Add Specific Files
```powershell
git add filename.py
git add Frontend/Climora/Climora/src/pages/Compare.jsx
```

### Commit Changes
```powershell
git commit -m "Your commit message here"
```

### Push Changes
```powershell
git push origin main
```

### Pull Latest Changes
```powershell
git pull origin main
```

### View Commit History
```powershell
git log --oneline
```

### Create New Branch
```powershell
git checkout -b feature-name
```

## Troubleshooting

### Issue: "fatal: not a git repository"
**Solution:**
```powershell
git init
```

### Issue: "remote origin already exists"
**Solution:**
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
```

### Issue: "failed to push some refs"
**Solution:**
```powershell
# Pull first, then push
git pull origin main --allow-unrelated-histories
git push origin main
```

### Issue: "Permission denied"
**Solution:** Use GitHub Personal Access Token
1. Go to: https://github.com/settings/tokens
2. Generate new token (classic)
3. Select scopes: `repo`
4. Copy token
5. Use token as password when pushing

### Issue: Large files error
**Solution:**
```powershell
# Remove large files from tracking
git rm --cached path/to/large/file
# Add to .gitignore
echo "path/to/large/file" >> .gitignore
git commit -m "Remove large files"
```

## Security Checklist ✅

Before pushing, verify:

- [ ] `.gitignore` file created
- [ ] No API keys in code (search for "sk-proj", "sk-")
- [ ] No passwords in code
- [ ] No database files (db.sqlite3)
- [ ] No virtual environment (venv/)
- [ ] No node_modules/
- [ ] No large data files (.nc, .nc4)
- [ ] Environment variables used for secrets

## What to Include in README.md

Create a good README.md:

```markdown
# Climate Data Extraction & Analysis App

AI-powered climate data analysis application with interactive visualizations and multilingual chatbot.

## Features
- Interactive climate data visualization
- AI chatbot with 11 language support
- Compare multiple locations
- Generate detailed reports
- Role-based recommendations (Farmer, Architect, Urban Planner, Researcher)

## Tech Stack
- **Backend:** Django, Python
- **Frontend:** React, Vite
- **AI:** OpenAI GPT-3.5-turbo
- **Data:** NetCDF, xarray
- **Maps:** Leaflet

## Setup
See INSTALL_AND_TEST.txt for detailed setup instructions.

## Quick Start
1. Install dependencies
2. Set environment variables
3. Run backend: `python manage.py runserver`
4. Run frontend: `npm run dev`

## License
MIT
```

## Recommended Commit Messages

Good commit message format:
```
Type: Brief description

- Detail 1
- Detail 2
```

Examples:
```
feat: Add Compare page for location comparison
fix: Resolve chatbot same response issue
docs: Update setup instructions
style: Improve UI contrast and visibility
refactor: Enhance OpenAI integration with logging
```

## After Pushing

### 1. Verify on GitHub
- Go to your repository URL
- Check files are there
- Verify .gitignore is working (no venv/, no API keys)

### 2. Add Collaborators (if needed)
- Settings → Collaborators → Add people

### 3. Set Up GitHub Pages (optional)
- Settings → Pages → Deploy from branch

### 4. Add Topics/Tags
- About section → Add topics: `climate`, `django`, `react`, `ai-chatbot`

## Quick Reference

```powershell
# Daily workflow
git status                    # Check changes
git add .                     # Stage all changes
git commit -m "message"       # Commit changes
git push origin main          # Push to GitHub

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Discard all local changes
git reset --hard HEAD

# View differences
git diff

# Create branch
git checkout -b new-feature

# Switch branch
git checkout main

# Merge branch
git merge new-feature
```

## Important Notes

1. **Never commit:**
   - API keys
   - Passwords
   - Database files
   - Virtual environments
   - node_modules
   - Large data files

2. **Always commit:**
   - Source code
   - Documentation
   - Configuration templates
   - .gitignore

3. **Commit often:**
   - Small, logical commits
   - Clear commit messages
   - One feature per commit

## Need Help?

- Git documentation: https://git-scm.com/doc
- GitHub guides: https://guides.github.com
- Git cheat sheet: https://education.github.com/git-cheat-sheet-education.pdf

---

**Ready to push?** Follow the steps above and your code will be safely on GitHub!
