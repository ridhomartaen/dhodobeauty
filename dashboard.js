/**
 * dashboard.js
 * Logic halaman riwayat pemesanan.
 * Fitur:
 *  - Baca data dari LocalStorage
 *  - Tampilkan statistik (looping + agregasi)
 *  - Tampilkan tabel pemesanan
 *  - Filter berdasarkan status (jQuery)
 *  - Hapus satu pemesanan (konfirmasi modal)
 *  - Hapus semua pemesanan (konfirmasi modal)
 *  - Lihat detail pemesanan (modal)
 *  - Ubah status pemesanan
 */

$(function () {
  // =====================================================
  // 1. HELPER: BACA DATA DARI LOCALSTORAGE
  // =====================================================
  function getBookings() {
    try {
      const stored = localStorage.getItem("dhodo_beauty_bookings");
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      return [];
    }
    return [];
  }

  // =====================================================
  // 2. HELPER: SIMPAN DATA KE LOCALSTORAGE
  // =====================================================
  function saveBookings(bookings) {
    localStorage.setItem("dhodo_beauty_bookings", JSON.stringify(bookings));
  }

  // =====================================================
  // 3. RENDER STATISTIK
  // =====================================================
  function renderStats(bookings) {
    let totalPendapatan = 0;
    let pending = 0;
    let confirmed = 0;
    let done = 0;

    // Looping untuk agregasi
    for (let i = 0; i < bookings.length; i++) {
      const b = bookings[i];
      if (b.status === "Pending") {
        pending++;
        totalPendapatan += b.totalHarga;
      } else if (b.status === "Confirmed") {
        confirmed++;
        totalPendapatan += b.totalHarga;
      } else if (b.status === "Done") {
        done++;
        totalPendapatan += b.totalHarga;
      }
    }

    const html = `
      <div class="stat-card">
        <div class="lbl">Total Pemesanan</div>
        <div class="val">${bookings.length}</div>
        <div class="sub">Sepanjang waktu</div>
      </div>
      <div class="stat-card">
        <div class="lbl">Pendapatan</div>
        <div class="val" style="font-size: 1.3rem;">${formatRupiah(totalPendapatan)}</div>
        <div class="sub">Dari pesanan aktif</div>
      </div>
      <div class="stat-card">
        <div class="lbl">Menunggu</div>
        <div class="val">${pending}</div>
        <div class="sub">Status Pending</div>
      </div>
      <div class="stat-card">
        <div class="lbl">Selesai</div>
        <div class="val">${done + confirmed}</div>
        <div class="sub">Confirmed + Done</div>
      </div>
    `;
    $("#dashStats").html(html);
    $("#totalBookings").text(bookings.length);
  }

  // =====================================================
  // 4. RENDER TABEL
  // =====================================================
  function renderTable(filterStatus) {
    const bookings = getBookings();
    renderStats(bookings);

    // Filter status
    let filtered = bookings;
    if (filterStatus && filterStatus !== "all") {
      filtered = bookings.filter(function (b) {
        return b.status === filterStatus;
      });
    }

    // Empty state
    if (filtered.length === 0) {
      $("#tableWrap").hide();
      $("#emptyState").show();
      return;
    }
    $("#tableWrap").show();
    $("#emptyState").hide();

    // Looping untuk membuat baris tabel
    let html = "";
    for (let i = 0; i < filtered.length; i++) {
      const b = filtered[i];
      // Gabungkan nama layanan (max 2, sisanya "+N")
      let layananTxt = "";
      const ls = b.layanan || [];
      for (let j = 0; j < ls.length; j++) {
        if (j < 2) {
          layananTxt += (j > 0 ? ", " : "") + ls[j].nama;
        } else {
          layananTxt += " +" + (ls.length - 2);
          break;
        }
      }
      if (!layananTxt) layananTxt = "-";

      // Badge kelas
      let badgeCls = "badge-pending";
      if (b.status === "Confirmed") badgeCls = "badge-confirmed";
      else if (b.status === "Done") badgeCls = "badge-done";
      else if (b.status === "Canceled") badgeCls = "badge-canceled";

      html += `
        <tr>
          <td><strong style="color: var(--rose-dark); font-size: 0.82rem;">${b.kode}</strong></td>
          <td>
            <div>${formatTanggal(b.tanggal)}</div>
            <small style="color: var(--gray);">${b.jam} WIB</small>
          </td>
          <td>
            <div>${b.pelanggan.nama}</div>
            <small style="color: var(--gray);">${b.pelanggan.telepon}</small>
          </td>
          <td>${layananTxt}</td>
          <td><strong style="color: var(--rose-dark);">${formatRupiah(b.totalHarga)}</strong></td>
          <td><span class="badge ${badgeCls}">${b.status}</span></td>
          <td>
            <div style="display: flex; gap: 4px; flex-wrap: wrap;">
              <button class="btn btn-ghost btn-sm btn-detail" data-kode="${b.kode}" title="Detail">
                <i class="fas fa-eye"></i>
              </button>
              <button class="btn btn-outline btn-sm btn-status" data-kode="${b.kode}" title="Ubah Status">
                <i class="fas fa-sync"></i>
              </button>
              <button class="btn btn-danger btn-sm btn-delete" data-kode="${b.kode}" title="Hapus">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }
    $("#bookingTbody").html(html);
  }

  // =====================================================
  // 5. HELPER: FORMAT TANGGAL
  // =====================================================
  function formatTanggal(tgl) {
    if (!tgl) return "-";
    const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    const d = new Date(tgl);
    if (isNaN(d.getTime())) return tgl;
    return d.getDate() + " " + bulan[d.getMonth()] + " " + d.getFullYear();
  }

  // =====================================================
  // 6. EVENT: FILTER STATUS
  // =====================================================
  $("#filterStatus").on("change", function () {
    renderTable($(this).val());
  });

  // =====================================================
  // 7. EVENT: DETAIL
  // =====================================================
  $("#bookingTbody").on("click", ".btn-detail", function () {
    const kode = $(this).data("kode");
    const bookings = getBookings();
    let booking = null;
    // Cari booking by kode
    for (let i = 0; i < bookings.length; i++) {
      if (bookings[i].kode === kode) {
        booking = bookings[i];
        break;
      }
    }
    if (!booking) return;

    // Build detail content
    let layananHtml = "";
    for (let i = 0; i < booking.layanan.length; i++) {
      const l = booking.layanan[i];
      layananHtml += `
        <div style="display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px dashed var(--gray-light);">
          <span>${l.nama} <small style="color: var(--gray);">(${formatDurasi(l.durasi)})</small></span>
          <strong>${formatRupiah(l.harga)}</strong>
        </div>
      `;
    }

    const html = `
      <div style="background: var(--soft-pink-2); padding: 14px; border-radius: 8px; margin-bottom: 14px;">
        <div style="font-size: 0.78rem; color: var(--gray); text-transform: uppercase;">Kode Booking</div>
        <div style="font-size: 1.2rem; font-weight: 700; color: var(--rose-dark); letter-spacing: 1px;">${booking.kode}</div>
        <div style="margin-top: 6px;"><span class="badge ${badgeClass(booking.status)}">${booking.status}</span></div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px;">
        <div><strong>Tanggal:</strong><br/>${formatTanggal(booking.tanggal)} &middot; ${booking.jam} WIB</div>
        <div><strong>Therapist:</strong><br/>${booking.therapist}</div>
      </div>

      <h4 style="font-family: 'Poppins', sans-serif; font-size: 0.9rem; color: var(--gray); text-transform: uppercase; margin-bottom: 6px;">Data Pelanggan</h4>
      <div style="margin-bottom: 14px;">
        <div><i class="fas fa-user"></i> ${booking.pelanggan.nama} (${booking.pelanggan.jenisKelamin}, ${booking.pelanggan.umur} th)</div>
        <div><i class="fas fa-phone"></i> ${booking.pelanggan.telepon}</div>
        <div><i class="fas fa-envelope"></i> ${booking.pelanggan.email}</div>
        <div><i class="fas fa-map-marker-alt"></i> ${booking.pelanggan.alamat}</div>
        ${booking.pelanggan.catatan && booking.pelanggan.catatan !== "-" ? `<div><i class="fas fa-sticky-note"></i> ${booking.pelanggan.catatan}</div>` : ""}
      </div>

      <h4 style="font-family: 'Poppins', sans-serif; font-size: 0.9rem; color: var(--gray); text-transform: uppercase; margin-bottom: 6px;">Layanan (${booking.jumlahLayanan})</h4>
      ${layananHtml}

      <div style="display: flex; justify-content: space-between; padding-top: 12px; margin-top: 8px; border-top: 2px solid var(--rose-gold);">
        <strong>Total Pembayaran</strong>
        <strong style="font-size: 1.2rem; color: var(--rose-dark);">${formatRupiah(booking.totalHarga)}</strong>
      </div>
      <div style="font-size: 0.78rem; color: var(--gray); margin-top: 8px;">
        <i class="fas fa-info-circle"></i> Dibuat pada: ${new Date(booking.createdAt).toLocaleString("id-ID")}
      </div>
    `;
    $("#detailContent").html(html);
    $("#detailModal").addClass("show");
  });

  function badgeClass(status) {
    if (status === "Confirmed") return "badge-confirmed";
    if (status === "Done") return "badge-done";
    if (status === "Canceled") return "badge-canceled";
    return "badge-pending";
  }

  // =====================================================
  // 8. EVENT: UBAH STATUS (siklus Pending -> Confirmed -> Done -> Canceled -> Pending)
  // =====================================================
  $("#bookingTbody").on("click", ".btn-status", function () {
    const kode = $(this).data("kode");
    const bookings = getBookings();
    const urutan = ["Pending", "Confirmed", "Done", "Canceled"];
    for (let i = 0; i < bookings.length; i++) {
      if (bookings[i].kode === kode) {
        const idx = urutan.indexOf(bookings[i].status);
        const next = (idx + 1) % urutan.length;
        bookings[i].status = urutan[next];
        saveBookings(bookings);
        showToast("Status diubah menjadi: " + bookings[i].status, "info");
        renderTable($("#filterStatus").val());
        return;
      }
    }
  });

  // =====================================================
  // 9. EVENT: HAPUS SATU
  // =====================================================
  let kodeHapus = "";
  $("#bookingTbody").on("click", ".btn-delete", function () {
    kodeHapus = $(this).data("kode");
    $("#confirmTitle").text("Hapus Pemesanan?");
    $("#confirmText").html(`Apakah Anda yakin ingin menghapus pemesanan <strong style="color: var(--rose-dark);">${kodeHapus}</strong>? Tindakan tidak dapat dibatalkan.`);
    $("#confirmModal").addClass("show");
  });

  // =====================================================
  // 10. EVENT: HAPUS SEMUA
  // =====================================================
  $("#clearAllBtn").on("click", function () {
    const bookings = getBookings();
    if (bookings.length === 0) {
      showToast("Tidak ada data untuk dihapus.", "info");
      return;
    }
    kodeHapus = "__ALL__";
    $("#confirmTitle").text("Hapus Semua Pemesanan?");
    $("#confirmText").html(`Anda akan menghapus <strong style="color: var(--danger);">${bookings.length} pemesanan</strong>. Tindakan ini tidak dapat dibatalkan. Lanjutkan?`);
    $("#confirmModal").addClass("show");
  });

  // =====================================================
  // 11. KONFIRMASI MODAL
  // =====================================================
  $("#confirmOk").on("click", function () {
    if (kodeHapus === "__ALL__") {
      localStorage.removeItem("dhodo_beauty_bookings");
      showToast("Semua pemesanan telah dihapus.", "success");
    } else if (kodeHapus) {
      let bookings = getBookings();
      bookings = bookings.filter(function (b) {
        return b.kode !== kodeHapus;
      });
      saveBookings(bookings);
      showToast("Pemesanan " + kodeHapus + " dihapus.", "success");
    }
    $("#confirmModal").removeClass("show");
    kodeHapus = "";
    renderTable($("#filterStatus").val());
  });

  $("#confirmCancel").on("click", function () {
    $("#confirmModal").removeClass("show");
    kodeHapus = "";
  });

  // Klik overlay untuk tutup
  $("#confirmModal").on("click", function (e) {
    if (e.target === this) {
      $(this).removeClass("show");
      kodeHapus = "";
    }
  });

  // =====================================================
  // 12. DETAIL MODAL CLOSE
  // =====================================================
  $("#detailClose").on("click", function () {
    $("#detailModal").removeClass("show");
  });
  $("#detailModal").on("click", function (e) {
    if (e.target === this) {
      $(this).removeClass("show");
    }
  });

  // =====================================================
  // 13. INIT
  // =====================================================
  renderTable("all");
});
