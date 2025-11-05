# 🚀 Deploy Your Portfolio - Quick Steps

## Step 1: Push to GitHub

Run these commands in your terminal (in the portfolio folder):

```bash
cd portfolio
git init
git add .
git commit -m "Portfolio website ready for deployment"
git branch -M main
git remote add origin https://github.com/mayanknaruka/portfolio.git
git push -u origin main
```

**Note:** If the repository doesn't exist, create it first on GitHub.com

---

## Step 2: Deploy to Vercel (FREE)

1. **Go to:** [vercel.com/new](https://vercel.com/new)
2. **Sign in** with your GitHub account
3. **Click "Import Project"**
4. **Select** your `portfolio` repository
5. **Click "Deploy"**
6. **Wait 2 minutes** - Done! ✅

Your site will be live at: `https://portfolio-username.vercel.app`

---

## Step 3: Update URLs (After Deployment)

After deployment, update these files with your actual Vercel URL:

1. **`app/sitemap.ts`** - Update baseUrl
2. **`public/robots.txt`** - Update sitemap URL
3. **`app/layout.tsx`** - Update metadataBase (if needed)

---

## ✨ That's It!

Your portfolio will be live in minutes!

**Need help?** Check `DEPLOY_CHECKLIST.md` for more details.

