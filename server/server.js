require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sg = require("@sendgrid/mail");

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") || true }));

sg.setApiKey(process.env.SENDGRID_API_KEY);


async function sendWelcomeEmail(to) {
  const msg = {
    to,
    from: process.env.FROM_EMAIL,     
    subject: "Welcome to DEV@Deakin Newsletter",
    html: `
      <div style="font-family:Arial,Helvetica,sans-serif">
        <h2>Welcome!</h2>
        <p>Thanks for subscribing to the DEV@Deakin Daily Insider.</p>
        <p>You'll get articles, tutorials, and campus news.</p>
        <hr />
        <p style="font-size:12px;color:#6b7280">
          If this wasn't you, just ignore this email.
        </p>
      </div>
    `,
  };
  await sg.send(msg);
}

// POST /api/newsletter/subscribe
app.post("/api/newsletter/subscribe", async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return res.status(400).json({ error: "Valid email required" });

    await sendWelcomeEmail(email);
    res.json({ ok: true });
  } catch (err) {
    console.error("Send error:", err?.response?.body || err);
    res.status(500).json({ error: "Failed to send welcome email" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 API listening on ${PORT}`));
