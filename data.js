/**
 * data.js
 * Berisi data layanan salon menggunakan JavaScript Object.
 * Setiap kategori berisi array of object layanan.
 * Di sini terpenuhi syarat: penggunaan OBJECT dan array.
 */

// Object utama yang menyimpan seluruh data layanan salon
const salonData = {
  nama: "Dhodo Beauty",
  tagline: "Beauty & Elegance Center",
  alamat: "Jl. Melati Raya No. 17, Serang, Banten",
  telepon: "(0254) 200-1234",
  whatsapp: "0812-3456-7890",
  email: "info@dhodobeauty.id",
  jamBuka: "Setiap Hari, 09.00 - 21.00 WIB",
  // Daftar kategori perawatan
  kategori: ["Semua", "Perawatan Rambut", "Perawatan Wajah", "Perawatan Tubuh", "Makeup"],
  // Daftar layanan
  layanan: [
    // Perawatan Rambut
    { id: "L01", nama: "Potong Rambut", kategori: "Perawatan Rambut", durasi: 45, harga: 35000, deskripsi: "Potong rambut profesional oleh stylist berpengalaman.", icon: "scissors" },
    { id: "L02", nama: "Hair Coloring", kategori: "Perawatan Rambut", durasi: 120, harga: 250000, deskripsi: "Pewarnaan rambut dengan produk aman dan tahan lama.", icon: "palette" },
    { id: "L03", nama: "Hair Spa", kategori: "Perawatan Rambut", durasi: 60, harga: 75000, deskripsi: "Perawatan rambut rusak dengan vitamin dan pijatan kepala.", icon: "spa" },
    { id: "L04", nama: "Creambath", kategori: "Perawatan Rambut", durasi: 50, harga: 50000, deskripsi: "Creambath dengan pilihan aroma: aloe, ginseng, atau kemiri.", icon: "leaf" },
    { id: "L05", nama: "Rebonding / Smoothing", kategori: "Perawatan Rambut", durasi: 180, harga: 350000, deskripsi: "Meluruskan rambut dengan hasil halus dan bertahan lama.", icon: "wind" },

    // Perawatan Wajah
    { id: "L06", nama: "Facial Treatment", kategori: "Perawatan Wajah", durasi: 60, harga: 150000, deskripsi: "Perawatan wajah menyeluruh: cleansing, masker, dan pijat wajah.", icon: "face" },
    { id: "L07", nama: "Masker Wajah Organik", kategori: "Perawatan Wajah", durasi: 30, harga: 50000, deskripsi: "Masker alami untuk mencerahkan dan menyegarkan wajah.", icon: "mask" },
    { id: "L08", nama: "Microblading Alis", kategori: "Perawatan Wajah", durasi: 120, harga: 500000, deskripsi: "Membentuk alis natural semi-permanen oleh ahli.", icon: "pen" },
    { id: "L09", nama: "Thread & Lash", kategori: "Perawatan Wajah", durasi: 45, harga: 85000, deskripsi: "Penataan bulu mata dan threading alis.", icon: "eye" },

    // Perawatan Tubuh
    { id: "L10", nama: "Body Massage", kategori: "Perawatan Tubuh", durasi: 90, harga: 125000, deskripsi: "Pijat tubuh relaksasi untuk meredakan pegal dan lelah.", icon: "hand" },
    { id: "L11", nama: "Body Scrub Lulur", kategori: "Perawatan Tubuh", durasi: 75, harga: 100000, deskripsi: "Lulur tradisional untuk mengangkat sel kulit mati.", icon: "shower" },
    { id: "L12", nama: "Manicure", kategori: "Perawatan Tubuh", durasi: 45, harga: 45000, deskripsi: "Perawatan kuku tangan termasuk kutek.", icon: "nail" },
    { id: "L13", nama: "Pedicure", kategori: "Perawatan Tubuh", durasi: 50, harga: 55000, deskripsi: "Perawatan kuku kaki termasuk kutek.", icon: "foot" },

    // Makeup
    { id: "L14", nama: "Makeup Wedding", kategori: "Makeup", durasi: 180, harga: 1500000, deskripsi: "Paket lengkap makeup pengantin dengan hairdo.", icon: "crown" },
    { id: "L15", nama: "Makeup Party", kategori: "Makeup", durasi: 60, harga: 350000, deskripsi: "Makeup tahan lama untuk acara pesta.", icon: "sparkles" },
    { id: "L16", nama: "Makeup Engagement", kategori: "Makeup", durasi: 90, harga: 750000, deskripsi: "Makeup lembut dan natural untuk acara lamaran.", icon: "heart" }
  ],
  // Daftar therapist/stylist
  therapist: [
    { id: "T01", nama: "Rina Marlina", spesialisasi: "Hair Stylist" },
    { id: "T02", nama: "Dewi Saraswati", spesialisasi: "Facial Expert" },
    { id: "T03", nama: "Sinta Pratiwi", spesialisasi: "Makeup Artist" },
    { id: "T04", nama: "Anggita Putri", spesialisasi: "Massage Therapist" },
    { id: "T05", nama: "Bayu Saputra", spesialisasi: "Hair Stylist" }
  ],
  // Slot jam tersedia
  slotJam: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"]
};

/**
 * Helper function untuk memformat angka menjadi format Rupiah.
 * @param {number} angka
 * @returns {string} contoh: Rp 150.000
 */
function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

/**
 * Helper function untuk memformat durasi menit menjadi jam + menit.
 * @param {number} menit
 * @returns {string} contoh: 1 jam 30 menit
 */
function formatDurasi(menit) {
  const jam = Math.floor(menit / 60);
  const sisa = menit % 60;
  let hasil = "";
  if (jam > 0) {
    hasil += jam + " jam";
  }
  if (sisa > 0) {
    if (hasil !== "") {
      hasil += " ";
    }
    hasil += sisa + " menit";
  }
  return hasil;
}
