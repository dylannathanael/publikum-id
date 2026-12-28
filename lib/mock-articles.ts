import { Article, Profile } from "./types";

export const MOCK_PROFILES: Profile[] = [
  {
    id: "prof-redaksi-01",
    full_name: "Redaksi PUBLIKUM",
    email: "redaksi@publikum.id",
    avatar_url: "",
    role: "pemred",
    bio: "Tim Editorial & Verifikasi Berita PUBLIKUM (publikum.id). Menyajikan laporan faktual, kontekstual, dan bebas clickbait.",
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "prof-editor-01",
    full_name: "Meja Editor PUBLIKUM",
    email: "editor@publikum.id",
    avatar_url: "",
    role: "editor",
    bio: "Desk penyuntingan, verifikasi data, dan kendali mutu publikasi PUBLIKUM.",
    created_at: "2026-01-02T00:00:00Z",
  },
  {
    id: "prof-wartawan-01",
    full_name: "Tim Liputan PUBLIKUM",
    email: "liputan@publikum.id",
    avatar_url: "",
    role: "wartawan",
    bio: "Tim peliputan lapangan dan kurasi isu strategis PUBLIKUM.",
    created_at: "2026-01-03T00:00:00Z",
  },
];

const [redaksi] = MOCK_PROFILES;

export const KAPITAL_METRICS: {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  trend: "up" | "down" | "neutral";
}[] = [
  { label: "IHSG", value: "7.842,15", change: "+0,68%", positive: true, trend: "up" },
  { label: "USD / IDR", value: "Rp15.890", change: "-0,24%", positive: false, trend: "down" },
  { label: "BI-Rate", value: "5,50%", change: "Tetap", positive: true, trend: "neutral" },
  { label: "PDB Q3-2026", value: "5,45%", change: "YoY", positive: true, trend: "neutral" },
];

