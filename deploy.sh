#!/usr/bin/env bash
# One-shot: push this portfolio to GitHub and deploy it to Vercel.
# Run from this folder:  bash deploy.sh
set -euo pipefail

REPO_NAME="${1:-umang-portfolio}"

echo "==> Checking tools"
command -v git >/dev/null || { echo "git not found. Install git first."; exit 1; }
command -v npm >/dev/null || { echo "npm not found. Install Node.js first."; exit 1; }

echo "==> Installing dependencies"
npm install

echo "==> Verifying the build works"
npm run build

echo "==> Preparing git repository"
if [ ! -d .git ]; then
  git init -b main
fi
cat > .gitignore <<'GIT'
node_modules
dist
.vercel
.DS_Store
*.log
GIT
git add -A
git commit -m "Portfolio site" || echo "   (nothing new to commit)"

echo "==> Pushing to GitHub"
if command -v gh >/dev/null && gh auth status >/dev/null 2>&1; then
  if git remote get-url origin >/dev/null 2>&1; then
    git push -u origin main
  else
    gh repo create "$REPO_NAME" --public --source=. --push
  fi
  echo "   Pushed. Repo: $(gh repo view --json url --jq .url 2>/dev/null || echo "$REPO_NAME")"
else
  echo "   !! GitHub CLI not logged in."
  echo "      Run:  gh auth login       (then re-run this script)"
  echo "      Or create the repo on github.com and:"
  echo "        git remote add origin git@github.com:<you>/$REPO_NAME.git"
  echo "        git push -u origin main"
fi

echo "==> Deploying to Vercel"
npx --yes vercel --prod
echo "==> Done."
