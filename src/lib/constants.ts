export const LOMBA_LIST = [
  {
    category: "Lomba Anak",
    icon: "👦",
    color: "from-amber-500 to-orange-500",
    items: [
      "Makan kerupuk",
      "Estafet bola dengan sendok",
      "Tiup gelas plastik",
    ],
  },
  {
    category: "Lomba Ibu",
    icon: "👩",
    color: "from-pink-500 to-rose-500",
    items: [
      "Estafet sarung",
      "Lempar ring",
      "Memindahkan kacang dengan sumpit",
    ],
  },
  {
    category: "Lomba Bapak",
    icon: "👨",
    color: "from-blue-500 to-indigo-500",
    items: [
      "Memasukkan paku ke botol",
      "Tiup balon sampai pecah",
      "Lempar bola ke ember",
    ],
  },
  {
    category: "Semua Warga",
    icon: "🎤",
    color: "from-red-600 to-red-500",
    items: ["Kuis Kemerdekaan", "Doorprize"],
  },
] as const;

export const TIMELINE = [
  {
    time: "08.00 – 08.40",
    title: "Lomba Anak",
    icon: "👦",
    description: "Makan kerupuk, Estafet bola, Tiup gelas plastik",
  },
  {
    time: "08.40 – 09.20",
    title: "Lomba Ibu",
    icon: "👩",
    description: "Estafet sarung, Lempar ring, Memindahkan kacang",
  },
  {
    time: "09.20 – 10.00",
    title: "Lomba Bapak",
    icon: "👨",
    description: "Memasukkan paku ke botol, Tiup balon, Lempar bola",
  },
  {
    time: "10.00 – 10.30",
    title: "Final / Lomba Tambahan",
    icon: "🏆",
    description: "Final atau lomba tambahan jika diperlukan",
  },
  {
    time: "10.30 – 11.00",
    title: "Kuis Kemerdekaan",
    icon: "🎤",
    description: "Kuis pengetahuan tentang kemerdekaan Indonesia",
  },
  {
    time: "11.00 – 11.45",
    title: "Doorprize & Pembagian Hadiah",
    icon: "🎁",
    description: "Undian doorprize dan pembagian hadiah lomba",
  },
] as const;

export const FAQ_LIST = [
  {
    question: "Bagaimana cara mendaftar?",
    answer:
      'Klik tombol "Daftar Sekarang" di halaman utama, isi data keluarga Anda, dan simpan QR code yang diberikan.',
  },
  {
    question: "Apakah semua anggota keluarga bisa ikut lomba?",
    answer:
      "Ya! Lomba dibagi berdasarkan kategori: Anak, Ibu, dan Bapak. Semua anggota keluarga bisa berpartisipasi sesuai kategori masing-masing.",
  },
  {
    question: "Apa yang harus dibawa saat hari H?",
    answer:
      "Cukup bawa QR code registrasi (bisa screenshot di HP) untuk check-in. Panitia akan membantu proses registrasi ulang.",
  },
  {
    question: "Apakah ada doorprize?",
    answer:
      "Tentu! Ada berbagai doorprize menarik yang akan diundi di akhir acara. Pastikan Anda sudah check-in untuk berkesempatan menang.",
  },
  {
    question: "Apakah acara ini gratis?",
    answer:
      "Ya, acara HUT RI ini gratis untuk seluruh warga Griya Airlangga.",
  },
] as const;
