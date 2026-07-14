const express    = require("express");
const mysql      = require("mysql2/promise");
const cors       = require("cors");
const bodyParser = require("body-parser");
const multer     = require("multer");
const path       = require("path");
const fs         = require("fs");

const app  = express();
const PORT = 5000;

// ── Ensure uploads folder exists ────────────────────────────────────────────
const UPLOADS_DIR = path.join(__dirname, "uploads");
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(bodyParser.json({ limit: "10mb" }));

// Serve uploaded images statically
app.use("/uploads", express.static(UPLOADS_DIR, {
  setHeaders: (res, filePath) => {
    if (path.extname(filePath).toLowerCase() === ".svg") {
      res.setHeader("Content-Type", "image/svg+xml");
    }
  },
}));

// ── Multer setup (svg only) ─────────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, UPLOADS_DIR),
  filename:    (_, file, cb) => {
    const ext  = path.extname(file.originalname).toLowerCase();
    const name = Date.now() + "-" + Math.round(Math.random() * 1e6) + ext;
    cb(null, name);
  },
});
const fileFilter = (_, file, cb) => {
  const allowed = [".svg"];
  const ext     = path.extname(file.originalname).toLowerCase();
  const isSvgMime = file.mimetype === "image/svg+xml";
  if (allowed.includes(ext) && isSvgMime) cb(null, true);
  else cb(new Error("Only SVG files are allowed"), false);
};
const upload = multer({ storage, fileFilter, limits: { fileSize: 20 * 1024 * 1024 } });

// ── MySQL pool ───────────────────────────────────────────────────────────────
const pool = mysql.createPool({
  host:             "localhost",
  user:             "root",
  password:         "admin123",        // WAMP default — change if needed
  database:         "greetingcards_cms",
  waitForConnections: true,
  connectionLimit:  10,
});

