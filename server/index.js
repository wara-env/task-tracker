import express from 'express';
import cors from 'cors';
import { readFile, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'data', 'tasks.json');
const VALID_STATUSES = ['pending', 'in-progress', 'completed'];
const VALID_PRIORITIES = ['low', 'medium', 'high'];

app.use(cors());
app.use(express.json());

async function getTasks() {
  return JSON.parse(await readFile(DATA_FILE, 'utf8'));
}
async function saveTasks(tasks) {
  await writeFile(DATA_FILE, JSON.stringify(tasks, null, 2));
}

app.get('/api/health', (_req, res) => res.json({ status: 'ok', message: 'TaskFlow API is running' }));
app.get('/api/tasks', async (_req, res, next) => {
  try { res.json(await getTasks()); } catch (error) { next(error); }
});
app.post('/api/tasks', async (req, res, next) => {
  try {
    const { title, description = '', status = 'pending', priority = 'medium', dueDate = '' } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: 'Judul tugas wajib diisi.' });
    if (!VALID_STATUSES.includes(status) || !VALID_PRIORITIES.includes(priority)) return res.status(400).json({ message: 'Status atau prioritas tidak valid.' });
    const tasks = await getTasks();
    const task = { id: randomUUID(), title: title.trim(), description: description.trim(), status, priority, dueDate, createdAt: new Date().toISOString() };
    tasks.unshift(task);
    await saveTasks(tasks);
    res.status(201).json(task);
  } catch (error) { next(error); }
});
app.put('/api/tasks/:id', async (req, res, next) => {
  try {
    const tasks = await getTasks();
    const index = tasks.findIndex(task => task.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Tugas tidak ditemukan.' });
    const { title, description = '', status, priority, dueDate = '' } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: 'Judul tugas wajib diisi.' });
    if (!VALID_STATUSES.includes(status) || !VALID_PRIORITIES.includes(priority)) return res.status(400).json({ message: 'Status atau prioritas tidak valid.' });
    tasks[index] = { ...tasks[index], title: title.trim(), description: description.trim(), status, priority, dueDate };
    await saveTasks(tasks);
    res.json(tasks[index]);
  } catch (error) { next(error); }
});
app.patch('/api/tasks/:id/status', async (req, res, next) => {
  try {
    const tasks = await getTasks();
    const task = tasks.find(item => item.id === req.params.id);
    if (!task) return res.status(404).json({ message: 'Tugas tidak ditemukan.' });
    if (!VALID_STATUSES.includes(req.body.status)) return res.status(400).json({ message: 'Status tidak valid.' });
    task.status = req.body.status;
    await saveTasks(tasks);
    res.json(task);
  } catch (error) { next(error); }
});
app.delete('/api/tasks/:id', async (req, res, next) => {
  try {
    const tasks = await getTasks();
    const filtered = tasks.filter(task => task.id !== req.params.id);
    if (filtered.length === tasks.length) return res.status(404).json({ message: 'Tugas tidak ditemukan.' });
    await saveTasks(filtered);
    res.json({ message: 'Tugas berhasil dihapus.' });
  } catch (error) { next(error); }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
});
app.listen(PORT, () => console.log(`TaskFlow API berjalan di http://localhost:${PORT}`));
