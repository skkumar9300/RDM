import express from 'express';
import { fileURLToPath } from 'node:url';
import api from './api/index.ts';

const app = express();
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
app.disable('x-powered-by');
app.use('/api', api);
app.use(express.static(dist));
app.get('*', (req, res) => res.sendFile('index.html', { root: dist }));
const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Rajdhara Masale is listening on port ${port}.`));