// ── DB init ──────────────────────────────────────────────────────────────────
async function initDB() {
  const conn = await pool.getConnection();
  try {
    await conn.query(`CREATE DATABASE IF NOT EXISTS greetingcards_cms`);
    await conn.query(`USE greetingcards_cms`);

    // CMS content table
    await conn.query(`
      CREATE TABLE IF NOT EXISTS page_content (
        id         INT AUTO_INCREMENT PRIMARY KEY,
        page_key   VARCHAR(50) UNIQUE NOT NULL,
        content    LONGTEXT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Gallery photos table
    await conn.query(`
      CREATE TABLE IF NOT EXISTS gallery_photos (
        id         INT AUTO_INCREMENT PRIMARY KEY,
        title      VARCHAR(255) NOT NULL,
        filename   VARCHAR(255) NOT NULL,
        source     ENUM('local','uploaded') DEFAULT 'local',
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Gallery is now SVG-only. Any legacy local JPG/PNG seed rows from a
    // previous run are removed so the live gallery only ever shows SVGs.
    await conn.query("DELETE FROM gallery_photos WHERE source = 'local'");

    // Seed page content defaults
    const defaults = {
      page1:   { heading:"Ready to", headingHighlight:"celebrate?", subtext:"Life's a party, and it all starts with the perfect invite or card." },
      page2:   { heading:"Explore what's", headingHighlight:"trending", leftBtnText:"Graduation Party", rightBtnText:"Pool Party" },
      page3:   { heading:"Magic Invite", headingSpan:"Describe your event and style, and AI does the rest.", btnText:"Start Magic Invite" },
      page4:   { heading:"Make a wish and", headingSpan:"celebrate with style", btn1:"Birthday Invites", btn2:"Birthday Cards" },
      page5:   { heading:"Say", headingSpan:'"I do"', headingEnd:"to happily ever after", btn1:"Wedding Invites", btn2:"Engagement Party", btn3:"Save the Date" },
      page6:   { heading:"Welcome tiny", headingSpan:"treasures", btn1:"Baby Shower", btn2:"Gender Reveal", btn3:"Baptism" },
      page7:   { heading:"See how others celebrate with us", reviews:[
        { name:"Sarah Johnson", rating:"★★★★★", text:"Amazing design and super easy to customize. Perfect for our graduation event!" },
        { name:"Michael Brown", rating:"★★★★★", text:"The invitation templates look modern and professional. Loved the experience!" },
        { name:"Emma Wilson",   rating:"★★★★★", text:"Responsive, beautiful, and easy to use. My party invitations looked amazing." },
        { name:"David Miller",  rating:"★★★★★", text:"Fantastic UI design with smooth animations and clean layouts." },
      ]},
      page8:   { heading:"More reasons", headingSpan:"to celebrate", buttons:["Birthday Party","Graduation","Pool Party","Wedding Event","Baby Shower","Music Festival"] },
      page9:   { heading:"Turn any invitation into an online", headingSpan:"RSVP", btnText:"Browse Collections", features:["Add maps, gift registries, and extras to your RSVP","Set RSVP rules like deadlines, guest limits, and more","Share it seamlessly with a link or QR code","Guests RSVP in one click","Communicate easily with your guests","Track responses in real time and get email notifications"] },
      page10:  { heading:"Endless ways to spread the joy", subtext:"Design it once, share it everywhere!", options:[{ title:"Download", desc:"Get a digital copy of your invitation by downloading it to your device." },{ title:"Print", desc:"Order prints with FREE shipping or download a high-quality PDF and print at home." },{ title:"Share", desc:"Spread the word on social media, by text message, or email to friends and family." },{ title:"Manage", desc:"Create an online event page to collect RSVPs and manage all the little details!" }] },
      page11:  { heading:"Find inspiration for your next celebration", card1Tag:"🎓 Graduation", card1Time:"12 min read", card1Title:"How to plan the perfect graduation celebration", card1Text:"Learn step-by-step ideas to create a memorable graduation event with friends and family.", card2Tag:"🎉 Parties", card2Time:"10 min read", card2Title:"Top graduation party themes for 2026", card2Text:"Explore trending themes, decorations, and invitation styles for a modern graduation party.", btnText:"Get Inspired" },
      page12:  { heading:"Frequently Asked", headingSpan:"Questions", faqs:[{ q:"What can I create?", a:"Invitations, greeting cards, event cards, RSVP pages, and custom designs." },{ q:"Is it free?", a:"Basic features are free. Premium gives access to exclusive templates." }] },
      footer:  { topHeading:"Make every occasion count", topSubtext:"Stay ahead with exclusive tips and inspiration for your next celebration", rating:"4.8", reviewCount:"2K+ reviews" },
      premium: { heading:"🌟 Greeting Card Island Premium", subtitle:"Unlock exclusive features and create beautiful greeting cards without limits.", price:"$9.99 / Month", priceNote:"Cancel anytime.", btnText:"Upgrade Now 🚀", features:[{ icon:"🎨", title:"Premium Templates", desc:"Access hundreds of exclusive card designs." },{ icon:"📥", title:"HD Downloads", desc:"Download cards in high-quality resolution." },{ icon:"🚫", title:"No Watermark", desc:"Create professional cards without branding." },{ icon:"☁️", title:"Cloud Storage", desc:"Save and manage unlimited greeting cards." }] },
    };
    for (const [page_key, content] of Object.entries(defaults)) {
      await conn.query("INSERT IGNORE INTO page_content (page_key, content) VALUES (?,?)", [page_key, JSON.stringify(content)]);
    }

    console.log("✅ Database ready: greetingcards_cms");
  } finally {
    conn.release();
  }
}

// ── CMS content routes ────────────────────────────────────────────────────────
app.get("/api/content", async (req, res) => {
  try {
    const { page } = req.query;
    if (page) {
      const [rows] = await pool.query("SELECT content FROM page_content WHERE page_key=?", [page]);
      if (!rows.length) return res.json({ success: false, message: "Not found" });
      return res.json({ success: true, data: JSON.parse(rows[0].content) });
    }
    const [rows] = await pool.query("SELECT page_key, content FROM page_content");
    const result = {};
    rows.forEach(r => { result[r.page_key] = JSON.parse(r.content); });
    res.json({ success: true, data: result });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

app.post("/api/content", async (req, res) => {
  try {
    const { page_key, content } = req.body;
    if (!page_key || !content) return res.status(400).json({ success: false, message: "page_key and content required" });
    await pool.query("INSERT INTO page_content (page_key, content) VALUES (?,?) ON DUPLICATE KEY UPDATE content=VALUES(content)", [page_key, JSON.stringify(content)]);
    res.json({ success: true, message: "Saved" });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// ── Generic content-image upload (used by page editors, footer, etc.) ───────
// Same SVG-only multer instance as gallery uploads, but just stores the file
// and returns its filename — the page editor decides which content key it
// belongs to (e.g. page1.heroImage) when it calls POST /api/content.
app.post("/api/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded" });
    res.json({ success: true, filename: req.file.filename, url: `/uploads/${req.file.filename}` });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// ── Gallery routes ────────────────────────────────────────────────────────────

// GET all photos
app.get("/api/gallery", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM gallery_photos ORDER BY sort_order, id");
    res.json({ success: true, photos: rows });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// POST upload new photo (admin only)
app.post("/api/gallery/upload", upload.single("photo"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded" });
    const title = req.body.title || "Untitled Card";
    const [result] = await pool.query(
      "INSERT INTO gallery_photos (title, filename, source, sort_order) VALUES (?,?,?,?)",
      [title, req.file.filename, "uploaded", 999]
    );
    res.json({ success: true, photo: { id: result.insertId, title, filename: req.file.filename, source: "uploaded" } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// PATCH update photo title (admin)
app.patch("/api/gallery/:id", async (req, res) => {
  try {
    const { title } = req.body;
    await pool.query("UPDATE gallery_photos SET title=? WHERE id=?", [title, req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// DELETE photo (admin only — only uploaded ones)
app.delete("/api/gallery/:id", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM gallery_photos WHERE id=?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: "Not found" });
    const photo = rows[0];
    if (photo.source === "uploaded") {
      // Remove file from disk
      const filePath = path.join(UPLOADS_DIR, photo.filename);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await pool.query("DELETE FROM gallery_photos WHERE id=?", [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// Health check
app.get("/api/health", (_, res) => res.json({ status: "ok" }));

// ── Multer / upload error handler ───────────────────────────────────────────
// Must come after the routes that use `upload`. Catches fileFilter rejections
// (e.g. non-SVG uploads) and file-size-limit errors, returning clean JSON
// instead of letting Express fall through to its default HTML error page.
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError || err) {
    const message = err.code === "LIMIT_FILE_SIZE"
      ? "File is too large (max 20MB)"
      : err.message || "Upload failed";
    return res.status(400).json({ success: false, message });
  }
  next();
});

// ── Start ─────────────────────────────────────────────────────────────────────
initDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 API running → http://localhost:${PORT}`));
}).catch(err => { console.error("❌ DB init failed:", err.message); process.exit(1); });
