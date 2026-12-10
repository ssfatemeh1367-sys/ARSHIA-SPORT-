import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.FOOTBALL_API_KEY || "";
const API_ROOT = "https://v3.football.api-sports.io";

app.use(express.static(path.join(__dirname, "public")));
app.get("/api/status", (_req, res) => res.json({ ok: true, liveData: Boolean(API_KEY), provider: API_KEY ? "API-FOOTBALL" : "demo" }));

async function provider(pathname) {
  if (!API_KEY) return null;
  const response = await fetch(API_ROOT + pathname, { headers: { "x-apisports-key": API_KEY } });
  if (!response.ok) throw new Error("Football data provider returned HTTP " + response.status);
  return response.json();
}
app.get("/api/fixtures", async (req, res) => {
  try {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(req.query.date || "")) return res.status(400).json({ error: "تاریخ نامعتبر است" });
    const data = await provider("/fixtures?date=" + encodeURIComponent(req.query.date));
    if (data) return res.json({ source: "live", fixtures: data.response || [] });
    res.json({ source: "demo", fixtures: [] });
  } catch (e) { res.status(502).json({ error: e.message }); }
});
app.get("/api/fixture/:id", async (req, res) => {
  try {
    const data = await provider("/fixtures?id=" + encodeURIComponent(req.params.id));
    if (!data) return res.status(503).json({ error: "برای جزئیات زنده، کلید API روی سرور تنظیم نشده است." });
    res.json(data.response?.[0] || null);
  } catch (e) { res.status(502).json({ error: e.message }); }
});
app.get("/api/predictions/:id", async (req, res) => {
  try {
    const data = await provider("/predictions?fixture=" + encodeURIComponent(req.params.id));
    if (!data) return res.status(503).json({ error: "پیش‌بینی زنده در حالت نمایشی در دسترس نیست." });
    res.json(data.response?.[0] || null);
  } catch (e) { res.status(502).json({ error: e.message }); }
});
app.use((req, res, next) => { if (req.method === "GET" && !req.path.startsWith("/api/")) return res.sendFile(path.join(__dirname, "public", "index.html")); next(); });
app.listen(PORT, () => console.log("ARSHIA SPORT listening on " + PORT));
