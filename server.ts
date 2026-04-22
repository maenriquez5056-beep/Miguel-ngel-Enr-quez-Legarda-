import express from 'express';
import { createServer as createViteServer } from 'vite';
import { Client } from '@notionhq/client';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize Notion Client safely
  let notion: Client | null = null;
  if (process.env.NOTION_API_KEY) {
    notion = new Client({ auth: process.env.NOTION_API_KEY });
  }

  // API Endpoint to fetch database info by section
  app.get('/api/notion/:section', async (req, res) => {
    const { section } = req.params;

    if (!notion) {
      return res.json({ connected: false, message: 'La clave de API de Notion no está configurada.' });
    }

    const dbIds: Record<string, string | undefined> = {
      editorial: process.env.NOTION_EDITORIAL_DB_ID,
      proyectos: process.env.NOTION_PROYECTOS_DB_ID,
      fotografias: process.env.NOTION_FOTOGRAFIAS_DB_ID,
      personal: process.env.NOTION_PERSONAL_DB_ID,
    };

    const dbId = dbIds[section.toLowerCase()];

    if (!dbId) {
      return res.json({ connected: false, message: `No se encontró el ID de base de datos para la sección '${section}'.` });
    }

    try {
      // Execute both query and retrieve concurrently
      const [response, dbInfo] = await Promise.all([
        notion.databases.query({ database_id: dbId }),
        notion.databases.retrieve({ database_id: dbId })
      ]);
      
      const items = response.results.map((page: any) => {
        const props = page.properties;
        const normalized: any = { id: page.id };

        for (const key in props) {
          const prop = props[key];
          if (prop.type === 'title') normalized[key] = prop.title[0]?.plain_text || '';
          else if (prop.type === 'rich_text') normalized[key] = prop.rich_text[0]?.plain_text || '';
          else if (prop.type === 'url') normalized[key] = prop.url;
          else if (prop.type === 'select') normalized[key] = prop.select?.name || '';
          else if (prop.type === 'multi_select') normalized[key] = prop.multi_select.map((s: any) => s.name);
          else if (prop.type === 'date') normalized[key] = prop.date?.start || '';
          else if (prop.type === 'number') normalized[key] = prop.number;
          else if (prop.type === 'files' && prop.files.length > 0) {
            // We want to return an array of URLs if there are multiple images
            // But to avoid breaking existing code, we return the first image directly as a string 
            // if we know it's a single one, but for fotografias, we might want multiple. 
            // In fact, let's export all urls as an array if there's more than one, else just the string.
            if (prop.files.length === 1) {
              normalized[key] = prop.files[0].file?.url || prop.files[0].external?.url || '';
            } else {
              normalized[key] = prop.files.map((f: any) => f.file?.url || f.external?.url || '').filter(Boolean);
            }
          }
        }
        return normalized;
      });

      // Extract Database Title and Description from Notion
      const dbTitle = (dbInfo as any).title?.[0]?.plain_text || '';
      const dbDescription = (dbInfo as any).description?.[0]?.plain_text || '';

      return res.json({ connected: true, data: items, metadata: { title: dbTitle, description: dbDescription } });
    } catch (error: any) {
      console.error(`Error de Notion API en ${section}:`, error.message);
      return res.status(500).json({ connected: false, error: error.message });
    }
  });

  // Helper endpoint to list all available databases (so user can find their IDs)
  app.get('/api/notion-databases', async (req, res) => {
    if (!notion) {
      return res.json({ connected: false, message: 'Notion no está configurado (Falta API Key).' });
    }
    try {
      const response = await notion.search({});
      const dbs = response.results
        .filter((res: any) => res.object === 'database')
        .map((db: any) => ({
          id: db.id,
          title: db.title[0]?.plain_text || 'Sin título',
          url: db.url,
        }));
      return res.json({ connected: true, databases: dbs });
    } catch (error: any) {
      return res.status(500).json({ connected: false, error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Para producción servimos el build empaquetado de React
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();