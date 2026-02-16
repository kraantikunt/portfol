# Quick Start Guide

Get your AI PM Portfolio running in 10 minutes.

## What You'll Need

- [ ] Notion account (free)
- [ ] Node.js 18+ installed
- [ ] GitHub account (for deployment)
- [ ] Vercel account (free tier)

## Step 1: Set Up Notion (5 min)

### Create Your Database

1. Open Notion
2. Create a new page
3. Add a database (Table view)
4. Name it "Portfolio Artifacts"

### Add Required Properties

Click "+ New property" and create:

| Property Name | Type | Options |
|--------------|------|---------|
| Title | Title | (default) |
| Slug | Text | - |
| Type | Select | Teardown, Agentic, Experiment |
| Status | Select | Live, WIP, Archived |
| Order | Number | - |
| One-line Hook | Text | - |
| Problem | Text | - |
| System Design | Text | - |
| Architecture | Text | - |
| Tradeoffs | Text | - |
| Metrics | Text | - |
| Cover Image | Files & media | - |

### Create Integration

1. Go to https://www.notion.so/my-integrations
2. Click "New integration"
3. Name: "Portfolio CMS"
4. Associated workspace: Your workspace
5. Click "Submit"
6. **Copy the "Internal Integration Secret"** (starts with `secret_`)

### Share Database

1. Open your database
2. Click "•••" (top right)
3. Click "Add connections"
4. Select "Portfolio CMS"
5. Click "Confirm"

### Get Database ID

From your database URL:
```
https://www.notion.so/{workspace}/{THIS-IS-DATABASE-ID}?v=...
                                ^^^^^^^^^^^^^^^^^^^^^^^^
```
Copy the 32-character ID between workspace name and `?v=`

## Step 2: Local Setup (3 min)

### Install Dependencies

```bash
cd ai-pm-portfolio
npm install
```

### Configure Environment

Create `.env.local`:

```bash
NOTION_API_KEY=secret_YOUR_SECRET_HERE
NOTION_DATABASE_ID=YOUR_DATABASE_ID_HERE
```

Replace with your actual values from Step 1.

### Add Sample Content

In Notion, create your first artifact:

| Field | Example |
|-------|---------|
| Title | Cowork File Automation |
| Slug | cowork-automation |
| Type | Agentic |
| Status | Live |
| Order | 1 |
| One-line Hook | AI-powered desktop automation for non-technical teams |
| Problem | Teams waste hours on repetitive file management... |
| System Design | Multi-agent orchestration with local-first architecture... |
| Architecture | Event-driven system with file watchers and LLM routing... |
| Tradeoffs | Chose simplicity over perfect accuracy... |
| Metrics | 40% reduction in manual file operations... |

### Run Locally

```bash
npm run dev
```

Open http://localhost:3000

You should see:
- Hero with headline
- Philosophy section
- Your artifact card
- Clicking card scrolls to expanded section

## Step 3: Deploy to Vercel (2 min)

### Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

### Deploy

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your repository
4. Add environment variables:
   - `NOTION_API_KEY` = your secret
   - `NOTION_DATABASE_ID` = your database ID
5. Click "Deploy"

Done! Your site is live.

## What's Next?

### Add More Artifacts

Just add rows to your Notion database. Site updates automatically on next deployment.

### Customize

- **Email:** Edit `components/Footer.tsx`
- **Philosophy:** Edit `components/Philosophy.tsx`
- **Colors:** Edit `tailwind.config.ts`
- **Metadata:** Edit `app/page.tsx`

### Content Strategy

Follow the spec tone:
- **Assertion-first** (not "I'm passionate about")
- **Systems language** (not features)
- **Operator mindset** (not presenter)

Examples:
- ✅ "Designed multi-agent orchestration system"
- ❌ "Passionate about building AI products"

### Workflow

1. Draft artifact in Notion
2. Set Status = WIP (shows badge)
3. Refine content
4. Set Status = Live
5. Git push (triggers redeployment)
6. Content goes live

## Troubleshooting

**"Error fetching artifacts"**
- Check NOTION_API_KEY is correct
- Verify database is shared with integration

**Images not showing**
- Notion images work automatically
- If custom images, add domains to next.config.js

**Animations laggy**
- Normal on first load (cold start)
- Subsequent loads are fast (cached)

## Support

File issues at: [Your GitHub repo]/issues

---

**You're ready to ship!**

Remember: This is architecture-first. Content updates via Notion. No code edits needed for new artifacts.

**Confidence Level: 0.92**
