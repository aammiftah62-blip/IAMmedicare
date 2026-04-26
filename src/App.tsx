import React, { useState } from "react";
import {
  ClipboardCheck,
  TrendingUp,
  BookOpen,
  ShieldCheck,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  MessageCircle,
  Award,
  Users,
  CheckCircle2,
  AlertCircle,
  Printer,
} from "lucide-react";

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // State untuk form Hitung Potensi Klaim
  const [formData, setFormData] = useState({
    nama: "",
    jenisAsuransi: "Rumah Sakit",
    kendala: "",
  });
  const [submitStatus, setSubmitStatus] = useState({
    loading: false,
    success: false,
    error: false,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ loading: true, success: false, error: false });

    // PENTING: Ganti URL di bawah ini dengan URL Web App Google Apps Script Anda nanti
    const scriptUrl =
      "https://script.google.com/macros/s/GANTI_DENGAN_URL_SCRIPT_ANDA/exec";

    try {
      const data = new FormData();
      data.append("nama", formData.nama);
      data.append("jenisAsuransi", formData.jenisAsuransi);
      data.append("kendala", formData.kendala);

      // Menggunakan mode no-cors untuk menghindari error CORS dari Google Script
      await fetch(scriptUrl, {
        method: "POST",
        body: data,
        mode: "no-cors",
      });

      setSubmitStatus({ loading: false, success: true, error: false });
      setFormData({
        nama: "",
        jenisAsuransi: "Asuransi Pribadi / Swasta",
        kendala: "",
      }); // Reset form

      // Sembunyikan pesan sukses setelah 5 detik
      setTimeout(() => {
        setSubmitStatus((prev) => ({ ...prev, success: false }));
      }, 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus({ loading: false, success: false, error: true });
    }
  };

  const downloadPDF = () => {
    setIsGeneratingPdf(true);
    const element = document.getElementById("pdf-content");

    // Opsi konfigurasi render PDF
    const opt = {
      margin: [10, 0, 10, 0], // Tambahan margin 10mm di atas dan bawah halaman
      filename: "Profil_Layanan_IAM_MedCare.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["css", "legacy"], avoid: ".pdf-avoid-break" }, // Mencegah pemotongan elemen
    };

    // Load html2pdf secara dinamis agar tidak membebani load awal website
    if (!window.html2pdf) {
      const script = document.createElement("script");
      script.src =
        "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
      script.onload = () => {
        window
          .html2pdf()
          .set(opt)
          .from(element)
          .save()
          .then(() => setIsGeneratingPdf(false));
      };
      document.head.appendChild(script);
    } else {
      window
        .html2pdf()
        .set(opt)
        .from(element)
        .save()
        .then(() => setIsGeneratingPdf(false));
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      {/* Tambahan style khusus untuk memastikan warna background tercetak di PDF */}
      <style>
        {`
          @media print {
            body {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
          }
          /* Class khusus untuk mencegah elemen terbelah antar halaman di PDF */
          .pdf-avoid-break {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            display: block;
          }
        `}
      </style>

      {/* Navigation Bar - Ditambahkan class print:hidden agar tidak ikut tercetak di PDF */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100 shadow-sm print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer">
              <div className="flex flex-col">
                <div className="flex items-baseline space-x-1">
                  <span className="text-4xl font-extrabold text-blue-900 tracking-tight">
                    IAM
                  </span>
                  <span className="text-3xl font-semibold text-green-600 tracking-tight">
                    MedCare
                  </span>
                </div>
                <div className="flex items-center space-x-2 mt-1">
                  <div className="h-0.5 w-8 bg-blue-900"></div>
                  <span className="text-[0.65rem] font-bold text-gray-600 tracking-widest uppercase">
                    Edukasi & Optimalisasi Klaim
                  </span>
                  <div className="h-0.5 w-8 bg-green-600"></div>
                </div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <a
                href="#beranda"
                className="text-gray-600 hover:text-blue-900 font-medium transition-colors"
              >
                Beranda
              </a>
              <a
                href="#layanan"
                className="text-gray-600 hover:text-blue-900 font-medium transition-colors"
              >
                Layanan
              </a>
              <a
                href="#tentang"
                className="text-gray-600 hover:text-blue-900 font-medium transition-colors"
              >
                Tentang Kami
              </a>
              <a
                href="#kontak"
                className="text-gray-600 hover:text-blue-900 font-medium transition-colors"
              >
                Kontak
              </a>

              {/* Tombol Print/PDF Desktop */}
              <button
                onClick={downloadPDF}
                disabled={isGeneratingPdf}
                className="flex items-center space-x-1 text-blue-900 hover:text-blue-700 font-medium transition-colors disabled:opacity-50"
                title="Unduh PDF"
              >
                <Printer
                  size={20}
                  className={isGeneratingPdf ? "animate-pulse" : ""}
                />
                <span>{isGeneratingPdf ? "Memproses..." : "Unduh PDF"}</span>
              </button>

              <button className="bg-blue-900 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-800 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                Konsultasi Gratis
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-blue-900 focus:outline-none"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full print:hidden">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a
                href="#beranda"
                className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-blue-900 hover:bg-gray-50 rounded-md"
              >
                Beranda
              </a>
              <a
                href="#layanan"
                className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-blue-900 hover:bg-gray-50 rounded-md"
              >
                Layanan
              </a>
              <a
                href="#tentang"
                className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-blue-900 hover:bg-gray-50 rounded-md"
              >
                Tentang Kami
              </a>

              {/* Tombol Print/PDF Mobile */}
              <button
                onClick={downloadPDF}
                disabled={isGeneratingPdf}
                className="w-full mt-2 flex items-center justify-center space-x-2 bg-blue-50 text-blue-900 px-6 py-3 rounded-md font-semibold hover:bg-blue-100 transition-colors disabled:opacity-50"
              >
                <Printer
                  size={20}
                  className={isGeneratingPdf ? "animate-pulse" : ""}
                />
                <span>{isGeneratingPdf ? "Memproses..." : "Unduh PDF"}</span>
              </button>

              <button className="w-full mt-4 bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700 transition-colors">
                Konsultasi Sekarang
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Konten Utama untuk dirender ke dalam PDF */}
      <div id="pdf-content" className="bg-white">
        {/* Hero Section */}
        <section
          id="beranda"
          className="pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-blue-50 via-white to-green-50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 pr-0 md:pr-8">
                <div className="inline-flex items-center space-x-2 bg-blue-100/50 text-blue-900 px-4 py-2 rounded-full text-sm font-semibold">
                  <ShieldCheck size={18} className="text-green-600" />
                  <span>Mitra Terpercaya Fasilitas Kesehatan Anda</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
                  Optimalisasi{" "}
                  <span className="text-blue-900">Layanan Kesehatan</span>{" "}
                  Berbasis AI.
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  <strong>IAM MedCare</strong> adalah platform edukasi dan
                  solusi digital yang berfokus pada optimalisasi layanan
                  kesehatan berbasis AI. Kami membantu tenaga medis dan
                  fasilitas kesehatan memahami diagnosa, coding, serta alur
                  administrasi secara lebih efektif dan efisien.
                </p>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <button className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center print:hidden">
                    Mulai Konsultasi
                    <ChevronRight size={20} className="ml-2" />
                  </button>
                  <button className="bg-white text-blue-900 border-2 border-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all flex items-center justify-center print:hidden">
                    Pelajari Lebih Lanjut
                  </button>
                </div>

                <div className="pt-6 flex items-center space-x-6 text-sm font-medium text-gray-500">
                  <div className="flex items-center">
                    <Award className="text-green-600 mr-2" size={20} /> Akurasi
                    Coding Tinggi
                  </div>
                  <div className="flex items-center">
                    <Users className="text-blue-900 mr-2" size={20} /> Ratusan
                    Faskes Terbantu
                  </div>
                </div>
              </div>

              {/* Hero Image/Illustration Component */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-green-200 rounded-3xl transform rotate-3 scale-105 opacity-50 blur-lg"></div>
                <div className="relative bg-white p-2 rounded-3xl shadow-2xl border border-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Konsultasi Medis"
                    className="rounded-2xl w-full h-[500px] object-cover"
                  />

                  {/* Floating Badge */}
                  <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center space-x-4">
                    <div className="bg-green-100 p-3 rounded-full">
                      <ClipboardCheck className="text-green-600" size={32} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">
                        Efisiensi Administrasi
                      </p>
                      <p className="text-2xl font-bold text-slate-800">
                        Meningkat 300%
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="layanan" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                Layanan Utama Kami
              </h2>
              <div className="w-24 h-1 bg-green-600 mx-auto mb-6 rounded-full"></div>
              <p className="text-lg text-gray-600">
                Pendekatan komprehensif kami memastikan fasilitas kesehatan Anda
                beroperasi dengan standar terbaik melalui bantuan edukasi dan
                teknologi AI.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Service 1 */}
              <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 group pdf-avoid-break">
                <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-900 group-hover:text-white transition-colors duration-300">
                  <BookOpen size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  Edukasi Diagnosa & Coding
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Kami membantu tenaga medis memahami standar diagnosa dan
                  sistem coding medis secara akurat untuk meminimalisir
                  kesalahan administrasi.
                </p>
                <a
                  href="#"
                  className="text-green-600 font-semibold inline-flex items-center hover:text-green-700"
                >
                  Detail Layanan <ChevronRight size={16} className="ml-1" />
                </a>
              </div>

              {/* Service 2 */}
              <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 group relative overflow-hidden pdf-avoid-break">
                <div className="absolute top-0 left-0 w-full h-1 bg-green-600"></div>
                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                  <TrendingUp size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  Optimalisasi Alur Administrasi
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Meningkatkan efisiensi proses operasional faskes Anda dari
                  pendaftaran hingga proses klaim dengan pendekatan sistematis.
                </p>
                <a
                  href="#"
                  className="text-blue-900 font-semibold inline-flex items-center hover:text-blue-800"
                >
                  Detail Layanan <ChevronRight size={16} className="ml-1" />
                </a>
              </div>

              {/* Service 3 */}
              <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 group pdf-avoid-break">
                <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-900 group-hover:text-white transition-colors duration-300">
                  <ClipboardCheck size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  Solusi Digital Berbasis AI
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Integrasi kecerdasan buatan untuk menganalisis data rekam
                  medis, mempercepat proses coding, dan mencegah penolakan klaim
                  BPJS/Asuransi.
                </p>
                <a
                  href="#"
                  className="text-green-600 font-semibold inline-flex items-center hover:text-green-700"
                >
                  Detail Layanan <ChevronRight size={16} className="ml-1" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Mengapa Memilih Kami (Tentang Kami) */}
        <section
          id="tentang"
          className="py-24 bg-blue-900 text-white relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="pdf-avoid-break">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Mengapa IAM MedCare?
                </h2>
                <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                  IAM MedCare adalah platform edukasi dan solusi digital yang
                  berfokus pada optimalisasi layanan kesehatan berbasis AI. Kami
                  membantu tenaga medis dan fasilitas kesehatan memahami
                  diagnosa, coding, serta alur administrasi secara lebih efektif
                  dan efisien.
                </p>

                <div className="space-y-6">
                  {[
                    {
                      title: "Teknologi AI Terkini",
                      desc: "Memanfaatkan kecerdasan buatan untuk akurasi diagnosa, coding, dan percepatan administrasi.",
                    },
                    {
                      title: "Edukasi Komprehensif",
                      desc: "Modul pelatihan terpadu bagi tenaga medis dan staf rekam medis.",
                    },
                    {
                      title: "Efisiensi Faskes",
                      desc: "Mencegah pending klaim asuransi dan BPJS melalui alur kerja yang terstandarisasi.",
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                          <ShieldCheck size={18} className="text-white" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <h4 className="text-xl font-bold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-blue-200">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white text-slate-800 p-8 md:p-10 rounded-3xl shadow-2xl pdf-avoid-break">
                <h3 className="text-2xl font-bold mb-6 text-center text-blue-900">
                  Konsultasi Kebutuhan Faskes
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      name="nama"
                      value={formData.nama}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                      placeholder="Masukkan nama Anda"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Jenis Instansi / Faskes
                    </label>
                    <select
                      name="jenisAsuransi"
                      value={formData.jenisAsuransi}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all bg-white"
                    >
                      <option value="Rumah Sakit">Rumah Sakit</option>
                      <option value="Klinik Pratama / Utama">
                        Klinik Pratama / Utama
                      </option>
                      <option value="Praktek Dokter Mandiri">
                        Praktek Dokter Mandiri
                      </option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Kendala yang Dialami
                    </label>
                    <textarea
                      name="kendala"
                      value={formData.kendala}
                      onChange={handleInputChange}
                      required
                      rows="3"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all resize-none"
                      placeholder="Ceritakan kendala administrasi/coding di faskes Anda..."
                    ></textarea>
                  </div>

                  {submitStatus.success && (
                    <div className="flex items-center space-x-2 text-green-600 bg-green-50 p-3 rounded-lg">
                      <CheckCircle2 size={20} />
                      <span className="text-sm font-medium">
                        Data berhasil dikirim! Tim kami akan menghubungi Anda.
                      </span>
                    </div>
                  )}

                  {submitStatus.error && (
                    <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-lg">
                      <AlertCircle size={20} />
                      <span className="text-sm font-medium">
                        Terjadi kesalahan. Silakan coba lagi nanti.
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitStatus.loading}
                    className={`w-full text-white py-4 rounded-lg font-bold text-lg transition-colors shadow-lg flex justify-center items-center ${
                      submitStatus.loading
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {submitStatus.loading
                      ? "Mengirim..."
                      : "Kirim Pesan Sekarang"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gray-50 print:hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-blue-900 rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-[-50%] left-[-10%] w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
              <div className="absolute bottom-[-50%] right-[-10%] w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                  Tingkatkan Efisiensi Faskes Anda Sekarang
                </h2>
                <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                  Hubungi tim ahli IAM MedCare hari ini untuk mendiskusikan
                  bagaimana edukasi dan solusi digital kami dapat mengoptimalkan
                  alur di fasilitas kesehatan Anda.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all shadow-lg flex items-center justify-center">
                    <Phone size={20} className="mr-2" /> Hubungi Kami
                  </button>
                  <button className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-lg flex items-center justify-center">
                    <MessageCircle size={20} className="mr-2 text-green-600" />{" "}
                    Chat via WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          id="kontak"
          className="bg-white pt-16 pb-8 border-t border-gray-100"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="md:col-span-1">
                {/* Footer Logo */}
                <div className="flex items-baseline space-x-1 mb-4">
                  <span className="text-3xl font-extrabold text-blue-900 tracking-tight">
                    IAM
                  </span>
                  <span className="text-2xl font-semibold text-green-600 tracking-tight">
                    MedCare
                  </span>
                </div>
                <p className="text-gray-500 mb-6 leading-relaxed">
                  Platform edukasi dan solusi digital berbasis AI untuk
                  optimalisasi layanan kesehatan, diagnosa, dan administrasi
                  fasilitas medis.
                </p>
                <div className="flex space-x-4 print:hidden">
                  {/* Social Placeholders */}
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-blue-900 hover:text-white cursor-pointer transition-colors">
                    FB
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-blue-900 hover:text-white cursor-pointer transition-colors">
                    IG
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-blue-900 hover:text-white cursor-pointer transition-colors">
                    IN
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold text-slate-800 mb-6">
                  Tautan Cepat
                </h4>
                <ul className="space-y-4 text-gray-600">
                  <li>
                    <a
                      href="#"
                      className="hover:text-green-600 transition-colors"
                    >
                      Tentang IAM MedCare
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-green-600 transition-colors"
                    >
                      Layanan Kami
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-green-600 transition-colors"
                    >
                      Testimoni Klien
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-green-600 transition-colors"
                    >
                      Artikel & Edukasi
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold text-slate-800 mb-6">
                  Layanan
                </h4>
                <ul className="space-y-4 text-gray-600">
                  <li>
                    <a
                      href="#"
                      className="hover:text-blue-900 transition-colors"
                    >
                      Edukasi Coding & Diagnosa
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-blue-900 transition-colors"
                    >
                      Audit & Evaluasi Klaim
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-blue-900 transition-colors"
                    >
                      Integrasi AI Faskes
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-blue-900 transition-colors"
                    >
                      Konsultasi Manajemen RS
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold text-slate-800 mb-6">
                  Hubungi Kami
                </h4>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-start">
                    <MapPin
                      size={20}
                      className="text-green-600 mr-3 mt-1 flex-shrink-0"
                    />
                    <span>
                      Gedung MedCare Lt. 3, Jl. Kesehatan Raya No. 88, Jakarta
                      Selatan 12345
                    </span>
                  </li>
                  <li className="flex items-center">
                    <Phone
                      size={20}
                      className="text-green-600 mr-3 flex-shrink-0"
                    />
                    <span>(021) 1234-5678</span>
                  </li>
                  <li className="flex items-center">
                    <Mail
                      size={20}
                      className="text-green-600 mr-3 flex-shrink-0"
                    />
                    <span>halo@iammedcare.com</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-100 text-center text-gray-500 text-sm">
              <p>
                &copy; {new Date().getFullYear()} IAM MedCare. Hak Cipta
                Dilindungi.
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating WhatsApp Button - Ditambahkan print:hidden */}
      <a
        href="#"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 hover:scale-110 transition-all z-50 flex items-center justify-center print:hidden"
        aria-label="Chat WhatsApp"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
};

export default App;
