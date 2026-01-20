# Vercel Deployment Guide

## Prerequisites

- Vercel account
- GitHub repository connected to Vercel
- MongoDB Atlas database
- OpenRouter API key

## Deployment Structure

This project uses **separate deployments**:
- **Frontend**: Client React app
- **Backend**: Express API server

## Step-by-Step Deployment

### 1. Deploy Backend (Server)

#### A. Create New Vercel Project
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. **Root Directory**: Set to `server`
5. **Framework Preset**: Other
6. Click "Deploy"

#### B. Set Environment Variables

Go to Project Settings → Environment Variables and add:

```bash
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/career-advisor?retryWrites=true&w=majority

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# OpenRouter API
OPENROUTER_API_KEY=sk-or-v1-your-api-key-here
OPENROUTER_MODEL_CHAT=xiaomi/mimo-v2-flash:free
OPENROUTER_MODEL_JSON=openai/gpt-3.5-turbo

# Optional
RAPIDAPI_KEY=your-rapidapi-key-for-jsearch
FRONTEND_URL=https://your-frontend-url.vercel.app

# Port (Vercel sets this automatically)
PORT=5001
```

> [!IMPORTANT]
> **Security**: Never commit `.env` files to GitHub. Use Vercel dashboard to set environment variables.

#### C. Verify Backend Deployment

After deployment, test the health endpoint:
```bash
curl https://your-backend-url.vercel.app/api/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2026-01-20T08:00:00.000Z",
  "service": "AI Career Advisor API"
}
```

---

### 2. Deploy Frontend (Client)

#### A. Create New Vercel Project
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Import the **same** GitHub repository
4. **Root Directory**: Set to `client`
5. **Framework Preset**: Vite
6. Click "Deploy"

#### B. Set Environment Variables

Go to Project Settings → Environment Variables and add:

```bash
# Backend API URL (IMPORTANT!)
VITE_API_URL=https://your-backend-url.vercel.app/api
```

> [!WARNING]
> Make sure to include `/api` at the end of the URL!

#### C. Redeploy Frontend

After setting environment variables:
1. Go to Deployments tab
2. Click "..." on the latest deployment
3. Click "Redeploy"

---

### 3. Update Backend CORS (If Needed)

If you get CORS errors, update the backend's allowed origins:

In `server/index.js`, the CORS is already configured to allow:
- `http://localhost:3000` (local development)
- `http://localhost:5173` (Vite dev server)
- `https://ai-career-advisor.vercel.app` (production frontend)
- Any `*.vercel.app` domain (preview deployments)

If your frontend URL is different, add it to the `allowedOrigins` array or set the `FRONTEND_URL` environment variable in backend.

---

## Verification Checklist

- [ ] Backend deployed successfully
- [ ] Backend health endpoint returns 200 OK
- [ ] All backend environment variables set
- [ ] Frontend deployed successfully
- [ ] `VITE_API_URL` set correctly in frontend
- [ ] Frontend can access backend API (no CORS errors)
- [ ] Registration works
- [ ] Login works
- [ ] Dashboard loads data

---

## Common Issues & Solutions

### Issue 1: 404 on API Calls

**Symptom**: `POST https://backend-url.vercel.app/auth/login 404`

**Cause**: Missing `/api` prefix in `VITE_API_URL`

**Solution**: 
```bash
# Wrong
VITE_API_URL=https://backend-url.vercel.app

# Correct
VITE_API_URL=https://backend-url.vercel.app/api
```

### Issue 2: CORS Errors

**Symptom**: `Access to XMLHttpRequest blocked by CORS policy`

**Cause**: Backend doesn't allow frontend origin

**Solution**: 
1. Set `FRONTEND_URL` environment variable in backend
2. Or update `allowedOrigins` in `server/index.js`
3. Redeploy backend

### Issue 3: MongoDB Connection Error

**Symptom**: Backend logs show MongoDB timeout

**Solution**:
1. Check `MONGODB_URI` is correct
2. Whitelist Vercel IPs in MongoDB Atlas:
   - Go to Network Access
   - Add IP: `0.0.0.0/0` (allow from anywhere)
   - Or add specific Vercel IPs

### Issue 4: Environment Variables Not Working

**Symptom**: API calls fail, undefined errors

**Solution**:
1. Verify environment variables are set in Vercel dashboard
2. **Redeploy** after setting environment variables
3. Check variable names match exactly (case-sensitive)

---

## Deployment URLs

Update these with your actual URLs:

- **Frontend**: `https://ai-career-advisor.vercel.app`
- **Backend**: `https://ai-career-advisor-api.vercel.app`

---

## Local Development vs Production

| Environment | Frontend URL | Backend URL |
|------------|--------------|-------------|
| Local | `http://localhost:3000` | `http://localhost:5001/api` |
| Production | `https://your-frontend.vercel.app` | `https://your-backend.vercel.app/api` |

---

## Updating Deployment

### Push to GitHub
```bash
git add .
git commit -m "your message"
git push origin main
```

Vercel will automatically redeploy when you push to the main branch.

### Manual Redeploy
1. Go to Vercel Dashboard
2. Select your project
3. Go to Deployments
4. Click "..." → "Redeploy"

---

## Monitoring

- **Logs**: Vercel Dashboard → Project → Deployments → View Function Logs
- **Analytics**: Vercel Dashboard → Project → Analytics
- **Errors**: Check browser console and Vercel logs

---

## Next Steps

1. Set up custom domain (optional)
2. Configure production database
3. Set up monitoring and alerts
4. Enable Vercel Analytics
5. Configure caching strategies
