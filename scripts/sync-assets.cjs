const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public", "portfolio");
const files = [
  "app.js",
  "enhancements.css",
  "enhancements.js",
  "footer-reveal.css",
  "footer-reveal.js",
  "whatsapp-swipe.css",
  "whatsapp-swipe.js",
  "index.html",
  "portrait.png",
  "style.css",
];

fs.mkdirSync(publicDir, { recursive: true });
for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(publicDir, file));
}
