/**
 * services.js
 * Logic halaman daftar layanan.
 * Fitur:
 *  - Render filter kategori (looping)
 *  - Render kartu layanan (looping + object)
 *  - Filter berdasarkan kategori (jQuery)
 *  - Pencarian real-time (jQuery + DOM EventListener)
 *  - Hitung jumlah hasil
 */

$(function () {
  // =====================================================
  // 1. RENDER FILTER KATEGORI
  // =====================================================
  function renderFilter() {
    let html = "";
    // Looping melalui array kategori
    for (let i = 0; i < salonData.kategori.length; i++) {
      const k = salonData.kategori[i];
      const active = (i === 0) ? "active" : "";
      html += `<button type="button" class="filter-btn ${active}" data-kategori="${k}">${k}</button>`;
    }
    $("#filterBar").html(html);
  }

  // =====================================================
  // 2. RENDER DAFTAR LAYANAN
  //    parameter: kategori & keyword
  // =====================================================
  function renderServices(kategori, keyword) {
    kategori = kategori || "Semua";
    keyword = (keyword || "").toLowerCase().trim();

    // Filter menggunakan selection + array filter
    let hasil = salonData.layanan.filter(function (l) {
      const cocokKategori = (kategori === "Semua" || l.kategori === kategori);
      const cocokKeyword = (keyword === "" ||
        l.nama.toLowerCase().indexOf(keyword) !== -1 ||
        l.deskripsi.toLowerCase().indexOf(keyword) !== -1 ||
        l.kategori.toLowerCase().indexOf(keyword) !== -1);
      return cocokKategori && cocokKeyword;
    });

    // Update count
    $("#resultCount").text(hasil.length);

    // Empty state
    if (hasil.length === 0) {
      $("#servicesGrid").html("");
      $("#emptyResult").show();
      return;
    }
    $("#emptyResult").hide();

    // Looping untuk membuat kartu
    let html = "";
    for (let i = 0; i < hasil.length; i++) {
      const l = hasil[i];
      const iconClass = iconMap[l.icon] || "fa-spa";
      html += `
        <article class="service-card">
          <div class="service-card-head">
            <div class="service-icon"><i class="fas ${iconClass}"></i></div>
            <div class="info">
              <h3>${l.nama}</h3>
              <span class="kategori">${l.kategori}</span>
            </div>
          </div>
          <div class="service-card-body">
            <p>${l.deskripsi}</p>
            <div class="service-meta">
              <span class="meta-item"><i class="far fa-clock"></i> ${formatDurasi(l.durasi)}</span>
              <span class="meta-item"><i class="fas fa-tag"></i> ${l.id}</span>
            </div>
            <div class="service-price">${formatRupiah(l.harga)}</div>
            <a href="booking.html" class="btn btn-primary btn-sm btn-block">
              <i class="fas fa-cart-plus"></i> Pesan Layanan
            </a>
          </div>
        </article>
      `;
    }
    // Animasi fade in dengan jQuery
    $("#servicesGrid").hide().html(html).fadeIn(300);
  }

  // =====================================================
  // 3. INIT
  // =====================================================
  renderFilter();
  renderServices("Semua", "");

  // =====================================================
  // 4. EVENT: klik filter kategori (jQuery .on)
  // =====================================================
  $("#filterBar").on("click", ".filter-btn", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    const kategori = $(this).data("kategori");
    const keyword = $("#searchInput").val();
    renderServices(kategori, keyword);
  });

  // =====================================================
  // 5. EVENT: pencarian real-time (jQuery .on 'input')
  //    dengan debounce sederhana
  // =====================================================
  let searchTimer;
  $("#searchInput").on("input", function () {
    clearTimeout(searchTimer);
    const keyword = $(this).val();
    const kategori = $(".filter-btn.active").data("kategori") || "Semua";
    // Debounce 250ms
    searchTimer = setTimeout(function () {
      renderServices(kategori, keyword);
    }, 250);
  });

  // =====================================================
  // 6. EVENT: klik kategori showcase (jQuery)
  //    -> scroll ke daftar layanan & aktifkan filter
  // =====================================================
  $(".category-tile").on("click", function () {
    const kategori = $(this).data("kategori");
    // Aktifkan filter yang sesuai
    $(".filter-btn").removeClass("active");
    $('.filter-btn[data-kategori="' + kategori + '"]').addClass("active");
    // Render ulang
    const keyword = $("#searchInput").val();
    renderServices(kategori, keyword);
    // Smooth scroll ke daftar layanan
    $("html, body").animate({
      scrollTop: $("#filterBar").offset().top - 90
    }, 600);
  });
});
