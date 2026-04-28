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
              text: "<@U0ARHBXKV4Z>\n*発注ID：XX-20260428-01*\n*発注担当者：山田太郎*\n*発注先：XX社*\n*金額：10,000円*"
            }
          },
          {
            type: "actions",
            elements: [
              {
                type: "button",
                text: {
                  type: "plain_text",
                  text: "承認"
                },
                style: "primary",
                action_id: "approve_button",
                value: "approve_XX-20260428-01"
              },
              {
                type: "button",
                text: {
                  type: "plain_text",
                  text: "差し戻し"
                },
                style: "danger",
                action_id: "reject_button",
                value: "reject_XX-20260428-01"
              }
            ]
          }
        ]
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