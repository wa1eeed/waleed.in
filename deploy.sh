#!/usr/bin/env bash
# Helper only, run on main: commit and push to main.
# Publishing is the owner's Coolify deploy of the waleed.in app
# on his own server from repo main. Pushing alone does not publish.
# Normal flow is branch + PR + merge; this is a convenience for main only.
set -e
branch="$(git rev-parse --abbrev-ref HEAD)"
if [ "$branch" != "main" ]; then
  echo "Refusing: on branch '$branch', not main. Use branch + PR + merge, then owner deploys in Coolify." >&2
  exit 1
fi
git add README.md docs llms.txt robots.txt sitemap.xml index.html 404.html en ar admin assets
git commit -m "Update waleed.in" || echo "Nothing to commit"
git push origin main
echo "Pushed to main. Owner: deploy waleed.in in Coolify on your server to publish."
