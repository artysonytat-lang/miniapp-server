// server.js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ВРЕМЕННО: храним оплативших в памяти
// Потом можно будет заменить на БД
const paidUsers = new Set();

// Проверка доступа
app.get('/check', (req, res) => {
  const userId = req.query.user_id;
  if (!userId) {
    return res.json({ paid: false });
  }
  const paid = paidUsers.has(userId);
  res.json({ paid });
});

// Отметить пользователя как оплатившего
// Это будет вызывать бот после оплаты
app.post('/set-paid', (req, res) => {
  const userId = req.body.user_id;
  if (!userId) {
    return res.status(400).json({ error: 'user_id required' });
  }
  paidUsers.add(userId);
  res.json({ ok: true });
});

// Запуск сервера
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server running on port', PORT);
});
