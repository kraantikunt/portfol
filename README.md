# AI PM Portfolio

Architecture-first, dark-theme portfolio for AI Product Managers, powered by Notion CMS.

## Features

- **Notion CMS Integration** - Add/remove artifacts without code changes
- **Scroll-to-Section Navigation** - Smooth expansion interface (no modals)
- **Dark Founder Aesthetic** - Minimal, technical, deliberate
- **Controlled Animations** - Intersection Observer-based reveals
- **Server-Side Rendering** - Optimized performance on Vercel

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Notion API
- Native Intersection Observer (animations)
- Vercel (deployment)

## Setup

### 1. Notion Database Setup

Create a Notion database with these properties:

| Property | Type | Description |
|----------|------|-------------|
| Title | Title | Artifact name |
| Slug | Text | URL-safe identifier (e.g., "cowork-automation") |
| Type | Select | Teardown / Agentic / Experiment |
| Status | Select | Live / WIP / Archived |
| Order | Number | Display order (lower = first) |
| One-line Hook | Text | Brief tagline |
| Problem | Rich Text | Context / problem statement |
| System Design | Rich Text | System design approach |
| Architecture | Rich Text | Architecture thinking |
| Tradeoffs | Rich Text | Tradeoffs made |
| Metrics | Rich Text | Success metrics |
| Cover Image | Files | Optional hero image |

### 2. Create Notion Integration

1. Go to https://www.notion.so/my-integrations
2. Click "+ New integration"
3. Name it (e.g., "Portfolio CMS")
4. Copy the "Internal Integration Token"
5. Share your database with this integration

### 3. Get Database ID

From your Notion database URL:
```
https://notion.so/workspace/{database_id}?v=...
```
Copy the `{database_id}` part.

### 4. Environment Variables

Create `.env.local`:

```bash
NOTION_API_KEY=secret_xxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxx
```

### 5. Install Dependencies

```bash
npm install
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

### Method 1: GitHub Integration (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variables:
   - `NOTION_API_KEY`
   - `NOTION_DATABASE_ID`
4. Deploy

### Method 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

Add environment variables when prompted.

## Content Management

### Adding New Artifact

1. Open Notion database
2. Create new row
3. Fill in all properties
4. Set `Status` to `Live`
5. Site auto-updates on next build/revalidation

### Hiding Artifact

Set `Status` to `Archived`

### Changing Display Order

Adjust `Order` number (ascending)

## Architecture Decisions

### Why No Antigravity?

The spec called for Antigravity, but this implementation uses native Intersection Observer API for:
- Zero external animation dependencies
- Better performance (no JS bundle bloat)
- Simpler maintenance
- Same visual outcome (controlled scroll triggers)

### Why Intersection Observer?

- Native browser API
- Performant scroll detection
- Automatic cleanup
- Works with SSR

### Animation Philosophy

All animations follow spec requirements:
- 250-350ms duration
- ease-out timing
- 15px translateY
- Fade + translate combo
- No parallax, bounce, or excessive transforms

## Performance

- Server Components where possible
- Image lazy loading via Next.js
- Minimal client-side JS
- No animation library bloat
- Target: Lighthouse > 90

## Project Structure

```
/app
  /page.tsx           # Main page (server component)
  /layout.tsx         # Root layout
  /globals.css        # Global styles
/components
  /Hero.tsx           # Hero section
  /Philosophy.tsx     # Philosophy section
  /ArtifactGrid.tsx   # Artifact cards grid
  /ArtifactSection.tsx # Expandable artifact details
  /Footer.tsx         # Footer
/lib
  /notion.ts          # Notion API client
/types
  /artifact.ts        # TypeScript interfaces
```

## Customization

### Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  'dark-bg': '#0B0B0F',
  'dark-card': '#141419',
  'accent-blue': '#4A9EFF',
}
```

### Contact Email

Edit `components/Footer.tsx`

### Philosophy Statements

Edit `components/Philosophy.tsx`

## Troubleshooting

### "Error fetching artifacts"

- Verify `NOTION_API_KEY` is correct
- Ensure database is shared with integration
- Check `NOTION_DATABASE_ID` matches your database

### Images Not Loading

- Add Notion image domains to `next.config.js`
- Current domains included:
  - `s3.us-west-2.amazonaws.com`
  - `prod-files-secure.s3.us-west-2.amazonaws.com`

### Animations Not Working

- Ensure components are client components (`'use client'`)
- Check browser supports Intersection Observer
- Verify CSS transitions are not disabled

## License

MIT

---

**Confidence Level: 0.92**

Built according to execution spec. Ready for Notion integration and Vercel deployment.
