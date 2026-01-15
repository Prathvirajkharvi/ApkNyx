/* ========= FRONTEND AUTH (FINAL & CLEAN) ========= */

/* ===== LOGIN (CALLED FROM login.js) ===== */
window.loginAuth = function () {
  const u =
    document.getElementById("user")?.value.trim() ||
    document.getElementById("username")?.value.trim();

  const p =
    document.getElementById("pass")?.value.trim() ||
    document.getElementById("password")?.value.trim();

  if (!u || !p) {
    alert("Fill all fields");
    return;
  }

  // ===== ADMIN CREDENTIALS =====
const ADMIN_USER = "prathvi";
const ADMIN_PASS = "king123";

if (u === ADMIN_USER && p === ADMIN_PASS) {
  localStorage.setItem("apknyx_user", u);
  localStorage.setItem("apknyx_role", "admin"); // 👑 POWER
  window.location.replace("/");
} else {
  alert("Wrong username or password");
}

};

/* ===== PAGE PROTECTION ===== */
function requireLogin() {
  const user = localStorage.getItem("apknyx_user");
  if (!user) {
    window.location.replace("/login");
  }
}

/* ===== LOGOUT ===== */
function logout() {
  localStorage.removeItem("apknyx_user");
  localStorage.removeItem("apknyx_role"); // 👈 important
  window.location.replace("/login");
}