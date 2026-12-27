const express = require("express");
const cors = require("cors");
const { execFile } = require("child_process");

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));

app.get("/health", (_req, res) => {
  execFile("ffmpeg", ["-version"], (err) => {
    if (err) return res.status(500).json({ ok: false, ffmpeg: false });
    res.json({ ok: true, ffmpeg: true });
  });
});

app.post("/export", (req, res) => {
  res.status(501).json({
    error: "FFmpeg pipeline not wired to Draftbit payload yet",
    receivedKeys: Object.keys(req.body || {})
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on ${port}`));
