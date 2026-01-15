const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

/* ================= STATIC FILES ================= */
app.use(express.static(path.join(__dirname, "public")));
app.use("/files", express.static(path.join(__dirname, "public/files")));

/* ================= ROUTES ================= */

// 🔐 LOGIN PAGE
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public/login.html"));
});

// 📝 REGISTER PAGE
app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "public/register.html"));
});

// 👤 PROFILE PAGE ✅🔥 (THIS WAS MISSING)
app.get("/profile", (req, res) => {
  res.sendFile(path.join(__dirname, "public/profile.html"));
});

// 🏠 HOME PAGE
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

// 📦 APP PAGES
app.get("/subway", (req, res) => {
  res.sendFile(path.join(__dirname, "public/app-subway.html"));
});

app.get("/freefire", (req, res) => {
  res.sendFile(path.join(__dirname, "public/app-freefire.html"));
});

app.get("/instagram", (req, res) => {
  res.sendFile(path.join(__dirname, "public/app-instagram.html"));
});

/* ================= FALLBACK ================= */
// ❌ Unknown URL → login
app.use((req, res) => {
  res.redirect("/login");
});

/* ================= START SERVER ================= */
app.listen(PORT, () => {
  console.log("ApkNyx running on http://localhost:" + PORT);
});