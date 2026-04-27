const express = require('express');
const fetch = require('node-fetch');

const app = express();
app.use(express.json());

const WEBHOOK_URL = process.env.ACCESS_URL;

app.get('/', (req, res) => {
  res.send('OK');
});

app.post('/notify', async (req, res) => {
  try {
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: "発注管理通知",
        blocks: [
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: "<@U0ARHBXKV4Z>\n*未承認：10件*"
            }
          },
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: "<https://www.yahoo.co.jp|発注管理で確認する>"
            }
          }
        ]
      })
    });

    res.json({ status: 'sent' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'failed' });
  }
}); // ← ★これを追加（重要）

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on ${port}`);
});