# 🚀 EPHEMERAL — Deployment Guide (Vercel + Railway)

> Make your EPHEMERAL chat app live on the internet for **$0/month**.

---

## 📦 What Goes Where

```
┌─────────────────────────────────────────────────────┐
│                    YOUR APP                          │
│                                                      │
│   Frontend (client/)  ──►  Vercel     (FREE)        │
│   Backend  (server/)  ──►  Railway    (FREE $5)     │
│   Database            ──►  MongoDB Atlas (FREE)     │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## 📝 What You'll Change

After deployment you will set these values:

| Where | Variable | What to put |
|---|---|---|
| **Railway** (backend) | `MONGODB_URI` | Your MongoDB Atlas connection string |
| **Railway** (backend) | `CLIENT_URL` | Your Vercel frontend URL |
| **Vercel** (frontend) | `VITE_API_URL` | Your Railway backend URL |
| **Vercel** (frontend) | `VITE_SOCKET_URL` | Your Railway backend URL (same) |

---

## STEP 1: Setup MongoDB Atlas (Free Cloud Database)

> ⏱ Time: 5 minutes

### 1.1 — Create Account
1. Open [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Click **"Try Free"**
3. Sign up with **Google** or **Email**

### 1.2 — Create Free Cluster
1. Choose plan → Select **FREE (M0 Sandbox)**
2. Cloud Provider → **AWS**
3. Region → **Mumbai (ap-south-1)** _(or closest to you)_
4. Cluster Name → `ephemeral-cluster`
5. Click **"Create Deployment"**
6. Wait ~2 minutes for it to provision

### 1.3 — Create Database User
1. Left sidebar → **Database Access**
2. Click **"Add New Database User"**
3. Fill in:
   - **Username**: `ephemeral_admin`
   - **Password**: Click **"Autogenerate Secure Password"**
   - ⚠️ **COPY AND SAVE THIS PASSWORD SOMEWHERE** — you cannot see it again!
   - Role: **Read and Write to Any Database**
4. Click **"Add User"**

### 1.4 — Allow All IP Addresses
1. Left sidebar → **Network Access**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** → adds `0.0.0.0/0`
4. Click **"Confirm"**

> ⚠️ This is **required** — without this, Railway cannot connect to your database.

### 1.5 — Get Your Connection String
1. Left sidebar → **Database** → Click **"Connect"** on your cluster
2. Select **"Drivers"** (Connect your application)
3. You'll see a string like:
```
mongodb+srv://ephemeral_admin:<db_password>@ephemeral-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
```
4. **Replace `<db_password>`** with your actual password from step 1.3
5. **Add `ephemeral`** as the database name before the `?`:
```
mongodb+srv://ephemeral_admin:MyP@ssw0rd@ephemeral-cluster.abc123.mongodb.net/ephemeral?retryWrites=true&w=majority
```

> 📋 **Copy this full URL and save it.** You need it in the next step.

---

## STEP 2: Deploy Backend on Railway

> ⏱ Time: 8 minutes  
> Railway gives **$5 free credit/month** — enough for a small app. No sleeping like Render!

### 2.1 — Create Railway Account
1. Open [https://railway.app](https://railway.app)
2. Click **"Login"** → Sign in with **GitHub**
3. Authorize Railway to access your GitHub repos

### 2.2 — Create New Project
1. Dashboard → Click **"New Project"**
2. Select **"Deploy from GitHub Repo"**
3. Find and select **`KspHarsh/Ephemeral`**
4. Railway will detect it and start a deploy — **click "Cancel Deploy"** first (we need to configure it)

### 2.3 — Configure the Service

1. Click on the **service card** (the one it created)
2. Go to **"Settings"** tab
3. Set these values:

| Setting | Value |
|---|---|
| **Root Directory** | `/server` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |

> 💡 To set Root Directory: Settings → Scroll to "Source" section → Set **Root Directory** to `/server`

### 2.4 — Add Environment Variables

1. Click on the service → Go to **"Variables"** tab
2. Click **"New Variable"** for each:

| Key | Value |
|---|---|
| `MONGODB_URI` | _(paste your MongoDB connection string from Step 1.5)_ |
| `CLIENT_URL` | `https://temp.vercel.app` _(temporary — you'll update this after Step 3)_ |
| `NODE_ENV` | `production` |
| `PORT` | `5000` |

