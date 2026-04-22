import { Client } from '@notionhq/client';
import 'dotenv/config';

const notion = new Client({ auth: process.env.NOTION_API_KEY });

async function checkProyectos() {
    try {
      const resp = await notion.databases.query({ database_id: process.env.NOTION_PROYECTOS_DB_ID as string });
      console.log(`\n--- DATA FOR PROYECTOS ---`);
      if (resp.results.length > 0) {
        resp.results.forEach((r: any) => {
           console.log("Item:", r.properties['Nombre']?.title[0]?.plain_text);
        });
      } else {
        console.log("No data");
      }
    } catch (e: any) {
      console.log(`Error testing proyectos:`, e.message);
    }
}
checkProyectos();