export const MOCK_ARTICLES: Article[] = [
  // 1. NASIONAL (Featured Lead + Breaking) — Human Travelers Photo
  {
    id: "art-001",
    slug: "127-juta-warga-bergerak-libur-nataru-2026-2027-posko-pusat-pasokan-energi",
    title:
      "127,78 Juta Warga Bergerak di Libur Nataru 2026/2027: Posko Pusat Siaga dan Pasokan BBM–Elpiji Diperketat",
    deck: "Kementerian Perhubungan dan lintas kementerian mengaktifkan posko terpadu angkutan Natal dan Tahun Baru di tengah lonjakan perjalanan kereta, kapal laut, dan jalur darat.",
    rubric: "NASIONAL",
    status: "published",
    is_breaking: true,
    is_featured: true,
    cover_image_url:
      "/images/nataru-jakarta.jpg",
    cover_image_caption:
      "Arus penumpang dan warga yang memadati simpul transportasi publik menjelang puncak libur Natal 2026 dan Tahun Baru 2027.",
    cover_image_credit: "Ilustrasi Redaksi PUBLIKUM",
    summary_points: [
      "Pemerintah memproyeksikan 127,78 juta pergerakan masyarakat selama periode libur Natal 2026 dan Tahun Baru 2027.",
      "Presiden memimpin rapat khusus guna memastikan pasokan BBM, elpiji 3 kg, dan pangan pokok aman di seluruh jalur mudik.",
      "KAI dan KCIC menambah kapasitas angkutan, termasuk 659.898 kursi kereta cepat Whoosh untuk mengurai kepadatan tol.",
    ],
    timeline_events: [],
    sources: [
      {
        label: "Kementerian Perhubungan RI — Posko Terpadu Angkutan Nataru",
        url: "https://dephub.go.id",
      },
      {
        label: "BMKG — Peringatan Dini Cuaca Periode Akhir Tahun",
        url: "https://www.bmkg.go.id",
      },
    ],
    content_markdown: `Gelombang mobilitas akhir tahun resmi dimulai. Kementerian Perhubungan memproyeksikan pergerakan masyarakat pada periode libur Natal 2026 dan Tahun Baru 2027 mencapai **127,78 juta orang**—menjadikannya salah satu puncak perjalanan domestik terbesar dalam lima tahun terakhir.

Mengantisipasi kepadatan di simpul transportasi utama, pemerintah telah mengaktifkan Posko Pusat Angkutan Nataru yang terhubung langsung dengan pengelola jalan tol, pelabuhan penyeberangan, bandara, hingga stasiun kereta api di Jawa dan Sumatra. Koordinasi lintas instansi ini beroperasi 24 jam untuk memantau kepadatan secara real time sekaligus mempercepat penanganan gangguan di lapangan.

## Pasokan BBM dan Elpiji Jadi Prioritas

Di luar rekayasa lalu lintas, pemerintah memberi perhatian khusus pada ketersediaan energi harian warga. Rapat koordinasi lintas kementerian di Jakarta pekan ini menegaskan tidak boleh ada kelangkaan BBM maupun elpiji di kawasan wisata dan jalur lintas provinsi.

Pertamina bersama instansi terkait menyiagakan satuan tugas khusus di jalur tol Trans Jawa, Trans Sumatra, serta koridor wisata utama seperti Bali, Yogyakarta, dan Bandung. Tambahan pasokan disiapkan untuk mengantisipasi lonjakan konsumsi kendaraan pribadi maupun kebutuhan dapur rumah tangga dan pelaku usaha kecil di daerah tujuan.

> Lonjakan perjalanan akhir tahun bukan hanya soal kelancaran jalan tol, melainkan memastikan warga di daerah tujuan tidak menghadapi lonjakan harga pangan dan antrean energi.

## Lonjakan Penumpang Kereta dan Penyeberangan

Operator transportasi mencatat kenaikan okupansi signifikan sejak awal pekan. Sebagian pelancong memilih berangkat lebih awal untuk menghindari puncak arus kendaraan di ruas tol utama:

- **Kereta Api:** Daerah operasi di jalur utara dan selatan Jawa mencatat kenaikan pelanggan hingga 10,8 persen pada hari-hari awal libur Natal.
- **Kereta Cepat Whoosh:** KCIC menyiapkan 659.898 kursi sepanjang masa angkutan Nataru untuk menampung wisatawan koridor Jakarta–Bandung.
- **Angkutan Laut:** Pelabuhan penyeberangan di lintasan Merak–Bakauheni, Ketapang–Gilimanuk, hingga Kalimantan menyiagakan armada tambahan guna mengantisipasi antrean cuaca.

## Antisipasi Cuaca Ekstrem di Jalur Wisata

Badan Meteorologi, Klimatologi, dan Geofisika (BMKG) mengingatkan adanya potensi hujan dengan intensitas sedang hingga lebat di sejumlah wilayah Jawa, Bali, dan sebagian Sumatra selama periode pergantian tahun. Pengemudi dan operator transportasi diminta memperhatikan pembaruan prakiraan cuaca sebelum memulai perjalanan jarak jauh.

Di tingkat daerah, dinas perhubungan bersama kepolisian menerapkan skema pembatasan operasional angkutan barang sumbu tiga pada ruas tol tertentu dan menyiapkan rekayasa lalu lintas *contraflow* secara situasional. Skema ini akan diaktifkan hanya ketika rasio volume terhadap kapasitas jalan melampaui ambang aman.

## Dampak pada Ekonomi Daerah

Tingginya arus wisatawan diharapkan memberi dorongan signifikan bagi sektor perhotelan, kuliner, dan UMKM lokal di kota-kota tujuan. Meski demikian, pelaku usaha juga diimbau menjaga kewajaran tarif layanan agar momentum liburan tetap ramah bagi daya beli masyarakat.

Masyarakat yang merencanakan perjalanan diminta memesan tiket melalui kanal resmi, memastikan kecukupan saldo kartu uang elektronik sebelum memasuki gerbang tol, serta memanfaatkan titik *rest area* secara bergantian agar arus lalu lintas tetap mengalir lancar.`,
    tags: ["Nataru 2026", "Transportasi", "BBM", "Kebijakan Publik"],
    author_id: redaksi.id,
    editor_id: redaksi.id,
    author: redaksi,
    editor: redaksi,
    published_at: "2026-12-23T01:45:00Z",
    created_at: "2026-12-22T18:00:00Z",
    updated_at: "2026-12-23T04:15:00Z",
  },

  // 2. KRONIK #1 (Full Timeline) — Human Workers / Commuters Photo
  {
    id: "art-002",
    slug: "kronik-penetapan-ump-2027-38-provinsi-jakarta-hingga-papua-tengah",
    title:
      "Kronik Penetapan UMP 2027 di 38 Provinsi: Dari Kenaikan Jakarta 7 Persen hingga Polemik Daerah Tanpa Kenaikan",
    deck: "Menelusuri dinamika penetapan Upah Minimum Provinsi 2027 sepanjang Desember 2026, respons buruh dan pengusaha, serta dampaknya pada daya beli kelas pekerja.",
    rubric: "KRONIK",
    status: "published",
    is_breaking: false,
    is_featured: true,
    cover_image_url:
      "/images/ump-pekerja.jpg",
    cover_image_caption:
      "Pekerja profesional muda berdiskusi di ruang kerja. Penetapan UMP 2027 menjadi sorotan utama pekerja dan pelaku usaha menjelang pergantian tahun.",
    cover_image_credit: "Ilustrasi Redaksi PUBLIKUM",
    summary_points: [
      "Seluruh 38 provinsi telah merampungkan pengumuman UMP 2027 dengan variasi kenaikan yang mencolok antarwilayah.",
      "DKI Jakarta menetapkan kenaikan sekitar 7 persen, sementara beberapa daerah menghadapi penyesuaian terbatas akibat perlambatan ekonomi lokal.",
      "Ekonom menilai kenaikan UMP 2027 berperan sebagai penyangga daya beli, tetapi belum cukup tunggal untuk mengejar target pertumbuhan 6 persen.",
    ],
    timeline_events: [
      {
        date: "02 Des 2026",
        title: "Pengumuman Awal UMP 2027 Picu Perdebatan",
        description:
          "Sejumlah provinsi mulai merilis angka UMP 2027 dengan rentang kenaikan beragam, memicu diskusi tajam antara serikat pekerja dan asosiasi pengusaha.",
      },
      {
        date: "08 Des 2026",
        title: "Ekonom Soroti Efek UMP terhadap Konsumsi & PDB",
        description:
          "Lembaga riset ekonomi menilai dorongan konsumsi rumah tangga dari kenaikan upah minimum saja belum memadai untuk mencapai target pertumbuhan 6 persen pada 2027.",
      },
      {
        date: "11 Des 2026",
        title: "Dilema Sektor Padat Karya di Tengah Biaya Produksi",
        description:
          "Pelaku industri manufaktur dan UMKM meminta insentif penyerta agar kenaikan struktur upah tidak berujung pada pengurangan jam kerja.",
      },
      {
        date: "21 Des 2026",
        title: "Posisi Terbaru: Papua Tengah Pertahankan UMP 2027",
        description:
          "Pemerintah Provinsi Papua Tengah memutuskan tidak menaikkan UMP 2027 dengan pertimbangan kondisi makroekonomi daerah, menutup rangkaian penetapan upah nasional.",
      },
    ],
    content_markdown: `Setiap penghujung tahun, angka Upah Minimum Provinsi (UMP) selalu menjadi barometer ketegangan antara kebutuhan hidup pekerja dan kapasitas dunia usaha. Pada Desember 2026, dinamika penetapan **UMP 2027** di 38 provinsi berlangsung jauh lebih beragam dibandingkan tahun-tahun sebelumnya.

## Mengapa Kenaikan Berbeda Tajam Antarprovinsi?

Pemerintah daerah mempertimbangkan kombinasi inflasi lokal, pertumbuhan ekonomi kuartal III-2026 yang secara nasional berada di level 5,45 persen, serta struktur industri dominan di wilayah masing-masing.

> Kenaikan upah minimum penting sebagai jaring pengaman pekerja formal, tetapi daya beli riil tetap ditentukan oleh stabilitas harga pangan dan biaya transportasi harian.

## Yang Perlu Disiapkan Pekerja di 2027

Meski UMP mulai berlaku efektif 1 Januari 2027, para perencana keuangan mengingatkan bahwa pekerja di kota besar tetap perlu mengantisipasi penyesuaian biaya tempat tinggal dan bahan pokok pada kuartal pertama.`,
    tags: ["UMP 2027", "Ketenagakerjaan", "Ekonomi", "Kronik"],
    author_id: redaksi.id,
    editor_id: redaksi.id,
    author: redaksi,
    editor: redaksi,
    published_at: "2026-12-23T00:30:00Z",
    created_at: "2026-12-22T15:00:00Z",
    updated_at: "2026-12-23T00:30:00Z",
  },

  // 3. KAPITAL #1 — Human Shoppers / UMKM Market Photo
  {
    id: "art-003",
    slug: "perputaran-uang-nataru-tembus-rp127-triliun-daya-beli-masih-tertekan",
    title:
      "Perputaran Uang Nataru Diproyeksi Tembus Rp127 Triliun, Tapi Daya Beli Kelas Menengah Masih Tertekan?",
    deck: "Kadin dan ekonom memproyeksikan lonjakan transaksi wisata, kuliner, dan ritel akhir tahun menopang pertumbuhan kuartal IV-2026 di tengah pola belanja warga yang makin selektif.",
    rubric: "KAPITAL",
    status: "published",
    is_breaking: false,
    is_featured: true,
    cover_image_url:
      "/images/pasar-umkm.jpg",
    cover_image_caption:
      "Transaksi harian di gerai ritel dan UMKM lokal. Sektor makanan-minuman serta akomodasi menjadi penyerap terbesar belanja libur akhir tahun.",
    cover_image_credit: "Ilustrasi — Unsplash",
    summary_points: [
      "Kadin memproyeksikan perputaran uang selama libur Nataru 2026/2027 menembus Rp126,5–Rp127 triliun secara nasional.",
      "Sektor transportasi, perhotelan, kuliner, dan ritel kebutuhan harian menjadi pendorong utama konsumsi kuartal IV-2026.",
      "Ekonom mencatat pergeseran perilaku: warga tetap berlibur, tetapi memotong belanja barang sekunder dan memilih promo ritel.",
    ],
    timeline_events: [],
    content_markdown: `Libur panjang Natal 2026 dan Tahun Baru 2027 menjadi mesin penggerak konsumsi domestik di penghujung tahun. Kamar Dagang dan Industri (Kadin) Indonesia memproyeksikan total perputaran uang selama periode Nataru kali ini menembus **Rp126,5 triliun hingga Rp127 triliun**.

Lonjakan transaksi tersebut diharapkan menjadi bantalan penting bagi pertumbuhan ekonomi kuartal IV-2026 setelah produk domestik bruto (PDB) hingga kuartal III-2026 tercatat tumbuh 5,45 persen.

## Pola Belanja Baru: Liburan Tetap Jalan, Barang Mewah Ditahan

Di balik angka triliunan rupiah yang menggembirakan, ekonom INDEF dan pelaku ritel menangkap sinyal menarik dari dompet kelas menengah urban. Warga tetap mengalokasikan dana untuk perjalanan keluarga dan pengalaman kuliner, namun jauh lebih sensitif terhadap harga.

- **Ritel modern & kebutuhan pokok:** Konsumen berburu promo tebus murah dan paket hemat kebutuhan dapur menjelang akhir tahun.
- **Pariwisata domestik:** Destinasi berjarak tempuh darat dan kereta (Bandung, Yogyakarta, Semarang, Malang) mencatat okupansi lebih tinggi dibanding rute penerbangan mahal.
- **UMKM lokal:** Kedai kopi, oleh-oleh, dan kuliner kaki lima menjadi penerima manfaat paling cepat dari aliran uang tunai wisatawan.

> Angka Rp127 triliun menunjukkan mobilitas masyarakat sangat kuat, tetapi komposisi belanjanya kini jauh lebih rasional dan hemat dibanding periode pascapandemi.`,
    tags: ["Nataru 2026", "Ekonomi Makro", "UMKM", "Daya Beli"],
    author_id: redaksi.id,
    editor_id: redaksi.id,
    author: redaksi,
    editor: redaksi,
    published_at: "2026-12-22T23:10:00Z",
    created_at: "2026-12-22T12:00:00Z",
    updated_at: "2026-12-22T23:10:00Z",
  },

  // 4. URBAN & TECH #1 — Human Young Tech Workers Photo
  {
    id: "art-004",
    slug: "adopsi-ai-indonesia-tembus-92-persen-peluang-atau-jebakan-lapangan-kerja",
    title:
      "Adopsi AI di Indonesia Tembus 92 Persen: Peluang Ekonomi Digital atau Jebakan Baru Lapangan Kerja Gen Z?",
    deck: "Tingginya pemakaian kecerdasan buatan di kantor dan kampus mendorong pemerintah mengawal tata kelola AI agar tidak memangkas pintu masuk pekerja pemula.",
    rubric: "URBAN & TECH",
    status: "published",
    is_breaking: false,
    is_featured: true,
    cover_image_url:
      "/images/ai-digital.jpg",
    cover_image_caption:
      "Pekerja muda sektor digital berkolaborasi menggunakan perangkat berbasis AI di ruang kerja bersama.",
    cover_image_credit: "Ilustrasi — Unsplash",
    summary_points: [
      "Tingkat adopsi kecerdasan buatan (AI) di Indonesia dilaporkan mencapai 92 persen, salah satu yang tertinggi di kawasan.",
      "Ekonomi digital Indonesia diproyeksikan melampaui US$100 miliar pada 2026 dengan AI sebagai pendorong produktivitas utama.",
      "Kemkomdigi mengingatkan pentingnya pengawalan tata kelola AI dan pelatihan ulang talenta agar pekerja muda tidak tersisih.",
    ],
    timeline_events: [],
    content_markdown: `Indonesia tercatat sebagai salah satu pasar dengan laju adopsi kecerdasan buatan (*artificial intelligence*) tercepat di Asia. Data Kementerian Komunikasi dan Digital (Kemkomdigi) sepanjang 2026 mencatat tingkat adopsi AI di kalangan pekerja dan pelaku usaha digital telah menyentuh **92 persen**.

Seiring ekonomi digital nasional yang menembus valuasi di atas US\$100 miliar, tantangan terbesar memasuki 2027 bukan lagi soal memperkenalkan AI, melainkan memastikan teknologi ini tidak berubah menjadi jebakan bagi lapangan kerja baru.

## Tantangan Pekerja Pemula (Fresh Graduate)

Di banyak perusahaan teknologi, perbankan, hingga agensi kreatif, tugas-tugas rutin yang dulu menjadi ajang belajar lulusan baru—seperti riset awal, transkripsi, penyusunan draf, dan pengujian dasar—kini diselesaikan dalam hitungan menit oleh agen AI.

> Keberhasilan adopsi AI tidak diukur dari seberapa canggih algoritmanya, melainkan apakah ia meningkatkan kualitas hidup dan daya saing manusia di dalamnya.

## Fokus Tata Kelola 2027

Pemerintah bersama ekosistem industri mulai memfokuskan pelatihan pada tiga kompetensi kunci: validasi data, keamanan siber, dan pengembangan solusi AI berbasis konteks lokal agar Indonesia tidak sekadar menjadi pasar pengguna, melainkan pencipta nilai tambah.`,
    tags: ["Kecerdasan Buatan", "Ekonomi Digital", "Gen Z", "Karier"],
    author_id: redaksi.id,
    editor_id: redaksi.id,
    author: redaksi,
    editor: redaksi,
    published_at: "2026-12-22T21:20:00Z",
    created_at: "2026-12-22T10:00:00Z",
    updated_at: "2026-12-22T21:20:00Z",
  },

  // 5. OPINI #1 — Human Urban Commuter Photo
  {
    id: "art-005",
    slug: "opini-mengapa-kenaikan-ump-saja-tidak-cukup-menyelamatkan-pekerja-kota",
    title:
      "Mengapa Kenaikan UMP 2027 Saja Tidak Cukup Menyelamatkan Daya Beli Pekerja Kota",
    deck: "Tanpa perbaikan transportasi umum yang terintegrasi dan hunian terjangkau dekat pusat kerja, tambahan gaji tahunan akan habis tergerus ongkos komuter dan biaya sewa.",
    rubric: "OPINI",
    status: "published",
    is_breaking: false,
    is_featured: false,
    cover_image_url:
      "/images/opini-urban.jpg",
    cover_image_caption:
      "Pekerja urban di kawasan bisnis perkotaan. Biaya komuter dan tempat tinggal masih menyedot porsi terbesar gaji bulanan.",
    cover_image_credit: "Ilustrasi — Unsplash",
    summary_points: [
      "Kenaikan upah minimum tahunan sering langsung tergerus inflasi biaya sewa kos, transportasi harian, dan pangan siap saji.",
      "Pekerja muda di wilayah aglomerasi menghabiskan rata-rata 25–30 persen pendapatan hanya untuk mobilitas dan hunian.",
      "Subsidi angkutan massal terintegrasi memberi dampak kenaikan pendapatan riil lebih tahan lama dibanding sekadar menaikkan angka nominal upah.",
    ],
    timeline_events: [],
    content_markdown: `Setiap Desember, perhatian publik selalu tertuju pada berapa persen angka kenaikan Upah Minimum Provinsi. Namun begitu memasuki Februari, banyak pekerja muda menyadari satu kenyataan pahit: saldo tabungan mereka tetap jalan di tempat.

## Kebocoran Halus di Dompet Pekerja Urban

Masalahnya bukan semata pada besaran gaji, melainkan struktur biaya hidup kota besar yang tidak efisien. Ketika hunian terjangkau terus terdorong makin jauh ke pinggiran kota, pekerja harus membayar pajak tersembunyi setiap hari berupa ongkos ojek pengumpan, bensin, parkir, dan waktu tempuh dua hingga tiga jam di jalan.

> Kota yang gagal menyediakan angkutan umum murah dan hunian layak pada dasarnya sedang memotong gaji warganya secara diam-diam setiap pagi.

Sudah saatnya diskusi kesejahteraan pekerja bergeser dari sekadar debat persentase upah menuju pembenahan biaya hidup dasar: integrasi tarif transportasi publik, akses pangan stabil, dan hunian sewa terjangkau di sekitar simpul stasiun.`,
    tags: ["Opini", "UMP 2027", "Pekerja Muda", "Tata Kota"],
    author_id: redaksi.id,
    editor_id: redaksi.id,
    author: redaksi,
    editor: redaksi,
    published_at: "2026-12-22T19:00:00Z",
    created_at: "2026-12-22T09:00:00Z",
    updated_at: "2026-12-22T19:00:00Z",
  },

  // 6. KRONIK #2 (Full Timeline) — Human Farmers / Harvest Photo
  {
    id: "art-006",
    slug: "kronik-rekor-serapan-beras-bulog-4-46-juta-ton-2026-stabilisasi-pangan",
    title:
      "Kronik Rekor Serapan Beras Bulog 4,46 Juta Ton di 2026: Dari Panen Raya hingga Pengamanan Harga Jelang Nataru",
    deck: "Menelusuri capaian bersejarah penyerapan gabah petani dalam negeri sepanjang 2026 dan upaya menahan gejolak harga pangan pokok menjelang pergantian tahun.",
    rubric: "KRONIK",
    status: "published",
    is_breaking: false,
    is_featured: false,
    cover_image_url:
      "/images/bulog-sawah.jpg",
    cover_image_caption:
      "Aktivitas pertanian dan pengolahan hasil panen. Penyerapan gabah domestik mencetak rekor baru sepanjang 2026.",
    cover_image_credit: "Ilustrasi Redaksi PUBLIKUM",
    summary_points: [
      "Perum Bulog mencatat sejarah baru dengan menyerap 4,46 juta ton beras dari petani domestik sepanjang 2026.",
      "Cadangan beras pemerintah yang kuat membantu meredam lonjakan harga beras meski permintaan meningkat jelang Natal.",
      "Operasi pasar dan distribusi ke pasar tradisional diperkuat di Jawa Timur, Jawa Tengah, dan luar Jawa hingga Januari 2027.",
    ],
    timeline_events: [
      {
        date: "Mar 2026",
        title: "Panen Raya & Percepatan Serapan Gabah",
        description:
          "Bulog mengintensifkan pembelian gabah langsung di sentra produksi Jawa, Sulawesi, dan Sumatra guna menjaga harga di tingkat petani.",
      },
      {
        date: "Agu 2026",
        title: "Cadangan Beras Pemerintah Melampaui Target Tahunan",
        description:
          "Stok gudang nasional melampaui proyeksi awal sehingga mengurangi ketergantungan pada impor beras medium.",
      },
      {
        date: "13 Des 2026",
        title: "Tekanan Harga Pangan Jelang Nataru Mulai Muncul",
        description:
          "Sejumlah komoditas dapur seperti cabai, telur, dan minyak goreng mulai merangkak naik di pasar tradisional.",
      },
      {
        date: "23 Des 2026",
        title: "Posisi Terbaru: Rekor 4,46 Juta Ton & Gelontoran Pasokan Natal",
        description:
          "Bulog mengumumkan capaian rekor serapan 4,46 juta ton sekaligus memperkuat pasokan beras stabilisasi harga di seluruh daerah.",
      },
    ],
    content_markdown: `Di tengah fluktuasi harga bahan pokok menjelang akhir tahun, sektor perberasan nasional mencatat tonggak penting. Sepanjang 2026, Perum Bulog membukukan rekor penyerapan beras petani dalam negeri sebesar **4,46 juta ton**.

## Bantalan Penting di Pasar Tradisional

Kuatnya cadangan beras pemerintah memberi ruang manuver yang lebih lega bagi stabilisasi harga di pasar tradisional selama periode libur Natal 2026 dan Tahun Baru 2027. Meski harga komoditas hortikultura masih fluktuatif akibat curah hujan tinggi, pasokan beras medium dan premium relatif terjaga.`,
    tags: ["Pangan", "Bulog", "Pertanian", "Kronik"],
    author_id: redaksi.id,
    editor_id: redaksi.id,
    author: redaksi,
    editor: redaksi,
    published_at: "2026-12-22T17:15:00Z",
    created_at: "2026-12-22T07:30:00Z",
    updated_at: "2026-12-22T17:15:00Z",
  },

  // 7. KAPITAL #2 — Human Barista / UMKM Entrepreneur Photo
  {
    id: "art-007",
    slug: "harga-emas-antam-dan-bahan-pangan-naik-jelang-akhir-tahun-strategi-keuangan-2027",
    title:
      "Harga Emas Antam & Bahan Pangan Bergerak Naik Jelang Akhir Tahun: Begini Strategi Mengatur Arus Kas 2027",
    deck: "Di tengah tren minat lindung nilai emas fisik dan kenaikan musiman harga dapur, pelaku UMKM dan pekerja muda menata ulang pos pengeluaran memasuki kuartal I-2027.",
    rubric: "KAPITAL",
    status: "published",
    is_breaking: false,
    is_featured: false,
    cover_image_url:
      "/images/umkm-kopi.jpg",
    cover_image_caption:
      "Pelaku usaha kedai kopi dan UMKM melayani pelanggan. Efisiensi biaya operasional dan dana cadangan menjadi fokus memasuki 2027.",
    cover_image_credit: "Ilustrasi Redaksi PUBLIKUM",
    summary_points: [
      "Pergerakan harga emas Antam di pekan ketiga Desember 2026 kembali menarik minat investor ritel sebagai instrumen lindung nilai.",
      "Harga sejumlah bahan pangan pokok mengalami kenaikan musiman menjelang Natal dan Tahun Baru.",
      "Perencana keuangan menyarankan disiplin memisahkan dana darurat, anggaran liburan, dan cicilan sebelum menutup buku 2026.",
    ],
    timeline_events: [],
    content_markdown: `Pekan terakhir Desember selalu menghadirkan dua godaan sekaligus bagi pekerja muda: diskon akhir tahun yang masif dan euforia liburan. Pada saat bersamaan, pergerakan **harga emas Antam** serta kenaikan musiman harga pangan di pasar tradisional mengingatkan pentingnya disiplin arus kas.

## Mengapa Emas Kembali Jadi Pilihan Ritel?

Ketidakpastian ekonomi global dan fluktuasi nilai tukar membuat banyak investor pemula kembali melirik logam mulia sebagai penyimpan nilai jangka menengah. Namun, analis mengingatkan agar pembelian emas dilakukan secara bertahap (*dollar-cost averaging*), bukan dengan dana kebutuhan bulanan.

- **Aturan 50/30/20 yang disesuaikan:** Pastikan bonus akhir tahun tidak seluruhnya habis untuk konsumsi musiman.
- **Pelaku UMKM:** Kunci margin usaha dengan negosiasi kontrak bahan baku lebih awal sebelum siklus kenaikan harga kuartal pertama.`,
    tags: ["Emas Antam", "Keuangan Pribadi", "UMKM", "Investasi"],
    author_id: redaksi.id,
    editor_id: redaksi.id,
    author: redaksi,
    editor: redaksi,
    published_at: "2026-12-22T14:40:00Z",
    created_at: "2026-12-22T06:00:00Z",
    updated_at: "2026-12-22T14:40:00Z",
  },

  // 8. NASIONAL #2 — Human Walking in Rain with Umbrella Photo
  {
    id: "art-008",
    slug: "peringatan-bmkg-cuaca-ekstrem-hujan-lebat-jawa-dan-banjir-rob-pesisir",
    title:
      "Peringatan Cuaca Ekstrem BMKG 21–28 Desember: Waspada Hujan Lebat di Jawa–Yogyakarta dan Banjir Rob Pesisir",
    deck: "BMKG dan BPBD meminta warga serta pemudik Nataru mewaspadai potensi hujan intensitas tinggi, angin kencang, dan pasang maksimum air laut di sejumlah wilayah pesisir.",
    rubric: "NASIONAL",
    status: "published",
    is_breaking: false,
    is_featured: false,
    cover_image_url:
      "/images/cuaca-hujan.jpg",
    cover_image_caption:
      "Warga melintasi jalan kota di bawah guyuran hujan lebat. BMKG mengeluarkan status waspada cuaca ekstrem hingga akhir Desember 2026.",
    cover_image_credit: "Ilustrasi Redaksi PUBLIKUM",
    summary_points: [
      "BMKG memperingatkan potensi hujan lebat disertai angin kencang di Yogyakarta, Jawa Tengah, dan sebagian besar Pulau Jawa pada 21–24 Desember 2026.",
      "Potensi banjir rob turut membayangi wilayah pesisir Medan dan pantai utara hingga 28 Desember 2026.",
      "Di Pidie Jaya, BPBD melaporkan lebih dari 12.600 jiwa terdampak banjir akibat curah hujan tinggi pekan ini.",
    ],
    timeline_events: [],
    content_markdown: `Libur akhir tahun 2026 bertepatan dengan puncak musim hujan di sebagian besar wilayah Indonesia. Badan Meteorologi, Klimatologi, dan Geofisika (BMKG) menerbitkan peringatan dini cuaca ekstrem untuk periode **21 hingga 28 Desember 2026**.

Wilayah Daerah Istimewa Yogyakarta, Jawa Tengah, dan sejumlah kabupaten di Jawa Barat masuk status siaga hujan lebat dan angin kencang. Sementara itu, di Sumatra bagian utara, BPBD mencatat lebih dari 12.610 warga terdampak banjir di Pidie Jaya serta potensi banjir rob di pesisir Medan.

> Masyarakat yang merencanakan perjalanan darat maupun penyeberangan laut diimbau rutin memantau pembaruan radar cuaca sebelum berangkat.

Pemerintah daerah bersama relawan kebencanaan telah menyiagakan pompa air, posko pengungsian sementara, dan jalur alternatif apabila terjadi genangan di ruas protokol.`,
    tags: ["BMKG", "Cuaca Ekstrem", "Banjir", "Nataru 2026"],
    author_id: redaksi.id,
    editor_id: redaksi.id,
    author: redaksi,
    editor: redaksi,
    published_at: "2026-12-22T11:25:00Z",
    created_at: "2026-12-22T04:00:00Z",
    updated_at: "2026-12-22T11:25:00Z",
  },

  // 9. URBAN & TECH #2 — Human Travelers at Train Station Photo
  {
    id: "art-009",
    slug: "viral-hotel-transit-stasiun-gambir-dan-659-ribu-kursi-whoosh-wajah-baru-liburan",
    title:
      "Viral Hotel Transit 4 Jam di Stasiun Gambir hingga 659 Ribu Kursi Whoosh: Wajah Baru Mobilitas Liburan Akhir Tahun",
    deck: "Fasilitas transit modern di stasiun utama dan lonjakan minat kereta cepat mengubah cara generasi muda Indonesia merencanakan perjalanan singkat akhir tahun.",
    rubric: "URBAN & TECH",
    status: "published",
    is_breaking: false,
    is_featured: false,
    cover_image_url:
      "/images/kereta-whoosh.jpg",
    cover_image_caption:
      "Pelancong muda menyiapkan perjalanan liburan akhir tahun menggunakan moda transportasi publik modern.",
    cover_image_credit: "Ilustrasi Redaksi PUBLIKUM",
    summary_points: [
      "Fasilitas hotel transit berdurasi 4 jam di dalam Stasiun Gambir ramai diperbincangkan warganet karena dinilai praktis bagi penumpang kereta malam.",
      "KCIC menyediakan 659.898 kursi kereta cepat Whoosh selama libur Nataru untuk melayani tren liburan singkat (short getaway).",
      "Konektivitas KRL Solo–Jogja dan layanan kereta komuter antar-kota ikut mempermudah perjalanan tanpa kendaraan pribadi.",
    ],
    timeline_events: [],
    content_markdown: `Cara generasi muda Indonesia bepergian saat libur akhir tahun mengalami pergeseran besar. Pekan ini, linimasa media sosial ramai membahas kehadiran **hotel transit di dalam Stasiun Gambir** yang memungkinkan penumpang beristirahat mulai dari durasi empat jam sebelum mengejar jadwal kereta dini hari.

Di saat yang sama, permintaan tiket kereta cepat Whoosh maupun KRL lintas Solo–Yogyakarta melonjak tajam. Kombinasi ketepatan waktu, fasilitas stasiun yang semakin ramah pelancong solo, serta kemudahan pemesanan digital membuat kereta api menjadi pilihan utama menghindari kemacetan jalan tol.

> Bagi pelancong muda, kenyamanan transit dan kepastian waktu tempuh kini jauh lebih berharga dibanding membawa mobil pribadi berjam-jam di jalur macet.`,
    tags: ["Transportasi Publik", "Whoosh", "Stasiun Gambir", "Gaya Hidup"],
    author_id: redaksi.id,
    editor_id: redaksi.id,
    author: redaksi,
    editor: redaksi,
    published_at: "2026-12-22T09:10:00Z",
    created_at: "2026-12-22T02:00:00Z",
    updated_at: "2026-12-22T09:10:00Z",
  },

  // 10. OPINI #2 — Human Reading Calmly Photo
  {
    id: "art-010",
    slug: "kelelahan-algoritma-dan-mengapa-pembaca-muda-kembali-mencari-ruang-berita-tenang",
    title:
      "Kelelahan Algoritma dan Mengapa Pembaca Muda Kembali Mencari Ruang Berita yang Tenang",
    deck: "Di tengah banjir video pendek berdurasi 15 detik dan tajuk provokatif, generasi digital mengalami defisit konteks—dan mulai memilih jurnalisme yang menghormati waktu mereka.",
    rubric: "OPINI",
    status: "published",
    is_breaking: false,
    is_featured: false,
    cover_image_url:
      "/images/opini-baca.jpg",
    cover_image_caption:
      "Pembaca muda menyimak informasi melalui layar digital di ruang yang tenang tanpa gangguan iklan pop-up.",
    cover_image_credit: "Ilustrasi — Unsplash",
    summary_points: [
      "Banjir konten singkat berbasis amarah memicu fenomena penghindaran berita (news avoidance) di kalangan Gen Z dan Milenial.",
      "Pembaca muda bukan anti membaca panjang; mereka menolak halaman berita yang penuh jebakan klik dan iklan berlapis.",
      "Masa depan media independen terletak pada kepadatan informasi, kejujuran verifikasi, dan desain baca yang jernih.",
    ],
    timeline_events: [],
    content_markdown: `Sebuah mitos lama di industri media menyatakan bahwa generasi muda tidak lagi membaca berita karena rentang perhatian mereka menyusut. Pengamatan selama beberapa tahun terakhir membuktikan sebaliknya: anak muda tidak membenci informasi mendalam—mereka membenci kebisingan.

## Defisit Konteks di Era Kecepatan

Media sosial memang unggul dalam mengabarkan *apa* yang baru terjadi tiga menit lalu. Namun, kecepatan tanpa kurasi sering meninggalkan kita dalam kabut potongan video tanpa awal dan akhir.

> Jurnalisme modern tidak harus berteriak paling keras; ia cukup hadir paling jernih ketika ruang publik sedang riuh.

Ketika sebuah media menghargai kecerdasan serta waktu pembaca—memberikan inti persoalan dalam 30 detik lalu menyediakan kedalaman bagi yang ingin menyelam lebih jauh—kepercayaan akan tumbuh secara organik.`,
    tags: ["Media Digital", "Jurnalisme", "Algoritma", "Opini"],
    author_id: redaksi.id,
    editor_id: redaksi.id,
    author: redaksi,
    editor: redaksi,
    published_at: "2026-12-21T22:00:00Z",
    created_at: "2026-12-21T15:00:00Z",
    updated_at: "2026-12-21T22:00:00Z",
  },

  // 11. CMS Workflow Sample — IN_REVIEW
  {
    id: "art-011",
    slug: "ratifikasi-ieu-cepa-dan-peluang-ekspor-produk-umkm-indonesia-2027",
    title:
      "Ratifikasi IEU-CEPA Lebih Cepat dari Proyeksi: Apa Peluang Nyata bagi Ekspor UMKM Indonesia di 2027?",
    deck: "Percepatan perjanjian dagang Indonesia–Uni Eropa membuka akses tarif lebih rendah bagi produk manufaktur ringan, kopi, dan kriya lokal.",
    rubric: "KAPITAL",
    status: "in_review",
    is_breaking: false,
    is_featured: false,
    cover_image_url:
      "/images/ekspor-umkm.jpg",
    cover_image_caption:
      "Pelaku usaha lokal menyiapkan produk ekspor berkualitas standar internasional.",
    cover_image_credit: "Ilustrasi — Unsplash",
    summary_points: [
      "Pemerintah menilai proses ratifikasi IEU-CEPA berjalan lebih cepat dibanding mitra kawasan lain.",
      "Sektor kopi spesialti, tekstil berkelanjutan, dan furnitur menjadi kandidat penerima manfaat tercepat.",
      "Menunggu finalisasi data proyeksi ekspor Kementerian Perdagangan sebelum terbit.",
    ],
    timeline_events: [],
    content_markdown: `Naskah dalam tahap penyuntingan akhir meja editor sebelum publikasi.`,
    tags: ["IEU-CEPA", "Ekspor", "UMKM"],
    author_id: redaksi.id,
    editor_id: null,
    author: redaksi,
    editor: null,
    published_at: null,
    created_at: "2026-12-23T01:10:00Z",
    updated_at: "2026-12-23T02:15:00Z",
  },

  // 12. CMS Workflow Sample — DRAFT
  {
    id: "art-012",
    slug: "draf-peta-jalan-umkm-hijau-dan-pendanaan-berkelanjutan-2027",
    title:
      "Draf Laporan: Peta Jalan UMKM Hijau 2027 dan Akses Pembiayaan Murah bagi Wirausaha Muda",
    deck: "Bappenas dan perbankan menyiapkan skema kredit ramah lingkungan untuk pelaku usaha kecil di sektor pangan dan daur ulang.",
    rubric: "NASIONAL",
    status: "draft",
    is_breaking: false,
    is_featured: false,
    cover_image_url:
      "/images/umkm-hijau.jpg",
    cover_image_caption:
      "Diskusi tim wirausaha muda dalam mengembangkan model bisnis berkelanjutan.",
    cover_image_credit: "",
    summary_points: [
      "Peta jalan UMKM Hijau menargetkan efisiensi energi dan pengurangan limbah kemasan di sektor F&B.",
      "Menunggu konfirmasi skema bunga kredit dari perbankan penyalur.",
      "",
    ],
    timeline_events: [],
    content_markdown: `Catatan redaksi: lengkapi Kredit Foto dan data penyaluran kredit sebelum dikirim ke Editor.`,
    tags: ["UMKM Hijau", "Bappenas", "Wirausaha"],
    author_id: redaksi.id,
    editor_id: null,
    author: redaksi,
    editor: null,
    published_at: null,
    created_at: "2026-12-23T03:00:00Z",
    updated_at: "2026-12-23T03:20:00Z",
  },
];
