import { Client } from '@notionhq/client';
import { Artifact } from '@/types/artifact';

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const databaseId = process.env.NOTION_DATABASE_ID || '';

export async function getArtifacts(): Promise<Artifact[]> {
  try {
    const response = await notion.databases.query({
      database_id: databaseId,
      filter: {
        property: 'Status',
        select: {
          does_not_equal: 'Archived',
        },
      },
      sorts: [
        {
          property: 'Order',
          direction: 'ascending',
        },
      ],
    });

    const artifacts: Artifact[] = response.results.map((page: any) => {
      const props = page.properties;

      return {
        id: page.id,
        title: props.Title?.title?.[0]?.plain_text || 'Untitled',
        slug: props.Slug?.rich_text?.[0]?.plain_text || '',
        type: props.Type?.select?.name || '',
        status: props.Status?.select?.name || 'Live',
        order: props.Order?.number || 0,
        hook: props['One-line Hook']?.rich_text?.[0]?.plain_text || '',
        problem: extractRichText(props.Problem?.rich_text),
        systemDesign: extractRichText(props['System Design']?.rich_text),
        architecture: extractRichText(props.Architecture?.rich_text),
        tradeoffs: extractRichText(props.Tradeoffs?.rich_text),
        metrics: extractRichText(props.Metrics?.rich_text),
        coverImage: props['Cover Image']?.files?.[0]?.file?.url || 
                    props['Cover Image']?.files?.[0]?.external?.url || 
                    undefined,
      };
    });

    return artifacts;
  } catch (error) {
    console.error('Error fetching artifacts from Notion:', error);
    return [];
  }
}

function extractRichText(richText: any[]): string {
  if (!richText || !Array.isArray(richText)) return '';
  return richText.map((text) => text.plain_text).join('');
}
