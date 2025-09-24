// =============================
// TOGGLE MENU (RESPONSIVE NAVBAR)
// =============================
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

// Klik hamburger → buka/tutup menu
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Klik link → tutup menu otomatis di HP/Tablet
navItems.forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      navMenu.classList.remove("active");
    }
  });
});

// Resize ke desktop → pastikan menu kembali normal
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navMenu.classList.remove("active");
  }
});

// =============================
// HIGHLIGHT MENU AKTIF
// =============================
navItems.forEach(link => {
  link.addEventListener("click", () => {
    navItems.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// =============================
// FUNGSI BERPINDAH VIEW
// =============================
function showView(viewId) {
  // Sembunyikan semua view-content
  document.querySelectorAll(".view-content").forEach(v => v.style.display = "none");
  // Tampilkan view yang dipilih
  const view = document.getElementById(viewId);
  if (view) view.style.display = "block";
}

// Kembali ke tampilan dashboard
function backToDashboard() {
  showView("dashboard-main");
}

// =============================
// ON LOAD PAGE
// =============================
document.addEventListener("DOMContentLoaded", () => {
  // Default: hanya tampilkan dashboard-main
  document.querySelectorAll(".view-content").forEach(v => (v.style.display = "none"));
  const dashboard = document.getElementById("dashboard-main");
  if (dashboard) dashboard.style.display = "block";
});

// =============================
// 📌 Placeholder integrasi Google Sheets
// =============================
/*
function sendDataToGoogleSheets(data) {
  fetch("URL_WEB_APP_SCRIPT", {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" }
  })
    .then(res => res.json())
    .then(result => {
      console.log("Data berhasil dikirim:", result);
    })
    .catch(err => console.error("Error:", err));
}
*/
