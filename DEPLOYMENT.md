# 🚀 EPHEMERAL — Complete Deployment Guide

> Deploy your EPHEMERAL chat app live on the internet. This guide covers **every single step** for all major platforms.

---

## 📦 Architecture Overview

```
EPHEMERAL
├── client/          → React frontend (Vite)  → Deploy to Vercel / Netlify / Render
├── server/          → Node.js + Express + Socket.IO backend → Deploy to Render / Railway
└── MongoDB          → Database → Use MongoDB Atlas (free cloud)
```

**You need 3 things live:**
1. ✅ **MongoDB Atlas** — Free cloud database
2. ✅ **Backend (server/)** — Node.js server on Render / Railway
3. ✅ **Frontend (client/)** — React app on Vercel / Netlify / Render

---

## ⚠️ BEFORE YOU START — Environment Variables

Your app uses these environment variables:

### Server (.env)
| Variable | Example | Description |
|---|---|---|
| `PORT` | `5000` | Server port (auto-set by host) |
| `MONGODB_URI` | `mongodb+srv://user:pass@cluster.mongodb.net/ephemeral` | MongoDB connection string |
| `CLIENT_URL` | `https://your-app.vercel.app` | Your deployed frontend URL |

### Client (.env)
| Variable | Example | Description |
|---|---|---|
| `VITE_API_URL` | `https://your-server.onrender.com` | Your deployed backend URL |
| `VITE_SOCKET_URL` | `https://your-server.onrender.com` | Same as API URL |

---

## STEP 1: Setup MongoDB Atlas (Free Cloud Database)

> ⏱ Time: 5 minutes

