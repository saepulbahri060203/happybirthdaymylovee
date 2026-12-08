/**
 * ============================================================================
 * KONFIGURASI WEBSITE ULANG TAHUN — INDRI AWALIA
 * ============================================================================
 * Semua teks, foto, video, musik, surat cinta, dan momen bisa kamu edit
 * dengan mudah di file ini tanpa perlu mengubah kode HTML/CSS/JS lainnya.
 *
 * Tips:
 * - Foto kenangan tersimpan di folder `assets/images/`.
 * - Musik latar menggunakan `assets/music/sometimes-i-wish.mp3`.
 */

window.BIRTHDAY_CONFIG = {
  // 1. IDENTITAS PENERIMA & UCAPAN UTAMA
  recipient: {
    fullName: "Indri Awalia",
    nickname: "Sayang",
    birthDate: "9 Desember 2005",
    chapterNumber: "21",
    chapterLabel: "Chapter 21",
    mainGreeting: "Happy Birthday, My Dearest Indri",
    heroTitle: "Happy Birthday, Indri Awalia!",
    heroSubtitle: "My Favorite Girl, My Sayang",
  },

  // 2. LAYAR PEMBUKA (OPENING SURPRISE)
  opening: {
    badge: "Special Surprise • 9 Desember 2005",
    headline: "Hey, Sayang! I Have Something Sweet For You...",
    subtext: "A little pink luxury surprise crafted specially for Indri Awalia.",
    buttonText: "Open Your Surprise",
  },

  // 3. TEKS TYPING DI BAGIAN HAPPY BIRTHDAY
  heroTyping: {
    badgeText: "Happy Birthday, My Dearest Indri",
    lines: [
      "Selamat ulang tahun ke-21 ya, Sayang! Terima kasih sudah lahir ke dunia dan bikin hariku selalu jauh lebih indah, hangat, dan penuh warna.",
      "Semoga di Chapter 21 ini semua impianmu pelan-pelan tercapai, rezekinya lancar terus, dan stok sabarmu menghadapi tingkahku tetap unlimited.",
      "Stay cute, stay happy, dan tetap jadi Indri kesayanganku yang paling gemesin ya. Happy Birthday, My Favorite Girl!",
    ],
    miniQuote:
      "Born on 9 Desember 2005 — and still my favorite chapter in every single day.",
  },

  // 4. MUSIK LATAR ("Sometimes I Wish" – Picture This)
  music: {
    src: "assets/music/sometimes-i-wish.mp3",
    title: "Sometimes I Wish — Picture This",
    volume: 0.4,
  },

  // 5. GALERI KENANGAN (OUR LITTLE MEMORIES)
  // Foto pertama (`featured: true`) tampil sebagai foto utama berukuran besar.
  // Semua caption & note bisa diedit di sini maupun langsung di halaman website.
  memories: [
    {
      id: "mem-1",
      featured: true,
      image: "assets/images/memory-featured-gulali.jpg",
      pos: "50% 22%",
      tag: "Main Memory ♥",
      caption: "Gulali Pink & Senyum Favoritku",
      note: "Malam itu manis banget—bukan cuma gulalinya, tapi tatapan dan senyummu yang selalu bikin aku jatuh cinta lagi.",
      tilt: "0deg",
      tape: "rosegold",
    },
    {
      id: "mem-2",
      image: "assets/images/memory-minicar.jpg",
      pos: "50% 24%",
      tag: "Memory 02",
      caption: "Sopir Paling Gemesin di Malam Minggu",
      note: "Ketawa bareng nyetir mobil mini—momen receh yang rasanya pengen diulang berkali-kali sama kamu.",
      tilt: "-2.2deg",
      tape: "pink",
    },
    {
      id: "mem-3",
      image: "assets/images/memory-mall-mirror.jpg",
      pos: "50% 34%",
      tag: "Memory 03",
      caption: "Mirror Selfie Wajib Sebelum Pulang",
      note: "Setiap nemu kaca besar di mall, pasti berhenti dulu buat ngabisin memori galeri bareng Sayang.",
      tilt: "1.8deg",
      tape: "gold",
    },
    {
      id: "mem-4",
      image: "assets/images/memory-pink-shoes.jpg",
      pos: "45% 56%",
      tag: "Memory 04",
      caption: "Fokus Banget Liatin Sepatu Pink",
      note: "Ekspresi serius kamu waktu milih sepatu pink lucu—padahal yang paling gemes ya kamu sendiri.",
      tilt: "-1.6deg",
      tape: "rosegold",
    },
    {
      id: "mem-5",
      image: "assets/images/memory-red-ninja.jpg",
      pos: "50% 42%",
      tag: "Memory 05",
      caption: "Ride Bareng Kesayangan",
      note: "Senyum tipis sambil nyender—salah satu foto paling nyaman yang selalu aku simpan rapi.",
      tilt: "2.3deg",
      tape: "pink",
    },
    {
      id: "mem-6",
      image: "assets/images/memory-rawr-pose.jpg",
      pos: "50% 38%",
      tag: "Memory 06",
      caption: "Mode Rawr Paling Lucu",
      note: "Gaya random berdua yang entah kenapa selalu kelihatan kompak dan bikin ketawa tiap lihat lagi.",
      tilt: "-2.4deg",
      tape: "gold",
    },
    {
      id: "mem-7",
      image: "assets/images/memory-cinema-date.jpg",
      pos: "50% 44%",
      tag: "Memory 07",
      caption: "Cozy Cinema Date",
      note: "Duduk sebelahan di bioskop, filmnya seru, tapi nyenderan sama kamu jauh lebih bikin betah.",
      tilt: "1.7deg",
      tape: "rosegold",
    },
    {
      id: "mem-8",
      image: "assets/images/memory-mirror-cute.jpg",
      pos: "50% 34%",
      tag: "Memory 08",
      caption: "Outfit Senada, Gaya Seadanya",
      note: "Cokelat manis dan pose iseng di depan kaca—yang penting selalu ada kamu di sebelahku.",
      tilt: "-1.5deg",
      tape: "pink",
    },
    {
      id: "mem-9",
      image: "assets/images/memory-mirror-sweet.jpg",
      pos: "50% 36%",
      tag: "Memory 09",
      caption: "Pose Manisnya Indri",
      note: "Cantiknya effortless banget, senyumnya bikin hati langsung adem.",
      tilt: "2.1deg",
      tape: "gold",
    },
    {
      id: "mem-10",
      image: "assets/images/memory-night-smile.jpg",
      pos: "50% 36%",
      tag: "Memory 10",
      caption: "Noleh Sambil Senyum Manis",
      note: "Candid malam yang paling manis—cukup satu senyum kamu aja udah bikin malamnya sempurna.",
      tilt: "-1.8deg",
      tape: "rosegold",
    },
  ],

  // 7. SURAT CINTA (A LETTER FOR MY SAYANG)
  letter: {
    envelopePrompt: "Ketuk amplop pink ini untuk membuka surat cinta",
    envelopeHint: "Tap to open your love letter ✨",
    stampText: "For Indri",
    greeting: "Untuk Sayangku, Indri Awalia,",
    paragraphs: [
      "Happy 21st Birthday, Sayang! Nggak kerasa ya sekarang kamu udah resmi masuk Chapter 21. Dari 9 Desember 2005 sampai hari ini, makasih banget udah tumbuh jadi perempuan yang manis, cantik, sabar, dan selalu bikin aku bangga punya kamu.",
      "Jujur ya, aku emang bukan pujangga yang jago ngerangkai kata-kata super puitis. Tapi yang pasti, hidupku berasa jauh lebih seru, adem, dan penuh warna sejak ada kamu. Mulai dari ketawa bareng soal hal-hal receh, rebutan gulali pink, foto-foto di depan kaca, sampai momen bingung milih makan yang ujung-ujungnya kamu jawab 'terserah' tapi tetep gemesin.",
      "Di umur yang baru ini, aku doain semoga kamu selalu sehat, hatinya selalu tenang dan bahagia, semua cita-cita dan rencanamu dimudahkan, dan rezekinya ngalir terus. Kalau lagi capek sama hari yang berat, inget ya kamu selalu punya aku buat tempat pulang, tempat cerita, dan partner jajan kapan pun kamu mau.",
      "Makasih udah selalu sabar ngadepin aku, dan makasih udah tetap lucu bahkan pas lagi ngambek manja yang kode minta dibujuk dulu. Aku sayang banget sama kamu, Sayang—hari ini, besok, dan seterusnya.",
    ],
    closing: "Dengan penuh cinta & sayang,",
    signature: "Pacarmu yang paling sayang Indri ♥",
  },

  // 8. ALASAN KENAPA INDRI SPESIAL (WHY YOU ARE SPECIAL)
  reasons: [
    {
      icon: "smile",
      title: "Senyum Manismu",
      desc: "Satu senyumanmu aja udah cukup bikin capek seharian langsung hilang seketika.",
    },
    {
      icon: "sparkles",
      title: "Tingkah Lucumu",
      desc: "Cara kamu ketawa, ekspresi random, sampai ngambek manjamu selalu sukses bikin aku gemas.",
    },
    {
      icon: "heart",
      title: "Kehadiranmu",
      desc: "Nggak perlu ke tempat mewah, cukup jalan dan duduk bareng kamu aja rasanya udah paling nyaman.",
    },
    {
      icon: "rose",
      title: "Hati yang Hangat",
      desc: "Kamu selalu peduli sama hal-hal kecil yang kadang orang lain bahkan nggak kepikiran.",
    },
    {
      icon: "star",
      title: "Partner Paling Seru",
      desc: "Dari obrolan serius sampai bercandaan paling receh, selalu nyambung dan seru kalau sama kamu.",
    },
    {
      icon: "crown",
      title: "Kamu Apa Adanya",
      desc: "Kamu nggak perlu jadi siapa-siapa lagi, karena versi terbaiknya ya kamu sendiri, Indri.",
    },
  ],

  // 9. TIMELINE MOMEN SPESIAL (OUR SPECIAL MOMENTS)
  // Menggunakan foto asli kalian; tanggal & cerita bisa disesuaikan kapan saja di sini.
  moments: [
    {
      date: "Momen #1 • Jalan & Mirror Selfie",
      title: "Hari Biasa yang Jadi Spesial",
      image: "assets/images/memory-mall-mirror.jpg",
      pos: "50% 32%",
      story:
        "Jalan bareng sederhana di mall, foto di depan kaca, tapi rasanya selalu jadi hari yang paling ditunggu-tunggu.",
    },
    {
      date: "Momen #2 • Riding & Quality Time",
      title: "Menikmati Sore Berdua",
      image: "assets/images/memory-red-ninja.jpg",
      pos: "50% 40%",
      story:
        "Setiap perjalanan bareng kamu selalu terasa singkat karena penuh cerita dan tawa di sepanjang jalan.",
    },
    {
      date: "Momen #3 • Movie & Night Fair",
      title: "Tawa Kecil yang Selalu Dirindukan",
      image: "assets/images/memory-cinema-date.jpg",
      pos: "50% 42%",
      story:
        "Dari nonton bioskop bareng sampai main mobil-mobilan di malam minggu, semua terasa hangat selama bareng kamu.",
    },
    {
      date: "Chapter 21 • 9 Desember",
      title: "Harapan Indah Untuk Masa Depan",
      image: "assets/images/memory-minicar.jpg",
      pos: "50% 24%",
      story:
        "Semoga di usia 21 ini dan tahun-tahun berikutnya, kita selalu punya lebih banyak tawa, pelukan, dan cerita manis berdua.",
    },
  ],

  // 10. PENUTUP & KEJUTAN AKHIR (FINAL SURPRISE)
  finalSurprise: {
    badge: "With All My Love",
    line1: "Happy Birthday, My Sayang!",
    line2: "I Hope All Your Dreams Come True.",
    line3: "I Love You, Indri.",
    emotionalNote:
      "Terima kasih sudah menjadi bagian terindah dalam hidupku. Selamat ulang tahun yang ke-21, cantik. Semoga setiap langkahmu selalu dipenuhi kebahagiaan, tawa, dan cinta.",
    replayButtonText: "Ulangi Kejutan",
    celebrateButtonText: "Nyalakan Kembang Api",
  },
};
