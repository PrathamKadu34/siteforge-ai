# Publishing SiteForge AI to GitHub

The repository is already initialised locally with one commit (`ca371b3`) and a clean working tree.
No secrets are committed — `.env.local` is gitignored; only `.env.example` (placeholders) is tracked.

## Option A — GitHub CLI (fastest)

1. Install GitHub CLI from https://cli.github.com (on Windows: `winget install --id GitHub.cli`).
2. Authenticate in a new PowerShell window:
   ```powershell
   gh auth login
   ```
   Choose **GitHub.com → HTTPS → Login with a web browser**.
3. From this folder, create the remote repo and push:
   ```powershell
   cd "C:\Users\kadup\OneDrive\Documents\Default Project\siteforge-ai"
   gh repo create siteforge-ai --public --source=. --remote=origin --push
   ```
   Use `--private` instead of `--public` if you want it private.

## Option B — Manual with git + Personal Access Token

1. Go to https://github.com/new, create a repository named `siteforge-ai`.
   **Do not** initialise it with a README, `.gitignore` or license (the local repo already has them).
2. Create a Personal Access Token with `repo` scope at https://github.com/settings/tokens.
3. From this folder:
   ```powershell
   cd "C:\Users\kadup\OneDrive\Documents\Default Project\siteforge-ai"
   git remote add origin https://github.com/<YOUR_USERNAME>/siteforge-ai.git
   git branch -M main
   git push -u origin main
   ```
   When prompted for a password, paste the token (not your GitHub password).

## How anyone downloads it

Once pushed, anyone can clone it with:

```bash
git clone https://github.com/<YOUR_USERNAME>/siteforge-ai.git
cd siteforge-ai
npm install
copy .env.example .env.local
npm run dev
```

Or download a ZIP without git:

```text
https://github.com/<YOUR_USERNAME>/siteforge-ai/archive/refs/heads/main.zip
```

Replace `<YOUR_USERNAME>` with your GitHub username and confirm the default branch name (`main` or `master`) matches the URL.

## Before sharing

- Keep `.env.local` private. Never commit real Supabase/Gemini keys.
- The app runs in demo mode out of the box. Add credentials per README.md to go live.
