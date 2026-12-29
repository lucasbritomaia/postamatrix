# GitHub & Lukie Labs Publishing Guide — PostaMatrix

> Personal release runbook by **Lucas Brito Maia & Lukie Labs** ([lukie.com.br](https://lukie.com.br))

## 1. Repository Metadata

- **Repository Name:** `postamatrix`
- **Portfolio Suite Index:** `#012`
- **Short GitHub Description:** `PostaMatrix: Responsive Outlook-Safe HTML Email Builder & Dark-Mode/102KB Quirks Simulator — free open-source replacement for Stripo ($15/mo) & BEE Free Pro ($30/mo). Built by Lucas Brito Maia & Lukie Labs.`
- **Website / Homepage Field:** `https://lukie.com.br/tools/postamatrix`
- **Recommended GitHub Topics:** `email-builder`, `html-email`, `mjml-alternative`, `outlook-safe`, `transactional-email`, `lukie-labs`
- **License:** MIT

## 2. Pre-Push Quality Gate

Run all syntax and unit checks from inside `012-postamatrix/`:

```bash
node --check app.js
npm test
```

## 3. Initialize & Push Standalone Repository to GitHub

```bash
git init -b main
git add .
git commit -m "feat: initial release of PostaMatrix v1.0.0 by Lucas Brito Maia & Lukie Labs"
gh repo create postamatrix --public \
  --description "PostaMatrix — Responsive Outlook-Safe HTML Email Builder & Dark-Mode/102KB Quirks Simulator. Created by Lucas Brito Maia & Lukie Labs." \
  --homepage "https://lukie.com.br/tools/postamatrix" \
  --source=. --remote=origin --push
git tag -a v1.0.0 -m "PostaMatrix v1.0.0"
git push origin v1.0.0
```

## 4. Deploying on Lukie Labs (`lukie.com.br`)

- **Static Route (`/tools/postamatrix/`):** Copy `index.html`, `styles.css`, `app.js`, and `assets/` under `/tools/postamatrix/` on `lukie.com.br`. Note that the top navigation link `← Lukie Labs Hub` automatically resolves to `../index.html`.

