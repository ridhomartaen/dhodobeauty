/**
 * main.js
 * Berisi logic umum: navbar toggle, render layanan populer di beranda,
 * dan helper toast notification. Menggunakan DOM, EventListener, dan jQuery.
 */

// =====================================================
// 1. NAVBAR TOGGLE (mobile) - DOM + EventListener
// =====================================================
document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("open");
    });

    // Tutup menu saat klik di luar
    document.addEventListener("click", function (e) {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove("open");
      }
    });
  }

  // Set tahun di footer (jika ada)
  const yearEls = document.querySelectorAll(".current-year");
  yearEls.forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Render layanan populer di beranda
  renderPopularServices();
});

// =====================================================
// 2. RENDER LAYANAN POPULER DI BERANDA
//    Looping melalui object salonData.layanan
// =====================================================
function renderPopularServices() {
  const container = document.getElementById("popularServices");
  if (!container) return;

  // Ambil 4 layanan populer (selection berdasarkan kriteria)
  const populer = salonData.layanan.filter(function (l) {
    return l.harga >= 100000; // ambil yang premium sebagai "populer"
  }).slice(0, 4);

  // Looping untuk membuat kartu
  let html = "";
  for (let i = 0; i < populer.length; i++) {
    const layanan = populer[i];
    html += `
      <article class="service-card">
        <div class="service-card-head">
          <div class="service-icon"><i class="fas fa-${layanan.icon}"></i></div>
          <div class="info">
            <h3>${layanan.nama}</h3>
            <span class="kategori">${layanan.kategori}</span>
          </div>
        </div>
        <div class="service-card-body">
          <p>${layanan.deskripsi}</p>
          <div class="service-meta">
            <span class="meta-item"><i class="far fa-clock"></i> ${formatDurasi(layanan.durasi)}</span>
          </div>
          <div class="service-price">${formatRupiah(layanan.harga)}</div>
          <a href="booking.html" class="btn btn-ghost btn-sm btn-block">Pesan</a>
        </div>
      </article>
    `;
  }
  container.innerHTML = html;
}

// =====================================================
// 3. TOAST NOTIFICATION (jQuery)
// =====================================================
function showToast(message, type) {
  type = type || "info";
  // Gunakan jQuery untuk manipulasi DOM
  const $toast = $("#toast");
  $toast.removeClass("success error info").addClass(type);
  $toast.text(message);
  $toast.addClass("show");
  // Sembunyikan setelah 3 detik
  setTimeout(function () {
    $toast.removeClass("show");
  }, 3000);
}

// =====================================================
// 4. HELPER: SIMBOL UNTUK ICON LAYANAN
//    (mapping nama icon Font Awesome)
// =====================================================
const iconMap = {
  scissors: "fa-scissors",
  palette: "fa-palette",
  spa: "fa-spa",
  leaf: "fa-leaf",
  wind: "fa-wind",
  face: "fa-face-smile",
  mask: "fa-mask",
  pen: "fa-pen-nib",
  eye: "fa-eye",
  hand: "fa-hand-holding-heart",
  shower: "fa-shower",
  nail: "fa-hand-sparkles",
  foot: "fa-shoe-prints",
  crown: "fa-crown",
  sparkles: "fa-wand-magic-sparkles",
  heart: "fa-heart"
};
