/* ========= TAP GLOW (SAFE) ========= */
document.addEventListener("pointerdown", e => {
  const tap = document.createElement("span");
  tap.className = "tap";

  tap.style.left = (e.clientX - 9) + "px";
  tap.style.top  = (e.clientY - 9) + "px";

  document.body.appendChild(tap);

  setTimeout(() => tap.remove(), 600);
});

/* ========= SCROLL GLOW ========= */
const sg = document.createElement("div");
sg.className = "scrollGlow";
document.body.appendChild(sg);

let sgTimer = null;

window.addEventListener("scroll", () => {
  sg.style.opacity = "1";

  clearTimeout(sgTimer);
  sgTimer = setTimeout(() => {
    sg.style.opacity = ".2";
  }, 200);
});