# Portfolio Backend — Node.js + Nodemailer

When someone submits the contact form on your portfolio, you'll get an email notification and the sender gets an auto-reply.

---

## Project Structure

```
portfolio-backend/
├── server.js          ← Express server + email logic
├── package.json
├── .env               ← Your secrets (never commit this!)
├── .gitignore
└── portfolio/
    ├── portfolio.html ← Your updated portfolio (now calls /api/contact)
    └── SONAL_SINGH_RESUME.pdf
```

---

## Setup (5 minutes)

### 1. Install dependencies
```bash
npm install
```

### 2. Generate a Gmail App Password
Your real Gmail password won't work — you need an **App Password**:

1. Make sure **2-Factor Authentication** is ON for your Google account:  
   → https://myaccount.google.com/security

2. Go to **App Passwords**:  
   → https://myaccount.google.com/apppasswords

3. Click **"Select app"** → Choose **"Mail"**  
   Click **"Select device"** → Choose **"Other"** → type `Portfolio`

4. Click **Generate** — copy the 16-character password shown.

### 3. Fill in your `.env` file
```
EMAIL_USER=sonal09987@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop   ← paste your App Password here (spaces are fine)
PORT=3000
```

### 4. Run the server
```bash
# Production
npm start

# Development (auto-restarts on file changes)
npm run dev
```

Your portfolio is now live at: **http://localhost:3000**

---

## How it works

```
User fills form → POST /api/contact → Nodemailer sends 2 emails:
  1. To YOU (sonal09987@gmail.com) — with the contact details
  2. To the SENDER — a polished auto-reply confirming receipt
```

---

## Deploying to the web (so it's publicly accessible)

### Option A — Railway (easiest, free tier available)
1. Push your code to GitHub (make sure `.env` is in `.gitignore`)
2. Go to https://railway.app → New Project → Deploy from GitHub
3. Add environment variables in the Railway dashboard (Settings → Variables)
4. Done — Railway gives you a public URL

### Option B — Render
1. Push to GitHub
2. Go to https://render.com → New Web Service → Connect repo
3. Build command: `npm install`  
   Start command: `node server.js`
4. Add `EMAIL_USER` and `EMAIL_PASS` as environment variables

### Option C — VPS / Heroku / Fly.io
Works the same way — just set the env vars in the platform's dashboard.

---

## Troubleshooting

| Error | Fix |
|---|---|
| `Invalid login` | Make sure you're using the App Password, not your Gmail password |
| `ECONNREFUSED` on port 3000 | Change `PORT` in `.env` or kill whatever's using 3000 |
| Emails going to spam | Add your email to your own contacts; check spam folder first run |
| `Cannot GET /` | Make sure `portfolio.html` is inside the `portfolio/` folder |