### 1.1 Create Account
1. Go to [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Click **"Try Free"** → Sign up with Google or Email
3. Choose **FREE (M0)** cluster

### 1.2 Create Cluster
1. Select cloud provider: **AWS** (recommended)
2. Select region: **Mumbai (ap-south-1)** or closest to you
3. Cluster name: `ephemeral-cluster`
4. Click **"Create Cluster"** (takes ~2 min)

### 1.3 Setup Database Access
1. Go to **Database Access** (left sidebar)
2. Click **"Add New Database User"**
3. Set:
   - Username: `ephemeral_admin`
   - Password: **Generate a strong password** (SAVE THIS!)
   - Role: **Read and Write to Any Database**
4. Click **"Add User"**

### 1.4 Setup Network Access
1. Go to **Network Access** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** → This adds `0.0.0.0/0`
4. Click **"Confirm"**

> ⚠️ **IMPORTANT**: You MUST allow access from anywhere for cloud hosting to work!

### 1.5 Get Connection String
1. Go to **Database** (left sidebar)
2. Click **"Connect"** on your cluster
3. Select **"Connect your application"**
4. Copy the connection string. It looks like:
```
mongodb+srv://ephemeral_admin:<password>@ephemeral-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
```
5. **Replace `<password>`** with your actual password
6. **Add database name** before the `?`:
```
mongodb+srv://ephemeral_admin:YOUR_PASSWORD@ephemeral-cluster.xxxxx.mongodb.net/ephemeral?retryWrites=true&w=majority
```

> 📝 **SAVE THIS URL** — You'll need it in Step 2.

---

## STEP 2: Deploy Backend (Server)

Choose ONE platform below:

---

### OPTION A: Deploy on Render (Recommended — Free)

> ⏱ Time: 10 minutes

#### 2A.1 Create Render Account
1. Go to [https://render.com](https://render.com)
2. Sign up with **GitHub** (easiest)

#### 2A.2 Create Web Service
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repo: `KspHarsh/Ephemeral`
3. Configure:

| Setting | Value |
|---|---|
| **Name** | `ephemeral-server` |
| **Region** | Singapore or closest |
| **Branch** | `main` |
| **Root Directory** | `server` |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | **Free** |

#### 2A.3 Add Environment Variables
Scroll down to **"Environment Variables"** and add:

| Key | Value |
|---|---|
| `MONGODB_URI` | `mongodb+srv://ephemeral_admin:YOUR_PASSWORD@cluster.xxxxx.mongodb.net/ephemeral?retryWrites=true&w=majority` |
| `CLIENT_URL` | `https://your-frontend-url.vercel.app` (add this AFTER deploying frontend — come back and update) |
| `NODE_ENV` | `production` |

#### 2A.4 Deploy
1. Click **"Create Web Service"**
2. Wait for build to complete (3-5 min)
3. Your server URL will be: `https://ephemeral-server.onrender.com`
4. Test it: Visit `https://ephemeral-server.onrender.com/api/health`
   - You should see: `{"status":"OK","timestamp":"..."}`

> 📝 **SAVE YOUR SERVER URL** — You'll need it in Step 3.

> ⚠️ **Note**: Render free tier sleeps after 15 min of inactivity. First request takes ~30s to wake up.

---

### OPTION B: Deploy on Railway

> ⏱ Time: 8 minutes

#### 2B.1 Create Railway Account
1. Go to [https://railway.app](https://railway.app)
2. Sign up with **GitHub**

#### 2B.2 Create New Project
1. Click **"New Project"** → **"Deploy from GitHub Repo"**
2. Select `KspHarsh/Ephemeral`
3. Railway auto-detects Node.js

#### 2B.3 Configure Service
1. Click on the service → **"Settings"**
2. Set:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

#### 2B.4 Add Environment Variables
Go to **"Variables"** tab and add:

| Key | Value |
|---|---|
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `CLIENT_URL` | Your frontend URL (update after Step 3) |
| `PORT` | `5000` |

#### 2B.5 Generate Domain
1. Go to **"Settings"** → **"Networking"**
2. Click **"Generate Domain"**
3. Your URL: `https://ephemeral-server-production.up.railway.app`

> 📝 **SAVE YOUR SERVER URL**

---

## STEP 3: Deploy Frontend (Client)

Choose ONE platform below:

---

### OPTION A: Deploy on Vercel (Recommended — Free)

> ⏱ Time: 5 minutes

#### 3A.1 Create Vercel Account
1. Go to [https://vercel.com](https://vercel.com)
2. Sign up with **GitHub**

#### 3A.2 Import Project
1. Click **"Add New..."** → **"Project"**
2. Import `KspHarsh/Ephemeral` from GitHub
3. Configure:

| Setting | Value |
|---|---|
| **Framework Preset** | `Vite` |
| **Root Directory** | `client` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |

#### 3A.3 Add Environment Variables
Click **"Environment Variables"** and add:

| Key | Value |
|---|---|
| `VITE_API_URL` | `https://ephemeral-server.onrender.com` (your backend URL from Step 2) |
| `VITE_SOCKET_URL` | `https://ephemeral-server.onrender.com` (same URL) |

> ⚠️ **CRITICAL**: Vite env variables MUST start with `VITE_` to be accessible in the browser.

#### 3A.4 Deploy
1. Click **"Deploy"**
2. Wait 1-2 minutes
3. Your frontend URL: `https://ephemeral-xxxxx.vercel.app`

#### 3A.5 Fix Client-Side Routing
Since this is a React SPA, you need to handle client-side routes. Create this file:

**File**: `client/vercel.json`
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Push this file to GitHub:
```bash
git add client/vercel.json
git commit -m "add vercel rewrite rules for SPA routing"
git push origin main
```

Vercel will auto-redeploy.

---

### OPTION B: Deploy on Netlify (Free)

> ⏱ Time: 5 minutes

#### 3B.1 Create Netlify Account
1. Go to [https://netlify.com](https://netlify.com)
2. Sign up with **GitHub**

#### 3B.2 Import Project
1. Click **"Add new site"** → **"Import an existing project"**
2. Connect GitHub → Select `KspHarsh/Ephemeral`
3. Configure:

| Setting | Value |
|---|---|
| **Base directory** | `client` |
| **Build command** | `npm run build` |
| **Publish directory** | `client/dist` |

#### 3B.3 Add Environment Variables
Go to **Site settings** → **Environment variables** and add:

| Key | Value |
|---|---|
| `VITE_API_URL` | `https://ephemeral-server.onrender.com` |
| `VITE_SOCKET_URL` | `https://ephemeral-server.onrender.com` |

#### 3B.4 Fix Client-Side Routing
Create this file for Netlify SPA routing:

**File**: `client/public/_redirects`
```
/*    /index.html   200
```

Push to GitHub:
```bash
git add client/public/_redirects
git commit -m "add netlify redirects for SPA routing"
git push origin main
```

---

### OPTION C: Deploy on Render (Both frontend + backend on same platform)

#### 3C.1 Create Static Site
1. In Render, click **"New +"** → **"Static Site"**
2. Connect GitHub repo: `KspHarsh/Ephemeral`
3. Configure:

| Setting | Value |
|---|---|
| **Name** | `ephemeral-client` |
| **Branch** | `main` |
| **Root Directory** | `client` |
| **Build Command** | `npm install && npm run build` |
| **Publish Directory** | `dist` |

4. Add Environment Variables:

| Key | Value |
|---|---|
| `VITE_API_URL` | `https://ephemeral-server.onrender.com` |
| `VITE_SOCKET_URL` | `https://ephemeral-server.onrender.com` |

5. Under **"Redirects/Rewrites"**, add:
   - Source: `/*`
   - Destination: `/index.html`
   - Action: `Rewrite`

---

## STEP 4: Connect Frontend ↔ Backend (CRITICAL)

After both are deployed, you MUST update the URLs:

### 4.1 Update Backend's CLIENT_URL
1. Go to your **backend hosting** (Render/Railway)
2. Update the `CLIENT_URL` environment variable:
```
CLIENT_URL = https://your-frontend-url.vercel.app
```

### 4.2 Verify Connection
1. Open your frontend URL in browser
2. Create a room → you should get a room code
3. Join the room → messages should work in real-time

> 🔧 If you see CORS errors in console, double-check that `CLIENT_URL` on the backend matches your exact frontend URL (no trailing slash!).

---

## 📋 Complete Checklist

```
✅ MongoDB Atlas
   □ Created free cluster
   □ Created database user
   □ Allowed all IPs (0.0.0.0/0)
   □ Got connection string

✅ Backend (Render/Railway)
   □ Root directory: server
   □ Build: npm install
   □ Start: npm start
   □ MONGODB_URI set
   □ CLIENT_URL set to frontend URL
   □ /api/health returns OK

✅ Frontend (Vercel/Netlify/Render)
   □ Root directory: client
   □ Build: npm run build
   □ Output: dist
   □ VITE_API_URL set to backend URL
   □ VITE_SOCKET_URL set to backend URL
   □ SPA routing configured (vercel.json / _redirects)
   □ Site loads without errors

✅ Final Verification
   □ Homepage loads
   □ Can create a room
   □ Can join a room with code
   □ Messages send and receive in real-time
   □ Dark mode toggle works
   □ Room code copy works
```

---

## 🔧 Troubleshooting

### "CORS Error" in browser console
**Fix**: Update `CLIENT_URL` on your backend to match your frontend URL exactly.
```
# ❌ Wrong
CLIENT_URL=https://myapp.vercel.app/

# ✅ Correct
CLIENT_URL=https://myapp.vercel.app
```

### "WebSocket connection failed"
**Fix**: Make sure `VITE_SOCKET_URL` points to your backend URL (same as `VITE_API_URL`).

### "MongoDB connection error"
**Fix**:
1. Check that your MongoDB password has no special characters (or URL-encode them)
2. Verify **Network Access** is set to `0.0.0.0/0`
3. Ensure the database name is in the connection string

### "Page not found" on refresh (e.g., /chat/abc123)
**Fix**: Add SPA redirect rules:
- **Vercel**: `vercel.json` with rewrites
- **Netlify**: `_redirects` file
- **Render**: Rewrite rule `/* → /index.html`

### "Build failed" on Vercel/Netlify
**Fix**: Make sure `Root Directory` is set to `client` (not the repo root).

### "Backend sleeps on Render free tier"
**Fix**: This is normal on free tier. First request takes ~30 seconds. Options:
1. Upgrade to paid ($7/month)
2. Use a cron job to ping your `/api/health` endpoint every 14 minutes
3. Use Railway instead (gives free $5 credit/month)

---

## 🎯 Recommended Stack (Cheapest & Easiest)

| Component | Platform | Cost |
|---|---|---|
| Database | MongoDB Atlas | **Free** (512 MB) |
| Backend | Render | **Free** (sleeps after 15min) |
| Frontend | Vercel | **Free** (unlimited) |

**Total cost: $0/month** 🎉

---

## 📱 Custom Domain (Optional)

### On Vercel:
1. Go to **Project Settings** → **Domains**
2. Add your domain: `chat.yourdomain.com`
3. Add DNS records as shown

### On Render:
1. Go to service **Settings** → **Custom Domains**
2. Add domain and configure DNS

### On Netlify:
1. Go to **Domain Settings** → **Add custom domain**
2. Follow DNS setup instructions

> After adding a custom domain, update `CLIENT_URL` on your backend to match!

---

## 🔄 Auto-Deploy (Already Setup!)

Since you connected GitHub, **every `git push` to `main` will auto-deploy** on all platforms. Just:

```bash
git add .
git commit -m "your changes"
git push origin main
```

Both frontend and backend will rebuild automatically. 🚀
