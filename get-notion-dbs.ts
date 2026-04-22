import { Client } from '@notionhq/client';

const notion = new Client({ auth: 'ntn_B17959917233TlfqC03nodQmZ60ZNO3vW7G7XDkkCMLejD' });

async function getDbs() {
  try {
    const result = await notion.search({});
    console.log(JSON.stringify(result.results.filter((res: any) => res.object === 'database').map((db: any) => ({ id: db.id, title: db.title[0]?.plain_text })), null, 2));
  } catch (e: any) {
    console.error(e.message);
  }
}

getDbs();
