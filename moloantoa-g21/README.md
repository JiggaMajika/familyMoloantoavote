# Moloantoa G21 — Family Meeting Vote

## How to make it live (no coding needed)

This app uses **Netlify** (free) for both hosting AND storage.
No external database. No extra accounts. Just Netlify.

---

### OPTION A: Easiest — GitHub + Netlify (no terminal needed)

**Step 1: Upload to GitHub**
1. Go to github.com and sign up (free) or log in
2. Click the **+** button → **New repository**
3. Name it `moloantoa-g21`, keep it Public, click **Create repository**
4. On the next page, click **"uploading an existing file"**
5. Drag ALL the files and folders from this zip into the upload area
6. Click **Commit changes**

**Step 2: Connect to Netlify**
1. Go to netlify.com and sign up with your GitHub account (free)
2. Click **Add new site → Import an existing project**
3. Choose **GitHub**, then select your `moloantoa-g21` repository
4. Netlify auto-detects the settings (build command: `npm run build`, publish: `dist`)
5. Click **Deploy site**
6. Wait 1-2 minutes — your site is live!

**Step 3: Share on WhatsApp**
Copy your Netlify URL (e.g. `https://moloantoa-g21.netlify.app`)
and share it in the family WhatsApp group. Done!

---

### OPTION B: Terminal (slightly faster if you have Node.js)

```bash
# 1. Unzip and enter the folder
cd moloantoa-g21

# 2. Install dependencies
npm install

# 3. Login to Netlify (opens browser)
npx netlify-cli login

# 4. Deploy everything in one command
npx netlify-cli deploy --prod --build
```

Your site URL will be printed in the terminal. Share it on WhatsApp.

---

### How it works

- **Votes and contacts are stored on Netlify's servers** (Netlify Blobs)
- No database to set up, no API keys to manage
- Everyone shares the same data — votes update live
- Works on any phone browser

### Pro tip: Make it feel like an app

Tell the family: after opening the link, tap the browser menu
(⋮ on Android, ↑ on iPhone) → **"Add to Home Screen"**.
This adds an app icon that opens full-screen — no browser toolbar!

---

### Project files

```
moloantoa-g21/
├── src/
│   ├── App.jsx          ← The app (all screens)
│   └── main.jsx         ← React entry point
├── netlify/
│   └── functions/
│       ├── votes.mjs    ← Votes API (Netlify Blobs)
│       └── contacts.mjs ← Contacts API (Netlify Blobs)
├── public/
│   └── lion.jpg         ← Lion photo
├── index.html
├── package.json
├── vite.config.js
├── netlify.toml         ← Netlify config
└── README.md
```
