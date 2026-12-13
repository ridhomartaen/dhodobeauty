/**
 * booking.js
 * Logic halaman pemesanan.
 * Fitur:
 *  - Render daftar layanan (checkbox cards)
 *  - Render slot jam (looping)
 *  - Render daftar therapist (looping)
 *  - Set tanggal minimum = hari ini
 *  - Update ringkasan real-time (DOM + EventListener)
 *  - Validasi form lengkap (function, selection, looping)
 *  - Simpan ke LocalStorage
 *  - Modal sukses dengan nomor booking
 */

$(function () {
  // =====================================================
  // STATE
  // =====================================================
  let state = {
    layananTerpilih: [], // array of object
    tanggal: "",
    jam: "",
    therapist: ""
  };

  // =====================================================
  // 1. RENDER PILIH LAYANAN (looping salonData.layanan)
  // =====================================================
  function renderServicePicker() {
    let html = "";
    for (let i = 0; i < salonData.layanan.length; i++) {
      const l = salonData.layanan[i];
      const iconClass = iconMap[l.icon] || "fa-spa";
      html += `
        <label class="service-option" data-id="${l.id}">
          <input type="checkbox" name="layanan" value="${l.id}" />
          <div class="info">
            <div class="nm"><i class="fas ${iconClass}"></i> ${l.nama}</div>
            <div class="pr">${formatRupiah(l.harga)} &middot; ${formatDurasi(l.durasi)}</div>
          </div>
        </label>
      `;
    }
    $("#servicePicker").html(html);
  }

  // =====================================================
  // 2. RENDER THERAPIST (looping salonData.therapist)
  // =====================================================
  function renderTherapist() {
    let html = '<option value="">- Pilih -</option>';
    for (let i = 0; i < salonData.therapist.length; i++) {
      const t = salonData.therapist[i];
      html += `<option value="${t.id}">${t.nama} (${t.spesialisasi})</option>`;
    }
    $("#therapist").html(html);
  }

  // =====================================================
  // 3. RENDER SLOT JAM (looping salonData.slotJam)
  // =====================================================
  function renderTimeSlots() {
    let html = "";
    for (let i = 0; i < salonData.slotJam.length; i++) {
      html += `<div class="time-slot" data-jam="${salonData.slotJam[i]}">${salonData.slotJam[i]}</div>`;
    }
    $("#timeSlots").html(html);
  }

  // =====================================================
  // 4. SET TANGGAL MINIMUM = HARI INI
  // =====================================================
  function setMinDate() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    $("#bookingDate").attr("min", `${yyyy}-${mm}-${dd}`);
  }

  // =====================================================
  // 5. UPDATE RINGKASAN (real-time)
  // =====================================================
  function updateSummary() {
    // Layanan
    if (state.layananTerpilih.length === 0) {
      $("#summaryList").html('<div class="empty">Belum ada layanan dipilih.</div>');
    } else {
      let html = "";
      let totalHarga = 0;
      let totalDurasi = 0;
      for (let i = 0; i < state.layananTerpilih.length; i++) {
        const l = state.layananTerpilih[i];
        totalHarga += l.harga;
        totalDurasi += l.durasi;
        html += `
          <div class="summary-item">
            <span class="nm">${l.nama}</span>
            <span class="pr">${formatRupiah(l.harga)}</span>
          </div>
        `;
      }
      $("#summaryList").html(html);
      $("#sumTotal").text(formatRupiah(totalHarga));
      $("#sumDuration").text(formatDurasi(totalDurasi));
      $("#sumCount").text(state.layananTerpilih.length);
    }

    // Tanggal & jam
    $("#sumDate").text(state.tanggal || "-");
    $("#sumTime").text(state.jam || "-");

    // Therapist
    let therapistNama = "-";
    if (state.therapist) {
      for (let i = 0; i < salonData.therapist.length; i++) {
        if (salonData.therapist[i].id === state.therapist) {
          therapistNama = salonData.therapist[i].nama;
          break;
        }
      }
    }
    $("#sumTherapist").text(therapistNama);

    // Reset total bila kosong
    if (state.layananTerpilih.length === 0) {
      $("#sumTotal").text("Rp 0");
      $("#sumDuration").text("-");
      $("#sumCount").text("0");
    }
  }

  // =====================================================
  // 6. EVENT: PILIH LAYANAN (jQuery .on)
  // =====================================================
  $("#servicePicker").on("change", "input[type=checkbox]", function () {
    const id = $(this).val();
    const $label = $(this).closest(".service-option");

    if (this.checked) {
      $label.addClass("selected");
      // Cari object layanan
      for (let i = 0; i < salonData.layanan.length; i++) {
        if (salonData.layanan[i].id === id) {
          state.layananTerpilih.push(salonData.layanan[i]);
          break;
        }
      }
    } else {
      $label.removeClass("selected");
      // Hapus dari state
      state.layananTerpilih = state.layananTerpilih.filter(function (l) {
        return l.id !== id;
      });
    }
    updateSummary();
    // Sembunyikan error bila ada
    $("#err-services").removeClass("show");
  });

  // =====================================================
  // 7. EVENT: TANGGAL (jQuery)
  // =====================================================
  $("#bookingDate").on("change", function () {
    state.tanggal = $(this).val();
    updateSummary();
    $("#err-date").removeClass("show");
  });

  // =====================================================
  // 8. EVENT: THERAPIST (jQuery)
  // =====================================================
  $("#therapist").on("change", function () {
    state.therapist = $(this).val();
    updateSummary();
  });

  // =====================================================
  // 9. EVENT: SLOT JAM (jQuery .on)
  // =====================================================
  $("#timeSlots").on("click", ".time-slot", function () {
    $(".time-slot").removeClass("active");
    $(this).addClass("active");
    state.jam = $(this).data("jam");
    updateSummary();
    $("#err-time").removeClass("show");
  });

  // =====================================================
  // 10. VALIDASI FORM
  // =====================================================
  function validateForm() {
    let valid = true;

    // Reset semua error
    $(".form-error").removeClass("show");
    $(".form-control").removeClass("is-invalid");

    // a) Layanan
    if (state.layananTerpilih.length === 0) {
      $("#err-services").addClass("show");
      valid = false;
    }

    // b) Tanggal
    const tanggal = $("#bookingDate").val();
    if (!tanggal) {
      $("#err-date").addClass("show");
      $("#bookingDate").addClass("is-invalid");
      valid = false;
    } else {
      // Cek tidak boleh tanggal lampau
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tgl = new Date(tanggal);
      if (tgl < today) {
        $("#err-date").addClass("show");
        $("#bookingDate").addClass("is-invalid");
        valid = false;
      }
    }

    // c) Jam
    if (!state.jam) {
      $("#err-time").addClass("show");
      valid = false;
    }

    // d) Nama (minimal 3 karakter)
    const nama = $("#nama").val().trim();
    if (nama.length < 3) {
      $("#err-nama").addClass("show");
      $("#nama").addClass("is-invalid");
      valid = false;
    }

    // e) Telepon (8-15 digit angka)
    const telepon = $("#telepon").val().trim();
    if (!/^[0-9]{8,15}$/.test(telepon)) {
      $("#err-telepon").addClass("show");
      $("#telepon").addClass("is-invalid");
      valid = false;
    }

    // f) Email (regex)
    const email = $("#email").val().trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      $("#err-email").addClass("show");
      $("#email").addClass("is-invalid");
      valid = false;
    }

    // g) Jenis Kelamin
    const jk = $("#jenisKelamin").val();
    if (!jk) {
      $("#err-jk").addClass("show");
      $("#jenisKelamin").addClass("is-invalid");
      valid = false;
    }

    // h) Umur (opsional, tapi bila diisi 10-100)
    const umur = $("#umur").val();
    if (umur !== "") {
      const u = parseInt(umur, 10);
      if (isNaN(u) || u < 10 || u > 100) {
        $("#err-umur").addClass("show");
        $("#umur").addClass("is-invalid");
        valid = false;
      }
    }

    // i) Alamat (minimal 5 karakter)
    const alamat = $("#alamat").val().trim();
    if (alamat.length < 5) {
      $("#err-alamat").addClass("show");
      $("#alamat").addClass("is-invalid");
      valid = false;
    }

    return valid;
  }

  // =====================================================
  // 11. SIMPAN BOOKING KE LOCALSTORAGE
  // =====================================================
  function saveBooking() {
    // Buat kode booking unik: MW-YYYYMMDD-RANDOM
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const rand = Math.floor(Math.random() * 9000) + 1000;
    const kodeBooking = "MW-" + yyyy + mm + dd + "-" + rand;

    // Hitung total
    let totalHarga = 0;
    let totalDurasi = 0;
    const layananIds = [];
    for (let i = 0; i < state.layananTerpilih.length; i++) {
      totalHarga += state.layananTerpilih[i].harga;
      totalDurasi += state.layananTerpilih[i].durasi;
      layananIds.push({
        id: state.layananTerpilih[i].id,
        nama: state.layananTerpilih[i].nama,
        harga: state.layananTerpilih[i].harga,
        durasi: state.layananTerpilih[i].durasi
      });
    }

    // Cari nama therapist
    let therapistNama = "-";
    if (state.therapist) {
      for (let i = 0; i < salonData.therapist.length; i++) {
        if (salonData.therapist[i].id === state.therapist) {
          therapistNama = salonData.therapist[i].nama;
          break;
        }
      }
    }

    // Object booking baru
    const booking = {
      kode: kodeBooking,
      tanggal: state.tanggal,
      jam: state.jam,
      therapist: therapistNama,
      layanan: layananIds,
      totalHarga: totalHarga,
      totalDurasi: totalDurasi,
      jumlahLayanan: layananIds.length,
      // Data pelanggan
      pelanggan: {
        nama: $("#nama").val().trim(),
        telepon: $("#telepon").val().trim(),
        email: $("#email").val().trim(),
        jenisKelamin: $("#jenisKelamin").val(),
        umur: $("#umur").val() || "-",
        alamat: $("#alamat").val().trim(),
        catatan: $("#catatan").val().trim() || "-"
      },
      status: "Pending",
      createdAt: now.toISOString()
    };

    // Ambil data yang sudah ada
    let bookings = [];
    try {
      const stored = localStorage.getItem("dhodo_beauty_bookings");
      if (stored) {
        bookings = JSON.parse(stored);
      }
    } catch (e) {
      bookings = [];
    }

    // Tambahkan booking baru di awal
    bookings.unshift(booking);

    // Simpan kembali
    localStorage.setItem("dhodo_beauty_bookings", JSON.stringify(bookings));

    return kodeBooking;
  }

  // =====================================================
  // 12. EVENT: SUBMIT FORM
  // =====================================================
  $("#bookingForm").on("submit", function (e) {
    e.preventDefault();

    if (!validateForm()) {
      showToast("Periksa kembali isian form Anda.", "error");
      // Scroll ke error pertama
      const $firstErr = $(".form-error.show").first();
      if ($firstErr.length) {
        $("html, body").animate({
          scrollTop: $firstErr.offset().top - 100
        }, 400);
      }
      return;
    }

    // Nonaktifkan tombol, ubah teks
    const $btn = $("#submitBtn");
    $btn.prop("disabled", true).html('<i class="fas fa-spinner fa-spin"></i> Memproses...');

    // Simulasi delay 800ms untuk UX
    setTimeout(function () {
      const kode = saveBooking();
      $btn.prop("disabled", false).html('<i class="fas fa-check-circle"></i> Konfirmasi Pemesanan');

      // Tampilkan modal sukses
      $("#bookingCode").text(kode);
      $("#successModal").addClass("show");
      showToast("Pemesanan berhasil disimpan!", "success");

      // Reset form
      resetForm();
    }, 800);
  });

  // =====================================================
  // 13. RESET FORM
  // =====================================================
  function resetForm() {
    $("#bookingForm")[0].reset();
    state = {
      layananTerpilih: [],
      tanggal: "",
      jam: "",
      therapist: ""
    };
    $(".service-option").removeClass("selected");
    $(".time-slot").removeClass("active");
    $(".form-control").removeClass("is-invalid");
    $(".form-error").removeClass("show");
    updateSummary();
  }

  // =====================================================
  // 14. MODAL CLOSE
  // =====================================================
  $("#modalClose").on("click", function () {
    $("#successModal").removeClass("show");
  });

  // Klik di luar modal juga menutup
  $("#successModal").on("click", function (e) {
    if (e.target === this) {
      $(this).removeClass("show");
    }
  });

  // =====================================================
  // 15. INIT
  // =====================================================
  renderServicePicker();
  renderTherapist();
  renderTimeSlots();
  setMinDate();
  updateSummary();
});
