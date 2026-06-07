# 🇷🇼 GIP Rwanda Translator

**Kinyarwanda ↔ English translation app** built for the GIP Rwanda Community — students and remote teams working across language barriers.

---

## Features

- **Kinyarwanda → English** and **English → Kinyarwanda** translation
- **Auto-translate** as you type (debounced)
- **Quick Phrases** tab with 25+ common greetings and work expressions
- **Translation History** — last 30 translations saved in the browser
- **Copy** button to paste directly into WhatsApp, Slack, email, etc.
- **Text-to-Speech** for both input and output
- **Tips** tab with usage guidance
- Mobile-friendly responsive layout
- API key stays server-side (never exposed to users)

---

## Project Structure

```
gip-rwanda-translator/
├── api/
│   └── translate.js      ← Serverless API route (keeps API key secret)
├── public/
│   └── index.html        ← Full frontend app
├── vercel.json           ← Vercel routing config
├── package.json
├── .gitignore
└── README.md
```

---

## Deployment to Vercel

### Step 1 — Get an Anthropic API Key

1. Go to [https://console.anthropic.com](https://console.anthropic.com)
2. Create an account or log in
3. Go to **API Keys** → click **Create Key**
4. Copy the key (starts with `sk-ant-...`)

---

### Step 2 — Upload to GitHub

1. Create a new repository on [https://github.com](https://github.com)
2. Upload all these project files into the repo
   - You can drag & drop in the GitHub web UI, or use Git:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/gip-rwanda-translator.git
   git push -u origin main
   ```

---

### Step 3 — Deploy on Vercel

1. Go to [https://vercel.com](https://vercel.com) and sign in (free account)
2. Click **Add New → Project**
3. Import your GitHub repository
4. Leave all build settings as default
5. **Before deploying**, add the environment variable:
   - Click **Environment Variables**
   - Name: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-...` (your key from Step 1)
6. Click **Deploy**

Vercel will give you a live URL like `https://gip-rwanda-translator.vercel.app`

---

### Step 4 — Share with your team

Share the URL with your students and remote team members. No installation needed — works in any browser on phone or desktop.

---

## Local Development

```bash
npm install
npx vercel dev
```

Then open [http://localhost:3000](http://localhost:3000)

For local dev, create a `.env` file:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

---

## Customization

- **Add more quick phrases**: Edit the `PHRASES` array in `public/index.html`
- **Change the AI model**: Edit `model` in `api/translate.js`
- **Update branding/colors**: Edit CSS variables at the top of `public/index.html`

---

## Created by GIP Rwanda Community 🇷🇼

Connecting students & teams across borders · Kinyarwanda ↔ English
