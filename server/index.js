'use strict';

const express   = require('express');
const cors      = require('cors');
const jwt       = require('jsonwebtoken');
const bcrypt    = require('bcryptjs');
const initSqlJs = require('sql.js');
const path      = require('path');
const fs        = require('fs');

const app        = express();
const PORT       = 3000;
const JWT_SECRET = 'wakeup_secret_key_2026';
const DB_FILE    = path.join(__dirname, 'wakeup.db');

app.use(cors());
app.use(express.json());

let db;

function saveDb() {
  const data = db.export();
  fs.writeFileSync(DB_FILE, Buffer.from(data));
}

async function initDb() {
  const SQL = await initSqlJs();

  if (fs.existsSync(DB_FILE)) {
    db = new SQL.Database(fs.readFileSync(DB_FILE));
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      gender TEXT NOT NULL,
      dob TEXT NOT NULL,
      password TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS alarms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      time TEXT NOT NULL,
      name TEXT NOT NULL,
      days TEXT NOT NULL,
      enabled INTEGER NOT NULL DEFAULT 1,
      created_at INTEGER NOT NULL
    );
  `);

  const existing = dbGet('SELECT id FROM users WHERE email = ?', ['demo@wakeup.app']);
  if (!existing) {
    const hash = bcrypt.hashSync('demo123', 10);
    const uid  = dbRun(
      'INSERT INTO users (name,email,gender,dob,password,created_at) VALUES (?,?,?,?,?,?)',
      ['Тарас Турчик','demo@wakeup.app','male','2006-06-08',hash,'20.04.2026']
    );
    [
      { time:'06:30', name:'Ранкова зарядка', days:[1,2,3,4,5], enabled:1 },
      { time:'08:00', name:'Робота',          days:[1,2,3,4,5], enabled:1 },
      { time:'22:30', name:'Час спати',       days:[0,1,2,3,4,5,6], enabled:0 },
    ].forEach(a => {
      dbRun('INSERT INTO alarms (user_id,time,name,days,enabled,created_at) VALUES (?,?,?,?,?,?)',
        [uid, a.time, a.name, JSON.stringify(a.days), a.enabled, Date.now()]);
    });
    saveDb();
    console.log('Demo user seeded');
  }

  console.log('WakeUp server running on http://localhost:' + PORT);
}

function dbGet(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  if (stmt.step()) { const row = stmt.getAsObject(); stmt.free(); return row; }
  stmt.free();
  return null;
}

function dbAll(sql, params = []) {
  const rows = [], stmt = db.prepare(sql);
  stmt.bind(params);
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

function dbRun(sql, params = []) {
  db.run(sql, params);
  return dbGet('SELECT last_insert_rowid() as id', [])?.id;
}

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'Не авторизований' });
  try { req.user = jwt.verify(header.replace('Bearer ', ''), JWT_SECRET); next(); }
  catch { res.status(401).json({ error: 'Невалідний токен' }); }
}

app.post('/api/auth/register', (req, res) => {
  const { name, email, gender, dob, password } = req.body;
  if (!name || !email || !gender || !dob || !password) return res.status(400).json({ error: 'Заповніть усі поля' });
  if (password.length < 6) return res.status(400).json({ error: 'Пароль має бути не менше 6 символів' });
  if (dbGet('SELECT id FROM users WHERE email=?', [email])) return res.status(400).json({ error: 'Користувач з таким email вже існує' });
  const hash = bcrypt.hashSync(password, 10);
  const id = dbRun('INSERT INTO users (name,email,gender,dob,password,created_at) VALUES (?,?,?,?,?,?)',
    [name, email, gender, dob, hash, new Date().toLocaleDateString('uk-UA')]);
  saveDb();
  const user = dbGet('SELECT id,name,email,gender,dob,created_at FROM users WHERE id=?', [id]);
  res.json({ user: mapUser(user), token: jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' }) });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Введіть email та пароль' });
  const user = dbGet('SELECT * FROM users WHERE email=?', [email]);
  if (!user || !bcrypt.compareSync(password, user.password)) return res.status(400).json({ error: 'Невірний email або пароль' });
  res.json({ user: mapUser(user), token: jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' }) });
});

app.get('/api/auth/me', authMiddleware, (req, res) => {
  const user = dbGet('SELECT id,name,email,gender,dob,created_at FROM users WHERE id=?', [req.user.id]);
  if (!user) return res.status(404).json({ error: 'Не знайдено' });
  res.json({ user: mapUser(user) });
});

app.put('/api/auth/me', authMiddleware, (req, res) => {
  const { name, email, gender, dob } = req.body;
  if (!name || !email || !gender || !dob) return res.status(400).json({ error: 'Заповніть усі поля' });
  if (dbGet('SELECT id FROM users WHERE email=? AND id!=?', [email, req.user.id])) return res.status(400).json({ error: 'Цей email вже використовується' });
  db.run('UPDATE users SET name=?,email=?,gender=?,dob=? WHERE id=?', [name, email, gender, dob, req.user.id]);
  saveDb();
  res.json({ user: mapUser(dbGet('SELECT id,name,email,gender,dob,created_at FROM users WHERE id=?', [req.user.id])) });
});

app.delete('/api/auth/me', authMiddleware, (req, res) => {
  db.run('DELETE FROM alarms WHERE user_id=?', [req.user.id]);
  db.run('DELETE FROM users WHERE id=?', [req.user.id]);
  saveDb(); res.json({ ok: true });
});

app.get('/api/alarms', authMiddleware, (req, res) => {
  res.json({ alarms: dbAll('SELECT * FROM alarms WHERE user_id=? ORDER BY time ASC', [req.user.id]).map(mapAlarm) });
});

app.post('/api/alarms', authMiddleware, (req, res) => {
  const { time, name, days } = req.body;
  if (!time) return res.status(400).json({ error: 'Вкажіть час будильника' });
  const daysArr = Array.isArray(days) && days.length ? days : [0,1,2,3,4,5,6];
  const id = dbRun('INSERT INTO alarms (user_id,time,name,days,enabled,created_at) VALUES (?,?,?,?,1,?)',
    [req.user.id, time, name || 'Будильник', JSON.stringify(daysArr), Date.now()]);
  saveDb();
  res.json({ alarm: mapAlarm(dbGet('SELECT * FROM alarms WHERE id=?', [id])) });
});

app.patch('/api/alarms/:id/toggle', authMiddleware, (req, res) => {
  const alarm = dbGet('SELECT * FROM alarms WHERE id=? AND user_id=?', [req.params.id, req.user.id]);
  if (!alarm) return res.status(404).json({ error: 'Не знайдено' });
  db.run('UPDATE alarms SET enabled=? WHERE id=?', [alarm.enabled ? 0 : 1, alarm.id]);
  saveDb();
  res.json({ alarm: mapAlarm(dbGet('SELECT * FROM alarms WHERE id=?', [alarm.id])) });
});

app.delete('/api/alarms/:id', authMiddleware, (req, res) => {
  const alarm = dbGet('SELECT id FROM alarms WHERE id=? AND user_id=?', [req.params.id, req.user.id]);
  if (!alarm) return res.status(404).json({ error: 'Не знайдено' });
  db.run('DELETE FROM alarms WHERE id=?', [req.params.id]);
  saveDb(); res.json({ ok: true });
});

function mapUser(u) {
  return { id: u.id, name: u.name, email: u.email, gender: u.gender, dob: u.dob, createdAt: u.created_at };
}
function mapAlarm(a) {
  return { id: a.id, userId: a.user_id, time: a.time, name: a.name,
    days: JSON.parse(a.days), enabled: a.enabled === 1 || a.enabled === true, createdAt: a.created_at };
}

initDb().then(() => app.listen(PORT));
