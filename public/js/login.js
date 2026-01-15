// ===== ELEMENTS (SAFE) =====
const userInput = document.getElementById("user");
const passInput = document.getElementById("pass");
const eyeIcon   = document.getElementById("eye");
const showVideo = document.getElementById("showVideo");
const lock      = document.getElementById("lock");

// safety check (silent)
if (!passInput || !eyeIcon) {
  console.warn("Login elements missing");
}

/* ===== PASSWORD TOGGLE (UI ONLY) ===== */
window.togglePass = function () {

  if (!passInput || !eyeIcon) return;

  if (passInput.type === "password") {
    // SHOW PASSWORD
    passInput.type = "text";
    eyeIcon.src = "/images/eye-open.png";
    eyeIcon.classList.add("active");

    if (lock && showVideo) {
      lock.style.display = "block";
      showVideo.classList.add("active");
      showVideo.currentTime = 0;

      // play safely
      showVideo.play().catch(() => {});
      setTimeout(hideShowVideo, 3000);
    }

  } else {
    // HIDE PASSWORD
    passInput.type = "password";
    eyeIcon.src = "/images/eye-close.png";
    eyeIcon.classList.remove("active");
  }
};

/* ===== HIDE VIDEO ===== */
function hideShowVideo() {
  if (showVideo) {
    showVideo.classList.remove("active");
    showVideo.pause();
  }
  if (lock) {
    lock.style.display = "none";
  }
}

/* ===== LOGIN (DELEGATE TO auth.js ONLY) ===== */
window.login = function () {
  if (typeof window.loginAuth === "function") {
    window.loginAuth(); // ✅ single source of truth
  } else {
    alert("Auth system error (loginAuth missing)");
  }
};