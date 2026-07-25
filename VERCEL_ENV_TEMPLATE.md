# Environment Variables Template for Vercel

## Backend Environment Variables

Copy these to Vercel Dashboard → Backend Project → Settings → Environment Variables

```bash
# Database Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/career-advisor?retryWrites=true&w=majority

# Authentication
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters-long

# OpenRouter API Configuration
OPENROUTER_MODEL=nvidia/nemotron-3-super-120b-a12b:free
OPENROUTER_MODEL_CHAT=nvidia/nemotron-3-super-120b-a12b:free
OPENROUTER_MODEL_JSON=nvidia/nemotron-3-super-120b-a12b:free

# Optional: Job Search API
RAPIDAPI_KEY=your-rapidapi-key-for-jsearch

# Optional: Frontend URL for CORS
FRONTEND_URL=https://ai-career-advisor.vercel.app

# Server Port (Vercel sets automatically, but can override)
PORT=5001
```

---

## Frontend Environment Variables

Copy these to Vercel Dashboard → Frontend Project → Settings → Environment Variables

```bash
# Backend API URL (CRITICAL - Must include /api at the end!)
VITE_API_URL=https://ai-career-advisor-api.vercel.app/api
```

---

## Important Notes

1. **Never commit `.env` files** - They are gitignored for security
2. **VITE_API_URL must end with `/api`** - This is the base URL for all API calls
3. **Redeploy after setting variables** - Changes only take effect after redeployment
4. **Use production values** - Don't use localhost URLs in production
5. **MongoDB Atlas IP Whitelist** - Add `0.0.0.0/0` to allow Vercel connections

---

## How to Set in Vercel

1. Go to https://vercel.com/dashboard
2. Select your project (backend or frontend)
3. Go to **Settings** → **Environment Variables**
4. Add each variable:
   - Name: `MONGODB_URI`
   - Value: `mongodb+srv://...`
   - Environment: Production, Preview, Development (select all)
5. Click **Save**
6. **Redeploy** your project for changes to take effect

---

## Verification

### Backend
```bash
# Should return 200 OK
curl https://your-backend-url.vercel.app/api/health
```

### Frontend
Open browser console on your frontend URL and check:
```javascript
// Should show your backend URL
console.log(import.meta.env.VITE_API_URL)
// Expected: https://your-backend-url.vercel.app/api
```
