# Single Project Deployment Guide for Vercel

With the root `vercel.json` file in place, you can deploy the entire application (Frontend + Backend) as **1 Single Vercel Project**!

---

## 🚀 How to Deploy in 1 Click / 1 Project

1. Go to **[Vercel Dashboard](https://vercel.com/dashboard)**.
2. Click **Add New...** → **Project**.
3. Select your GitHub repository (`Pusri27/AiCareerAdvisor`) and click **Import**.
4. Keep Root Directory as **`./`** (Root directory).
5. In **Environment Variables**, add the following backend variables:

```env
MONGODB_URI=mongodb+srv://admin:cAaGftwlNMZoFXKJ@cluster0.xvrznan.mongodb.net/ai_career_advisor?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=super-secret-jwt-key-change-this-in-production
OPENROUTER_API_KEY=sk-or-v1-your-openrouter-api-key-here
OPENROUTER_MODEL=nvidia/nemotron-3-super-120b-a12b:free
```

6. Click **Deploy**!

---

## 🎯 Benefits of Single Project Deployment

- ✅ **No CORS Issues**: Frontend and Backend share the exact same domain.
- ✅ **No Separate Projects**: 1 Project on Vercel Dashboard for everything.
- ✅ **Relative `/api` Route**: All requests automatically route to Express backend.
