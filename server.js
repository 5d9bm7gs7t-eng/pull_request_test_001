import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

app.get('/api/readme', async (_req, res) => {
  try {
    const readme = await fs.readFile(path.join(__dirname, 'README.md'), 'utf-8');
    res.type('text/plain').send(readme);
  } catch {
    res.status(404).type('text/plain').send('README.md not found');
  }
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
