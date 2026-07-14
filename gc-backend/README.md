# Greeting Cards CMS — Full Stack

## Architecture
```
React (port 3000) ←→ Node.js API (port 5000) ←→ MySQL (WAMP)
```

## Step 1 — WAMP
Start WAMP. MySQL on localhost:3306, root / empty password.
If you have a password, edit `server.js` line ~15: `password: "yourpassword"`

## Step 2 — Backend
```bash
cd greetingcards-backend
npm install
node server.js
```
Expected output:
```
✅ Database ready: greetingcards_cms
🚀 API running → http://localhost:5000
```

## Step 3 — Frontend
```bash
cd greetingcards
npm install
npm start
```

## URLs
| URL | Description |
|-----|-------------|
| http://localhost:3000 | Main website |
| http://localhost:3000/Gallery | Photo gallery (edit/download) |
| http://localhost:3000/editor/:id | Photo editor |
| http://localhost:3000/admin | Admin panel |
| http://localhost:3000/PremiumPage | Premium page |

## Photo Editor (Frontend — /Gallery then click Edit)
- Brightness, Contrast, Saturation, Blur, Sepia, Grayscale, Hue, Invert sliders
- 10 one-click filter presets (Vivid, B&W, Sepia, Cool, Warm, Dramatic, Dreamy…)
- Rotation slider + 90° rotate buttons
- Horizontal & Vertical flip
- Text overlay (font, size, color)
- Crop tool (drag on canvas)
- Download Original (unedited file)
- Download Edited (canvas with all effects applied)
- Frontend users can ONLY edit & download — no uploading

## Gallery Manager (Admin — /admin → Gallery Manager)
- Upload new photos (JPG/JPEG/PNG only, max 20MB)
- Edit photo titles
- Delete photos (uploaded files deleted from disk; local files just removed from gallery)
- Open any photo in the editor

## Database
- DB: greetingcards_cms
- Tables: page_content, gallery_photos
- Uploaded files saved in: greetingcards-backend/uploads/
