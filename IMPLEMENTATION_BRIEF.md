# IMPLEMENTATION BRIEF FOR CLAUDE

I have created:
* A Notion database called "Portfolio Artifacts"
* A Notion integration
* Added NOTION_API_KEY and NOTION_DATABASE_ID to `.env.local`

Now implement full CMS integration and render the artifacts on the homepage.

Do the following:

1. In `/lib/notion.ts`
   * Initialize the Notion client using `@notionhq/client`
   * Use `process.env.NOTION_API_KEY`
   * Query the database using `process.env.NOTION_DATABASE_ID`
   * Filter where Status is not Archived
   * Sort results by Order ascending
   * Map response into a clean Artifact type object
   * Gracefully handle missing properties

2. In `/app/page.tsx`
   * Fetch artifacts using a server-side async function
   * Do NOT fetch on client
   * Pass artifacts to ArtifactGrid component

3. In `ArtifactGrid.tsx`
   * Render cards dynamically from artifacts array
   * Display:
      * Title
      * One-line Hook
      * Type
      * WIP badge if Status = WIP
   * On click, scroll smoothly to corresponding section by slug

4. In `ArtifactSection.tsx`
   * Render full artifact details:
      * Problem
      * System Design
      * Architecture
      * Tradeoffs
      * Metrics
   * Use for scroll targeting

5. Do not hardcode any artifact data.

6. Ensure code works with Next.js 14 App Router.

7. Ensure environment variables are server-only.

8. Add minimal error logging if fetch fails.

9. Do not modify animation yet.

After implementing:
* Confirm that when I add a new row in Notion with Status = Live, it appears automatically on the site.

That's it.
