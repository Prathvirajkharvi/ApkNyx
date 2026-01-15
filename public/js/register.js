/* ========= REGISTER LOGIC (FRONTEND DEMO) ========= */

let generatedOTP = null;
let otpVerified = false;

function generateOTP(){
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function register(){

  const u = document.getElementById("reg-user").value.trim();
  const e = document.getElementById("reg-email").value.trim();
  const p = document.getElementById("reg-pass").value.trim();
  const o = document.getElementById("reg-otp").value.trim();

  /* ===== BASIC VALIDATION ===== */
  if(!u || !e || !p){
    alert("Fill all fields");
    return;
  }

  if(!e.includes("@") || !e.includes(".")){
    alert("Enter valid email");
    return;
  }

  if(p.length < 6){
    alert("Password must be at least 6 characters");
    return;
  }

  /* ===== OTP FLOW ===== */
  if(!generatedOTP){
    generatedOTP = generateOTP();
    alert("OTP sent to email (demo): " + generatedOTP);
    return;
  }

  if(o !== generatedOTP){
    alert("Invalid OTP");
    return;
  }

  otpVerified = true;

  /* ===== SAVE USER ===== */
  let users = JSON.parse(localStorage.getItem("apknyx_users")) || [];

  if(users.find(x => x.username === u)){
    alert("Username already exists");
    return;
  }

  users.push({
    username: u,
    email: e,
    password: p,
    createdAt: Date.now()
  });

  localStorage.setItem("apknyx_users", JSON.stringify(users));

  alert("Register successful 🎉");
  window.location.replace("/login");
}