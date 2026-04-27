const express = require('express');
const fetch = require('node-fetch');

const app = express();
app.use(express.json());

const WEBHOOK_URL = process.env.ACCESS_URL;

app.get('/', (req, res) => {
  res.send('OK'); // Renderのヘルスチェック対策
});

app.post('/notify', async (req, res) => {
  const { message } = req.body;

  try {
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: message || 'デフォルト通知'
      })
    });

    res.json({ status: 'sent' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'failed' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on ${port}`);
});