3. Click **"Deploy"** (or it auto-deploys after adding variables)

### 2.5 — Generate a Public URL

By default Railway doesn't expose your app. You need to generate a domain:

1. Click on the service → **"Settings"** tab
2. Scroll to **"Networking"** section
3. Click **"Generate Domain"**
4. Railway gives you a URL like:
```
https://ephemeral-server-production-xxxx.up.railway.app
```

### 2.6 — Verify It Works

Wait for the deploy to finish (check the **"Deployments"** tab), then open in your browser:
```
https://ephemeral-server-production-xxxx.up.railway.app/api/health
```
You should see:
```json
{"status":"OK","timestamp":"2026-04-29T..."}
```

> ✅ If you see this, your **backend is live!**
> ❌ If error, click on the deployment in Railway to see build logs.

> 📋 **Copy your Railway URL.** You need it in the next step.

> 💡 **Railway advantage over Render**: Railway does NOT sleep! Your server stays on 24/7 within the $5/month free credit.

---

## STEP 3: Deploy Frontend on Vercel

> ⏱ Time: 5 minutes

### 3.1 — Create Vercel Account
1. Open [https://vercel.com](https://vercel.com)
2. Click **"Sign Up"**
3. Sign up with **GitHub**

### 3.2 — Import Your Project
1. Dashboard → Click **"Add New..."** → **"Project"**
2. Find **`KspHarsh/Ephemeral`** in the list → Click **"Import"**

### 3.3 — Configure Build Settings

| Setting | Value |
|---|---|
| **Framework Preset** | `Vite` |
| **Root Directory** | Click **"Edit"** → type `client` → click ✓ |
| **Build Command** | `npm run build` _(auto-filled)_ |
| **Output Directory** | `dist` _(auto-filled)_ |
| **Install Command** | `npm install` _(auto-filled)_ |

### 3.4 — Add Environment Variables

Expand **"Environment Variables"** section. Add these two:

| Key | Value |
|---|---|
| `VITE_API_URL` | `https://ephemeral-server-production-xxxx.up.railway.app` _(your Railway URL from Step 2.5)_ |
| `VITE_SOCKET_URL` | `https://ephemeral-server-production-xxxx.up.railway.app` _(same URL)_ |

> ⚠️ **CRITICAL**: Both variables MUST start with `VITE_` — without this prefix, they won't work in the browser.

### 3.5 — Deploy
1. Click **"Deploy"**
2. Wait 1-2 minutes for the build
3. You'll see a **"Congratulations!"** screen with a preview

### 3.6 — Get Your Frontend URL
Your URL is shown on the dashboard. It looks like:
```
https://ephemeral-kspharsh.vercel.app
```

> ✅ Open it in your browser — you should see the EPHEMERAL landing page!

> 📋 **Copy your frontend URL.** You need it for the final step.

---

## STEP 4: Connect Everything Together (CRITICAL!)

Right now your backend doesn't know your frontend URL. You **must** fix this.

### 4.1 — Update Railway's CLIENT_URL
1. Go to [Railway Dashboard](https://railway.app/dashboard)
2. Click on your **project** → Click on the **service**
3. Go to **"Variables"** tab
4. Find `CLIENT_URL` and click on it to edit
5. **Replace** the temporary value with your **actual Vercel URL**:
```
https://ephemeral-kspharsh.vercel.app
```
> ⚠️ **NO trailing slash!** `https://myapp.vercel.app` ✅ NOT `https://myapp.vercel.app/` ❌

6. Click **"Update"** (or press Enter)
7. Railway will auto-redeploy (wait 1-2 min)

### 4.2 — Final Verification

Open your Vercel frontend URL and test:

| Test | Expected Result |
|---|---|
| Homepage loads | See "RAW PROTOCOL" landing page |
| Click "CREATE ROOM" | Room form appears |
| Fill name + click "INITIALIZE" | Get redirected to chat room |
| Send a message | Message appears in chat |
| Open same room in another tab/browser | Messages sync in real-time |
| Click SHARE button on mobile | Copies shareable link |
| Room code visible in sidebar | Shows room code + copy button |
| Dark mode toggle | Entire page switches theme |

> 🎉 **If all tests pass, your app is LIVE!**

---

## 📋 Quick Reference

### Your 3 URLs:
```
MongoDB:   mongodb+srv://ephemeral_admin:PASS@cluster.mongodb.net/ephemeral
Backend:   https://ephemeral-server-production-xxxx.up.railway.app
Frontend:  https://ephemeral-kspharsh.vercel.app
```
_(Replace with your actual URLs)_

### Environment Variables Summary:

**Railway (Backend):**
```env
MONGODB_URI=mongodb+srv://ephemeral_admin:PASS@cluster.mongodb.net/ephemeral?retryWrites=true&w=majority
CLIENT_URL=https://ephemeral-kspharsh.vercel.app
NODE_ENV=production
PORT=5000
```

**Vercel (Frontend):**
```env
VITE_API_URL=https://ephemeral-server-production-xxxx.up.railway.app
VITE_SOCKET_URL=https://ephemeral-server-production-xxxx.up.railway.app
```

---

## 🔧 Troubleshooting

### ❌ "CORS Error" in browser console
**Cause**: Backend doesn't recognize your frontend.
**Fix**: Go to Railway → Variables → Set `CLIENT_URL` to your **exact** Vercel URL (no trailing `/`). Wait for redeploy.

### ❌ "WebSocket connection failed"
**Cause**: `VITE_SOCKET_URL` is wrong or missing.
**Fix**: Go to Vercel → Settings → Environment Variables → Verify `VITE_SOCKET_URL` is your Railway URL. **Redeploy** after changing (Vercel → Deployments → ⋮ → Redeploy).

### ❌ "Page not found" when refreshing /chat/abc123
**Cause**: Missing SPA routing config.
**Fix**: The `client/vercel.json` file is already in your repo with the rewrite rules. If it's not working:
1. Go to Vercel → Project Settings → General
2. Verify **Root Directory** is `client`
3. The `vercel.json` should be auto-detected

### ❌ MongoDB Connection Error in Railway logs
**Cause**: Wrong password or IP not allowed.
**Fix**:
1. Check password in `MONGODB_URI` — if it has special chars like `@#$%`, URL-encode them
2. Go to Atlas → Network Access → Verify `0.0.0.0/0` is listed
3. Go to Atlas → Database Access → Verify your user exists

### ❌ Vercel build fails
**Cause**: Root directory not set to `client`.
**Fix**: Vercel → Settings → General → Root Directory → Change to `client`

### ❌ Railway deploy fails
**Cause**: Root directory not set to `server`.
**Fix**: Railway → Service → Settings → Root Directory → Set to `/server`

### ❌ Railway says "No start command"
**Cause**: Railway can't detect how to start the app.
**Fix**: Go to Settings → set Start Command to `npm start`

### ❌ Environment variable changes not taking effect on Vercel
**Cause**: Vite bakes env variables at **build time**, not runtime.
**Fix**: After changing any `VITE_*` variable, you must **redeploy**:
1. Vercel → Your project → Deployments tab
2. Click **⋮** on latest deployment → **"Redeploy"**

---

## 🔄 How to Push Updates

After you make code changes locally:

```bash
git add .
git commit -m "describe your changes"
git push origin main
```

Both **Vercel** and **Railway** will **auto-redeploy** from GitHub. No manual steps needed! 🚀

---

## 💰 Cost

| Service | Plan | Cost |
|---|---|---|
| MongoDB Atlas | M0 Sandbox | **FREE** (512 MB storage) |
| Railway | Free Trial | **FREE** ($5 credit/month, no sleeping!) |
| Vercel | Hobby | **FREE** (unlimited deploys) |
| **TOTAL** | | **$0/month** ✅ |

> 💡 **Railway advantage**: Unlike Render's free tier, Railway does **NOT** put your server to sleep. Your backend stays on 24/7 as long as you're within the $5/month free credit (a small chat app easily fits).
