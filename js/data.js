// Data prototipe DramaHits v2. Poster diambil dari tangkapan layar aplikasi; sinopsis ditulis ulang singkat. Koin, poin, dan pembayaran hanya simulasi.
window.DH = (() => {
  const P = (f) => "assets/p/" + f + ".jpg";
  const d = (id, title, genres, eps, age, syn, extra = {}) => ({ id, title, genres, eps, age, syn, img: P(id), ...extra });
  const dramas = [
    d("kawin-kontrak-ceo", "Kawin Kontrak dengan CEO Kaya", ["CEO Romantis"], 62, "13+", "Seorang agen rahasia menikahi CEO dingin demi misi. Saat masa lalu mereka terbongkar, cinta justru tumbuh di tengah ancaman.", { date: "27/10" }),
    d("kesempatan-kedua-miliarder", "Kesempatan Kedua Sang Miliarder", ["Romansa", "Balas Dendam", "Identitas Tersembunyi"], 90, "13+", "Terpisah dari ketiga kakaknya sejak kecil, seorang putri keluarga kaya diadopsi orang lain dan tumbuh tanpa tahu siapa dirinya.", { date: "20/10" }),
    d("skandal-hari-pernikahan", "Skandal Di Hari Pernikahan", ["Balas Dendam", "Intrik Keluarga", "Identitas Rahasia"], 91, "17+", "Menyamar sebagai guru biola, seorang perempuan masuk ke keluarga kaya untuk membalas dendam, sampai rahasianya terancam terbuka.", { date: "20/10" }),
    d("ketika-cinta-benci", "Ketika Cinta Menjadi Benci", ["Kesalahpahaman", "Konflik Hubungan", "Rekonsiliasi"], 80, "13+", "Salah paham di hari pernikahan membuat pasangan ini saling menjauh. Bisakah cinta mereka pulih?", { date: "20/10" }),
    d("rahasia-bayi-kembar", "Rahasia Bayi Kembar Sang Pewaris", ["Balas Dendam", "Pengkhianatan Keluarga"], 103, "13+", "Dikhianati saat melahirkan, seorang ibu kabur ke luar negeri dan kembali lima tahun kemudian bersama anak kembarnya.", { date: "19/10" }),
    d("reinkarnasi-suami-miliarder", "Reinkarnasi Seorang Suami Miliarder", ["Romansa", "Reinkarnasi"], 74, "13+", "Diberi kesempatan hidup kedua, seorang suami bertekad memperbaiki semua kesalahannya pada keluarga."),
    d("legenda-putra-mahkota", "Legenda Putra Mahkota Dari Masa Depan", ["Romansa", "Pernikahan", "Kerajaan"], 68, "Semua Umur", "Seorang pemuda masa kini terlempar ke istana kuno dan harus belajar menjadi putra mahkota."),
    d("dibalik-rahasia-istana", "Dibalik Rahasia Pernikahan Istana", ["Balas Dendam", "Romansa", "Pernikahan"], 72, "13+", "Di balik pernikahan megah istana, seorang permaisuri menyimpan rencana balas dendam."),
    d("suami-mengincar-harta", "Suami yang Hanya Mengincar Harta!", ["Pengkhianatan Cinta", "Kekuatan Perempuan"], 60, "13+", "Setelah tahu suaminya hanya mengincar harta keluarga, seorang istri memutuskan untuk melawan."),
    d("istrinya-cinta-masa-kecil", "Istrinya Ternyata Cinta Masa Kecilnya", ["Romansa", "Cinta Masa Kecil", "CEO Romantis"], 58, "Semua Umur", "Menikah karena perjodohan, sang CEO baru sadar istrinya adalah sahabat masa kecil yang dulu ia cari."),
    d("dihina-mertua", "Dihina Mertua, Ternyata Pewaris Kaya!", ["Romansa", "Perjuangan Hidup", "Kebangkitan"], 85, "13+", "Selalu diremehkan keluarga istrinya, seorang menantu ternyata pewaris grup bisnis terbesar."),
    d("pusaka-sakti-menantu", "Pusaka Sakti Menantu yang Diremehkan", ["Bela Diri", "Sejarah", "Perjuangan"], 96, "13+", "Menantu yang dianggap tak berguna mewarisi pusaka sakti dan mulai membalikkan keadaan."),
    d("cinta-eksperimen-terlarang", "Cinta Di Balik Eksperimen Terlarang", ["CEO Romantis"], 70, "17+", "Sebuah eksperimen rahasia mempertemukan ilmuwan muda dengan CEO yang menyimpan masa lalu kelam."),
    d("rahasia-keabadian-putri", "Rahasia Keabadian Sang Putri Kerajaan", ["Balas Dendam"], 88, "13+", "Putri yang tak bisa mati kembali ke istana untuk menuntut balas atas pengkhianatan berabad-abad lalu."),
    d("pendekar-terkuat", "Pendekar Terkuat di Bumi", ["Romansa", "Perjalanan Waktu", "Pernikahan"], 77, "13+", "Pendekar dari masa lalu terbangun di kota modern dan harus melindungi perempuan yang ia cintai."),
    d("ceo-kaya-mantan-suami", "CEO Kaya Raya itu Ternyata Mantan Suamiku?!", ["Balas Dendam", "Romansa", "Identitas Rahasia"], 82, "13+", "Bertemu kembali dengan mantan suami yang kini menjadi atasannya, hidupnya berubah total."),
    d("apakah-aku-istri-ceo", "Apakah Aku Istri CEO?", ["Romansa", "Cinta Segitiga"], 64, "13+", "Bangun tanpa ingatan, ia diberi tahu bahwa ia istri seorang CEO. Tapi benarkah?"),
    d("legenda-kungfu-tabib", "Legenda Kungfu Tabib", ["Romansa", "Sejarah"], 90, "Semua Umur", "Tabib muda yang menguasai kungfu kuno mengobati rakyat sekaligus melawan pejabat korup."),
    d("aku-dihamili-ceo", "Aku Dihamili CEO Kaya", ["CEO Romantis"], 75, "17+", "Satu malam yang tak direncanakan mengubah hidup seorang karyawan biasa dan atasannya."),
    d("terjebak-tubuh-ceo", "Aku Terjebak dalam Tubuh CEO", ["Balas Dendam", "Intrik Bisnis", "Rahasia Keluarga"], 79, "13+", "Bertukar tubuh dengan CEO, seorang pegawai magang kini memimpin perusahaan yang penuh intrik."),
    d("suami-kedua-ceo", "Astaga! Suami Keduaku Ternyata CEO Kaya", ["Balas Dendam", "Romansa", "Identitas Tersembunyi"], 83, "13+", "Menikah kilat dengan pria sederhana, ia tak menyangka suaminya pemilik perusahaan tempatnya bekerja."),
    d("cinta-pertama-ceo", "Cinta Pertama Sang CEO", ["Intrik Bisnis", "Romansa", "Identitas Rahasia"], 66, "Semua Umur", "Sang CEO menemukan kembali cinta pertamanya, kini sebagai rival bisnis."),
    d("pembalasan-sang-ibu", "Hari Pembalasan Sang Ibu", ["Romansa", "Identitas Tersembunyi", "Rahasia Keluarga"], 71, "13+", "Seorang ibu yang dianggap lemah menyusun rencana sempurna untuk melindungi anaknya."),
    d("pernikahan-kilat-ceo", "Pernikahan Kilat dengan CEO Miliarder", ["CEO Romantis"], 69, "13+", "Pernikahan kontrak satu tahun berubah rumit saat keduanya mulai jatuh cinta."),
  ];
  const by = (ids) => ids.map((i) => dramas.find((x) => x.id === i));
  const lists = {
    untukmu: by(["legenda-putra-mahkota", "dibalik-rahasia-istana", "suami-mengincar-harta", "istrinya-cinta-masa-kecil", "dihina-mertua", "ketika-cinta-benci", "kawin-kontrak-ceo", "kesempatan-kedua-miliarder", "skandal-hari-pernikahan", "pusaka-sakti-menantu", "rahasia-keabadian-putri", "reinkarnasi-suami-miliarder"]),
    terbaru: by(["kawin-kontrak-ceo", "kesempatan-kedua-miliarder", "skandal-hari-pernikahan", "ketika-cinta-benci", "rahasia-bayi-kembar"]),
    akan: by(["cinta-pertama-ceo", "pembalasan-sang-ibu", "pernikahan-kilat-ceo"]),
    tren: by(["pusaka-sakti-menantu", "cinta-eksperimen-terlarang", "rahasia-keabadian-putri", "pendekar-terkuat", "ceo-kaya-mantan-suami", "apakah-aku-istri-ceo", "legenda-kungfu-tabib"]),
    populer: by(["aku-dihamili-ceo", "terjebak-tubuh-ceo", "suami-kedua-ceo", "ceo-kaya-mantan-suami", "cinta-pertama-ceo", "pembalasan-sang-ibu", "pernikahan-kilat-ceo"]),
    baru: by(["kawin-kontrak-ceo", "kesempatan-kedua-miliarder", "skandal-hari-pernikahan", "ketika-cinta-benci", "rahasia-bayi-kembar", "reinkarnasi-suami-miliarder", "dihina-mertua"]),
  };
  const coinPacks = [[100, 15000], [300, 39000, "Hemat 13%"], [600, 69000, "Terlaris"], [1200, 129000, "Hemat 28%"]];
  return { dramas, lists, coinPacks, FREE_EPS: 10, EP_COST: 15 };
})();
