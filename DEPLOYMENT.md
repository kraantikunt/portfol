# Vercel Deployment Guide

## Quick Deploy

### Prerequisites
- GitHub account
- Vercel account (free tier works)
- Notion integration setup (see README.md)

## Step-by-Step

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/ai-pm-portfolio.git
git push -u origin main
```

### 2. Import to Vercel

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel auto-detects Next.js settings

### 3. Configure Environment Variables

In Vercel project settings:

**Production Environment Variables:**
```
NOTION_API_KEY = secret_xxxxxxxxxxxxx
NOTION_DATABASE_ID = xxxxxxxxxxxxx
```

**Important:** These are SECRET values. Never commit to git.

### 4. Deploy

Click "Deploy"

Vercel will:
- Install dependencies
- Build Next.js app
- Deploy to global CDN
- Provide production URL

### 5. Verify

1. Visit your production URL
2. Confirm artifacts load from Notion
3. Test scroll-to-section navigation
4. Verify animations work

## Updating Content

Content updates automatically on:
- New deployments (git push triggers rebuild)
- Manual revalidation
- ISR timeout (configure in page.tsx if needed)

## Custom Domain

1. Vercel Dashboard → Project → Settings → Domains
2. Add your domain
3. Update DNS records as instructed
4. SSL auto-provisioned

## Troubleshooting

### Build Fails
- Check environment variables are set
- Verify Notion database structure matches schema
- Review build logs in Vercel dashboard

### Artifacts Don't Load
- Confirm NOTION_API_KEY has access
- Ensure database is shared with integration
- Check NOTION_DATABASE_ID is correct

### Images Missing
- Verify Next.js image domains in next.config.js
- Check Notion file permissions

## Performance Optimization

Vercel automatically handles:
- Edge caching
- Image optimization
- Automatic HTTPS
- Global CDN distribution

Target metrics:
- Lighthouse Performance: >90
- First Contentful Paint: <1.5s
- Time to Interactive: <3.5s

## Monitoring

Use Vercel Analytics (free tier):
- Real user metrics
- Core Web Vitals
- Page speed insights

---

Your site is now live and content-managed via Notion!
