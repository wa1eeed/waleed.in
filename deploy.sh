#!/usr/bin/env bash
set -e
git add .
git commit -m "Update CV site" || echo "Nothing to commit"
git push origin main
echo "Pushed. WARNING: live waleed.in was verified on nginx serving an old version (2026-12-24); pushing alone may not publish. See docs/BACKEND-AND-DEPLOYMENT.md"
