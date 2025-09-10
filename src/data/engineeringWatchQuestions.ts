export interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  analysis: string;
}

export const engineeringWatchQuestions: Question[] = [
    {
        id: 1,
        question: "Kondensor di fresh water generator adalah di mana …….",
        options: [
            "Uap diubah kembali menjadi air distilasi",
            "Air berubah menjadi uap", 
            "Listrik disuplai",
            "Uap bertekanan rendah dihasilkan"
        ],
        correct: 0,
        analysis: "Kondensor berfungsi untuk mengubah uap kembali menjadi air distilasi melalui proses pendinginan. Ini adalah prinsip dasar dari fresh water generator."
    },
    {
        id: 2,
        question: "Pipa berwarna merah di kamar mesin menandakan pipa …",
        options: ["Sea Water", "Fresh Water", "Fuel Oil", "Compressed air"],
        correct: 2,
        analysis: "Berdasarkan standar kode warna pipa di kamar mesin, pipa berwarna merah menandakan sistem Fuel Oil (bahan bakar minyak)."
    },
    {
        id: 3,
        question: "Pipa berwarna kuning di kamar mesin menandakan pipa …",
        options: ["Compressed air", "Sea Water", "Lubrication Oil", "Fuel Oil"],
        correct: 2,
        analysis: "Pipa berwarna kuning dalam sistem kamar mesin menandakan sistem Lubrication Oil (minyak pelumas)."
    },
    {
        id: 4,
        question: "Pompa minyak pelumas utama akan mensuplai…",
        options: [
            "Minyak pelumas ke mesin penggerak utama",
            "Minyak pelumas ke kompresor udara",
            "Bahan bakar minyak ke mesin utama",
            "Air pendingin ke mesin utama"
        ],
        correct: 0,
        analysis: "Pompa minyak pelumas utama (main lub oil pump) berfungsi mensuplai minyak pelumas ke mesin penggerak utama untuk pelumasan komponen-komponen mesin."
    },
    {
        id: 5,
        question: "Jika ketika di pelabuhan ada kebutuhan mendesak untuk memompa sludge dari kapal, apa yang harus dilakukan?",
        options: [
            "Pompa sludge ke samping melalui Oily water separator",
            "Pompa sludge ke tangki minyak kotor atau tangki lumpur dan catat di buku catatan",
            "Pompa sludge hanya ke shore facilities",
            "Pompa sludge hanya pada malam hari"
        ],
        correct: 2,
        analysis: "Sesuai peraturan MARPOL, sludge harus dipompa ke shore facilities (fasilitas darat) yang memiliki izin untuk menangani limbah berminyak."
    },
    {
        id: 6,
        question: "Saat mengambil dinas jaga sebagai Duty engineer, sebelum memeriksa kamar mesin, apa yang harus diperiksa terlebih dahulu?",
        options: [
            "Bilges pada Kamar mesin",
            "Catatan engine log book dari Duty engineer sebelumnya",
            "Perintah tetap Chief Engineer dan instruksi khusus",
            "Peralatan pemantauan alarm kebakaran"
        ],
        correct: 2,
        analysis: "Sebelum mengambil alih dinas jaga, duty engineer harus membaca perintah tetap Chief Engineer dan instruksi khusus untuk memahami kondisi terkini dan tugas yang harus dilakukan."
    },
    {
        id: 7,
        question: "Apa hubungan paling penting dengan departemen dek dengan KKM?",
        options: [
            "Pemeliharaan semua peralatan keselamatan",
            "Pengetahuan tentang semua rencana pelayaran dan kargo",
            "Pemeliharaan semua peralatan kargo",
            "Kecepatan dan konsumsi kapal"
        ],
        correct: 3,
        analysis: "Hubungan paling penting antara departemen dek dan KKM adalah koordinasi mengenai kecepatan dan konsumsi kapal untuk efisiensi operasional."
    },
    {
        id: 8,
        question: "Saat menemukan kebakaran di ruang mesin, tindakan apa yang seharusnya diambil?",
        options: [
            "Bunyikan alarm kebakaran dan kemudian atasi api",
            "Matikan kipas ventilasi dan semua penutup ventilasi",
            "Beritahu penjaga jembatan",
            "Upaya untuk mengatasi api"
        ],
        correct: 0,
        analysis: "Prioritas utama saat kebakaran adalah membunyikan alarm untuk memberitahu seluruh crew, baru kemudian melakukan upaya pemadaman api."
    },
    {
        id: 9,
        question: "Apa yang akan Anda lakukan jika Anda disuruh mengoperasikan permesinan yang tidak Anda mengetahuinya?",
        options: [
            "Pastikan semua pengaman dan perangkat telah dilepaskan",
            "Abaikan permintaan untuk mengoperasikan peralatan",
            "Meminta saran dari atasan Anda sebelum mencoba mengoperasikannya",
            "Mengoperasikannya tanpa mengetahui bagaimana peralatan harus dioperasikan"
        ],
        correct: 2,
        analysis: "Keselamatan adalah prioritas utama. Jika tidak mengetahui cara mengoperasikan peralatan, harus meminta bimbingan dari atasan untuk mencegah kecelakaan."
    },
    {
        id: 10,
        question: "Berapa kandungan oli maksimum yang diizinkan untuk pembuangan air got melalui peralatan OWS?",
        options: ["0 ppm", "50 ppm", "15 ppm", "100 ppm"],
        correct: 2,
        analysis: "Sesuai peraturan MARPOL Annex I, kandungan minyak maksimum yang diizinkan dalam pembuangan bilge water melalui OWS adalah 15 ppm."
    },
    {
        id: 11,
        question: "Sesuai dengan SOLAS dan peraturan internasional lainnya, fungsi mesin tertentu seperti pengoperasian dan pengendalian roda gigi kemudi dan mesin penggerak, harus diuji pada waktu yang ditentukan. Kapan tes ini harus dilakukan?",
        options: [
            "Sebelum kedatangan dan keberangkatan dari pelabuhan dan selanjutnya pemeliharaan",
            "Hanya mengikuti drydock",
            "Hanya setelah perawatan",
            "Hanya pada mesin stand by"
        ],
        correct: 0,
        analysis: "Sesuai SOLAS, sistem kemudi dan mesin penggerak harus diuji sebelum kedatangan dan keberangkatan dari pelabuhan untuk memastikan keandalan operasional."
    },
    {
        id: 12,
        question: "Bilge atau air got dipompa ke laut menggunakan …",
        options: ["Oil mist detector", "Purifier", "Oily Water Separator", "Oil Discharge Monitoring"],
        correct: 2,
        analysis: "Oily Water Separator (OWS) adalah peralatan yang digunakan untuk memisahkan minyak dari air bilge sebelum dibuang ke laut sesuai standar MARPOL."
    },
    {
        id: 13,
        question: "Tangki yang mempunyai fungsi untuk mencegah air masuk ke bagian dalam kapal apabila kapal kandas disebut …",
        options: ["Segregated Tank", "Slop tank", "Double Bottom", "Ballast tank"],
        correct: 2,
        analysis: "Double Bottom adalah konstruksi dasar ganda kapal yang berfungsi sebagai perlindungan untuk mencegah air masuk ke dalam kapal jika terjadi kerusakan pada lambung bawah."
    },
    {
        id: 14,
        question: "Isyarat suling atau bel satu pendek dan satu panjang secara terus-menerus dapat diartikan …",
        options: ["Abandon ship", "Fire", "Man overboard", "Blackout"],
        correct: 2,
        analysis: "Isyarat satu pendek dan satu panjang secara terus-menerus merupakan sinyal untuk 'Man overboard' (orang jatuh ke laut)."
    },
    {
        id: 15,
        question: "Isyarat melalui bel atau suling kapal sebanyak 7 (tujuh) pendek dan satu panjang secara terus menerus dapat diartikan …",
        options: ["Abandon ship", "Blackout", "Fire", "Man overboard"],
        correct: 0,
        analysis: "Isyarat 7 pendek dan 1 panjang secara terus-menerus adalah sinyal untuk 'Abandon ship' (meninggalkan kapal) sesuai standar SOLAS."
    },
    {
        id: 16,
        question: "Lubang /terowongan jalan dikapal yang berfungsi saat akan menyelamatkan diri dalam kondisi darurat disebut …",
        options: ["Emergency exit door", "Emergency Way", "Escape route", "Pannel"],
        correct: 2,
        analysis: "Escape route adalah jalur evakuasi atau rute penyelamatan yang dirancang khusus untuk digunakan dalam kondisi darurat di kapal."
    },
    {
        id: 17,
        question: "Pada saat pengoperasian kapal, dinas jaga terbagi menjadi …",
        options: [
            "Jaga Pelabuhan dan jaga khusus",
            "Jaga darurat dan jaga khusus", 
            "Jaga khusus dan jaga laut",
            "Jaga Pelabuhan dan jaga laut"
        ],
        correct: 3,
        analysis: "Dalam operasional kapal, dinas jaga utama terbagi menjadi dua: Jaga Pelabuhan (saat kapal di pelabuhan) dan Jaga Laut (saat kapal berlayar)."
    },
    {
        id: 18,
        question: "Apabila mendekati pergantian waktu serah terima jaga, maka kelompok pengganti harus berada dikamar mesin dengan ketentuan …",
        options: [
            "30 menit sebelum jam jaga dimulai",
            "Pada saat jam jaga dimulai",
            "15 menit sebelum jam jaga dimulai", 
            "5 menit setelah jam jaga dimulai"
        ],
        correct: 2,
        analysis: "Sesuai prosedur standar, regu pengganti harus berada di kamar mesin minimal 15 menit sebelum jam jaga dimulai untuk proses serah terima yang proper."
    },
    {
        id: 19,
        question: "Mengacu pada peraturan internasional, pembagian personil dinas jaga pada saat dinas jaga laut terbagi dalam …",
        options: ["2 kelompok dinas jaga", "1 kelompok dinas jaga", "4 kelompok dinas jaga", "3 kelompok dinas jaga"],
        correct: 3,
        analysis: "Sesuai peraturan STCW, dinas jaga laut dibagi dalam 3 kelompok dengan sistem 4 jam jaga, yaitu: 00-04 & 12-16, 04-08 & 16-20, 08-12 & 20-24."
    },
    {
        id: 20,
        question: "Menutup aliran pendingin pada saat mesin selesai beroperasi adalah suatu Tindakan…",
        options: ["Disyaratkan", "Yang dilarang", "Biasa biasa saja", "Yang membahayakan"],
        correct: 1,
        analysis: "Menutup aliran pendingin saat mesin selesai beroperasi adalah tindakan yang dilarang karena dapat menyebabkan overheating dan kerusakan mesin."
    },
    {
        id: 21,
        question: "Mengecek tekanan dan suhu minyak pelumas, Bahan bakar dan pendingin adalah Langkah yang dilakukan pada saat …",
        options: [
            "Mesin telah beroperasi",
            "Mesin sedang beroperasi", 
            "Mesin akan beroperasi",
            "Mesin selesai beroperasi"
        ],
        correct: 2,
        analysis: "Pengecekan tekanan dan suhu sistem pelumas, bahan bakar, dan pendingin harus dilakukan sebelum mesin beroperasi sebagai bagian dari prosedur pre-start."
    },
    {
        id: 22,
        question: "Memeriksa semua komponen mesin sebelum dioperasikan adalah Langkah yang dilakukan pada saat …",
        options: [
            "Akan mematikan mesin",
            "Mengoperasikan mesin",
            "Mematikan mesin", 
            "Persiapan yang dilakukan pada saat akan mengoperasikan mesin"
        ],
        correct: 3,
        analysis: "Pemeriksaan semua komponen mesin merupakan bagian dari persiapan (preparation) sebelum mengoperasikan mesin untuk memastikan kondisi mesin siap dan aman."
    },
    {
        id: 23,
        question: "Seorang Perwira Mesin (Masinis Dua) untuk menjadi Masinis I (Masinis Satu) maka diharuskan berlayar pada kapal yang memiliki tenaga pendorong sebesar …",
        options: [
            "Antara 750-3000 KW, dan minimal berlayar selama 24 bulan",
            "Antara 750-3000 KW, dan minimal berlayar selama 12 bulan",
            "Antara 750-3000 KW, dan minimal berlayar selama 18 bulan",
            "Antara 750-2500 KW, dan minimal berlayar selama 12 bulan"
        ],
        correct: 2,
        analysis: "Sesuai persyaratan STCW, untuk naik dari Masinis II ke Masinis I diperlukan pengalaman berlayar pada kapal 750-3000 KW selama minimal 18 bulan."
    },
    {
        id: 24,
        question: "Persyaratan untuk menjadi Kepala Kamar Mesin dan memperoleh sertifikat adalah …",
        options: [
            "Berlayar pada kapal yang mempunyai tenaga penggerak sebesar 5000 KW",
            "Berlayar pada kapal yang mempunyai tenaga penggerak sebesar 2500 KW",
            "Berlayar pada kapal yang mempunyai tenaga penggerak sebesar 4000 KW",
            "Berlayar pada kapal yang mempunyai tenaga penggerak sebesar 3000 KW"
        ],
        correct: 3,
        analysis: "Untuk menjadi Chief Engineer, diperlukan pengalaman berlayar pada kapal dengan tenaga penggerak minimal 3000 KW sesuai persyaratan sertifikasi STCW."
    },
    {
        id: 25,
        question: "Apa maksud dan tujuan dari pemberian warna pipa?",
        options: [
            "Agar kamar mesin lebih terlihat rapi dan cerah",
            "Sebagai dasar permintaan amprahan cat kepada kantor",
            "Untuk menutupi karat yang timbul di permukaan pipa",
            "Karena warna pipa mempunyai arti dan maksud tertentu sehingga mempermudah masinis dalam bekerja"
        ],
        correct: 3,
        analysis: "Sistem kode warna pipa bertujuan untuk identifikasi cepat jenis fluida yang mengalir dalam pipa, sehingga mempermudah masinis dalam operasional dan maintenance."
    },
    {
        id: 26,
        question: "Persyaratan untuk menjadi perwira dinas jaga mesin diatur dalam …",
        options: [
            "Section A-VI/2 Kode STCW",
            "Section A-V/2 Kode STCW", 
            "Section A-IV/1 Kode STCW",
            "Section A-III/1 Kode STCW"
        ],
        correct: 3,
        analysis: "Persyaratan untuk menjadi perwira dinas jaga mesin diatur dalam Section A-III/1 Kode STCW yang mengatur kompetensi engineer officer."
    },
    {
        id: 27,
        question: "Semua kegiatan yang dilakukan pada saat melakukan dinas jaga mesin dicatat dalam satu buku yang disebut …",
        options: [
            "Buku jurnal mesin",
            "Buku olah gerak mesin",
            "Buku catatan mesin",
            "Buku harian mesin"
        ],
        correct: 0,
        analysis: "Engine Log Book atau Buku Jurnal Mesin adalah dokumen resmi untuk mencatat semua kegiatan, parameter operasional, dan kejadian selama dinas jaga mesin."
    },
    {
        id: 28,
        question: "Serah terima tugas jaga mesin dilakukan pada waktu",
        options: [
            "Jam jaga mesin berakhir",
            "Beberapa saat sebelum jam jaga berakhir",
            "Jam jaga dinas dimulai",
            "Sedang berlangsung jam jaga dinas"
        ],
        correct: 1,
        analysis: "Serah terima jaga dilakukan beberapa saat sebelum jam jaga berakhir untuk memberikan waktu yang cukup bagi regu pengganti memahami kondisi terkini."
    },
    {
        id: 29,
        question: "Dalam komposisi dinas jaga mesin, seorang perwira mesin bertanggung jawab kepada",
        options: [
            "Designated Person Area",
            "Nakhoda",
            "Ship Security Officer", 
            "Kepala Kamar Mesin"
        ],
        correct: 3,
        analysis: "Dalam hierarki kapal, perwira mesin bertanggung jawab langsung kepada Kepala Kamar Mesin (Chief Engineer) sebagai atasan langsung di departemen mesin."
    },
    {
        id: 30,
        question: "Pelaksanaan dinas jaga mesin dalam satu hari berjumlah",
        options: ["10 jam", "16 Jam", "12 jam", "8 jam"],
        correct: 2,
        analysis: "Dinas jaga mesin dilaksanakan 24 jam sehari dengan sistem 3 shift @ 4 jam, namun total jam kerja efektif per orang adalah 8 jam (2 shift) dalam sehari."
    },
    {
        id: 31,
        question: "Komposisi tugas jaga harus memadai untuk menjamin pengoperasian mesin secara aman adalah merupakan salah satu poin yang terdapat didalam",
        options: [
            "Pengaturan dinas jaga mesin",
            "Persyaratan dinas jaga mesin",
            "Tata cara dinas jaga mesin",
            "Ketentuan dinas jaga mesin"
        ],
        correct: 1,
        analysis: "Persyaratan dinas jaga mesin mencakup komposisi yang memadai untuk menjamin operasi yang aman sesuai standar STCW."
    },
    {
        id: 32,
        question: "Personil yang bertugas menjalankan dinas jaga mesin, menurut bab VIII Section A STCW 1995 adalah",
        options: [
            "Harus dalam keadaan segar dan fitness",
            "Harus berada dalam keadaaan segar",
            "Harus dalam keadaan bugar",
            "Harus dalam keadaan segar dan bugar"
        ],
        correct: 3,
        analysis: "Sesuai STCW Chapter VIII Section A, personil dinas jaga harus dalam keadaan segar dan bugar (alert and fit) untuk menjalankan tugas dengan aman."
    },
    {
        id: 33,
        question: "Personil yang bertanggung jawab dalam melaksanakan dinas jaga diruang mesin untuk melaksanakan kegiatan pengoperasian, pemeliharaan dan perbaikan peralatan mesin selama melaksanakan dinas jaga disebut",
        options: [
            "Perwira Jaga mesin",
            "Teknisi Mesin",
            "Pelumas Mesin",
            "Kepala Kamar Mesin"
        ],
        correct: 0,
        analysis: "Perwira Jaga Mesin (Engine Watch Officer) adalah personil yang bertanggung jawab atas operasional, maintenance, dan repair selama periode jaga."
    },
    {
        id: 34,
        question: "Seseorang atau sekelompok personil tugas jaga atau suatu periode tanggung jawab seorang perwira selama kehadirannya di kamar mesin merupakan pengertian dari …",
        options: [
            "Dinas Jaga Mesin",
            "Dinas Jaga",
            "Jaga Mesin", 
            "Tugas Jaga mesin"
        ],
        correct: 0,
        analysis: "Dinas Jaga Mesin adalah definisi formal untuk periode tanggung jawab perwira atau kelompok personil selama bertugas di kamar mesin."
    },
    {
        id: 35,
        question: "Dibawah ini yang bukan bagian dari 3 kondisi dinas jaga adalah",
        options: [
            "Dinas jaga Labuh",
            "Dinas jaga Dock",
            "Dinas jaga Laut",
            "Dinas jaga Pelabuhan"
        ],
        correct: 1,
        analysis: "Tiga kondisi dinas jaga adalah: Jaga Laut, Jaga Pelabuhan, dan Jaga Labuh. Jaga Dock bukan termasuk dalam klasifikasi standar dinas jaga."
    },
    {
        id: 36,
        question: "Peraturan yang mengatur pelaksanaan dinas jaga diatas kapal adalah",
        options: [
            "ENGINE RESOURCE MANAGEMENT",
            "SOLAS",
            "MARPOL",
            "STCW 1978"
        ],
        correct: 3,
        analysis: "STCW 1978 (Standards of Training, Certification and Watchkeeping) adalah konvensi internasional yang mengatur pelaksanaan dinas jaga di kapal."
    },
    {
        id: 37,
        question: "Pengetahuan yang harus dimiliki oleh setiap anggota tugas jaga mesin, kecuali …",
        options: [
            "Kesiapan fisik dan mental",
            "Pengetahuan dan ketrampilan sesuai tanggung jawab",
            "Pengaturan dan kelengkapan dalam menjalankan tugas",
            "Kurang cakap dalam menyampaikan informasi"
        ],
        correct: 3,
        analysis: "Kurang cakap dalam menyampaikan informasi bukan persyaratan yang harus dimiliki, justru sebaliknya - kemampuan komunikasi yang baik sangat diperlukan."
    },
    {
        id: 38,
        question: "Dinas jaga untuk Masinis 2 adalah …",
        options: [
            "Jam 6 – 10 dan 22 – 02",
            "Jam 08 – 12 dan 20 – 24",
            "Jam 16 – 20 dan 04 – 08",
            "Jam 00 – 04 dan 12 – 16"
        ],
        correct: 3,
        analysis: "Masinis 2 (Second Engineer) biasanya bertugas pada jam 00-04 dan 12-16 dalam sistem pembagian jaga 4 jam."
    },
    {
        id: 39,
        question: "Dinas jaga untuk Masinis 1 adalah",
        options: [
            "Jam 08 – 12 dan 20 – 24",
            "Jam 6 – 10 dan 22 – 02",
            "Jam 00 – 04 dan 12 – 16",
            "Jam 16 – 20 dan 04 – 08"
        ],
        correct: 0,
        analysis: "Masinis 1 (First Engineer) biasanya bertugas pada jam 08-12 dan 20-24 dalam sistem pembagian jaga standar."
    },
    {
        id: 40,
        question: "Dinas jaga untuk Masinis 3 adalah",
        options: [
            "Jam 00 – 04 dan 12 – 16",
            "Jam 08 – 12 dan 20 – 24",
            "Jam 16 – 20 dan 04 – 08",
            "Jam 6 – 10 dan 22 – 02"
        ],
        correct: 2,
        analysis: "Masinis 3 (Third Engineer) biasanya bertugas pada jam 04-08 dan 16-20 dalam sistem pembagian jaga standar."
    },
    {
        id: 41,
        question: "Perwira tugas jaga mesin harus menjamin bahwa :",
        options: [
            "Semua jawaban benar",
            "Langkah untuk mencegah pencemaran laut oleh kapal harus dipatuhi dan dilakukan",
            "Pemeriksaan secara berkala terhadap mesin penggerak dan cadangan",
            "Suatu tugas jaga mesin yang yang efesien"
        ],
        correct: 0,
        analysis: "Perwira jaga mesin harus memastikan semua aspek: efisiensi operasi, pemeriksaan berkala, dan kepatuhan terhadap peraturan pencegahan pencemaran laut."
    },
    {
        id: 42,
        question: "Hal hal yang perlu dicatat dalam tugas jaga di kamar mesin, kecuali",
        options: [
            "Generator operation",
            "Kondisi kesehatan Duty Engineer",
            "Turbocharge temperature",
            "Main Engine condition"
        ],
        correct: 1,
        analysis: "Kondisi kesehatan Duty Engineer bukan parameter operasional yang dicatat dalam log book mesin. Yang dicatat adalah parameter teknis operasional."
    },
    {
        id: 43,
        question: "Jurnal jaga mesin yang telah diisi lengkap harus ditanda tangani",
        options: [
            "Duty Officer",
            "Fourth Engineer",
            "Second Engineer",
            "Duty Engineer"
        ],
        correct: 3,
        analysis: "Engine Log Book harus ditandatangani oleh Duty Engineer yang bertugas sebagai bentuk pertanggungjawaban atas periode jaga tersebut."
    },
    {
        id: 44,
        question: "Keadaan darurat kapal meliputi, kecuali",
        options: [
            "Kapal berada pada cuaca buruk",
            "Kapal bunker",
            "Kapal kandas",
            "Kapal terbakar"
        ],
        correct: 1,
        analysis: "Kapal bunker (pengisian bahan bakar) adalah operasi normal, bukan keadaan darurat. Keadaan darurat meliputi cuaca buruk, kandas, dan kebakaran."
    },
    {
        id: 45,
        question: "Bagaimana isyarat atau tanda keadaan kebakaran pada saat melaksanakan tugas dinas jaga yang di perintahkan Nakhoda.",
        options: [
            "pendek secara terus menerus",
            "7 tiup pendek di ikuti 1 tiup panjang",
            "1 tiup panjang di ikuti 7 pendek",
            "3 tiup pendek 3 tiup panjang",
            "1 tiup pendek dikuti 1tiup panjang"
        ],
        correct: 1,
        analysis: "Isyarat kebakaran adalah 7 tiup pendek diikuti 1 tiup panjang secara terus-menerus sesuai standar SOLAS."
    },
    {
        id: 46,
        question: "Bagaimana isyarat atau tanda keadaan Darurat pada saat melaksanakan tugas dinas jaga yang di perintahkan Nakhoda.",
        options: [
            "7 tiup pendek di ikuti 1 tiup panjang",
            "3 tiup pendek 3 tiup panjang",
            "pendek secara terus menerus",
            "1 tiup panjang di ikuti 7 pendek",
            "1 tiup pendek dikuti 1tiup panjang"
        ],
        correct: 0,
        analysis: "Isyarat keadaan darurat umum adalah 7 tiup pendek diikuti 1 tiup panjang, sama dengan isyarat kebakaran karena kebakaran adalah salah satu jenis darurat."
    },
    {
        id: 47,
        question: "Bagaimana isyarat atau tanda meninggalkan kapal atau Abandon ship pada saat melaksanakan tugas dinas jaga yang di perintahkan Nakhoda",
        options: [
            "3 tiup pendek 3 tiup panjang",
            "1 tiup pendek dikuti 1tiup panjang",
            "1 panjang 7 pendek",
            "pendek secara terus menerus",
            "7 tiup pendek di ikuti 1 tiup panjang"
        ],
        correct: 4,
        analysis: "Isyarat abandon ship adalah 7 tiup pendek diikuti 1 tiup panjang secara terus-menerus sesuai standar SOLAS."
    },
    {
        id: 48,
        question: "Pada saat melaksanakan tugas dinas jaga tiba tiba ada perintah OHN kapal akan Tiba salah satunya mempersiapkan memararel Generator,bagaimana cara memararel generator untuk pelaksanaan OHN tersebut diantarnya adalah",
        options: [
            "Freqwensi tidak boleh lebih dari ketentuan freqwensi missal 50 Hz",
            "Valtage,RPM,HZ harus sama",
            "pengurangan voltage yang terpakai",
            "bahan bakar pada tanki harian harus penuh",
            "Pengurangan RPM pada salah satu Mesin yang akan di pararel"
        ],
        correct: 1,
        analysis: "Untuk meparalel generator, parameter Voltage, RPM, dan Frequency (Hz) harus sama untuk mencegah kerusakan dan memastikan sinkronisasi yang sempurna."
    },
    {
        id: 49,
        question: "Bagaimana Prosedur Serah Terima Tugas Jaga Yang Benar ,kecuali",
        options: [
            "Sebelum serah terima jaga ,jaga lama harus melaporkan tugasnya kepada pengganti jaga dan meyakini laporan tersebut telah dimengerti dan melaksanakan tugas jaganya",
            "Jurnal jaga telah diisi lengkap dan ditanda tangani oleh petugas jaga lama sebagai pertanggung jawaban tugas jaga",
            "Jika pengganti jaga telah mengerti dan menerima tugas jaga yang akan dilanjutkan maka barulah regu jaga dapat meninggalkan kamar mesin",
            "Memberitahu posisi kapal dan kecepatan saat berlayar",
            "Regu pengganti jaga harus telah berada ditempat tugasnya (dikamar mesin) sedikitnya 15 menit sebelum serah terima jaga."
        ],
        correct: 3,
        analysis: "Memberitahu posisi kapal dan kecepatan adalah tanggung jawab deck department, bukan bagian dari prosedur serah terima jaga mesin."
    },
    {
        id: 50,
        question: "Tugas jaga yang dilakukan oleh awak kapal yang bersifat khuhsus yang dadlam peaksanaannya tidak lagi mengacu pada pembagian tugas dan jadual yang ditetapkan tetapi mengacu pada kegiatan yang sedang dilakukan,misalnya kapal perbaikan /perawatan di galangan kapal/dok",
        options: [
            "jaga pelabuhan",
            "jaga Rutin",
            "Jaga Laut",
            "Jaga Khusus"
        ],
        correct: 3,
        analysis: "Jaga Khusus adalah tugas jaga yang tidak mengikuti jadwal rutin tetapi disesuaikan dengan kegiatan khusus seperti perbaikan di dok atau galangan."
    },
    {
        id: 51,
        question: "Tugas jaga yang dilakukan oleh awak kapal pada saat kapal dalam keadaan darurat atau ketika dilakukan tindakan penyelamatan (badai/cuaca buruk kandas,terbakar,perbaikan dilaut/kapaltidak bertenaga,Untuk pengaturan bagian dan jadual yang ditetapkan tidak lagi menjadi acuan tugas awak kapal,tetapi bersifat tindakan penyelamatan",
        options: [
            "jaga Darurat",
            "jaga Rutin",
            "Jaga Khusus",
            "Jaga Laut",
            "jaga pelabuhan"
        ],
        correct: 0,
        analysis: "Jaga Darurat adalah tugas jaga yang dilakukan saat kapal dalam kondisi emergency yang mengutamakan tindakan penyelamatan."
    },
    {
        id: 52,
        question: "Tugas jaga yang dilaksanakan ketika kapal sedang sandar ataupun berlabuh jangkar apapun tujuannya bongkar muat atau perbaikan dan dilaksanakan dengan prinsip jaga 24 jam secara bergantian ,Hal ini bertujuan agar awak kapal dapat diatur bergantian pesiar/meninggalkan kapal sehingga jaga pelabuhan efektif dilakukan penuh 24 jam",
        options: [
            "jaga pelabuhan",
            "jaga Darurat",
            "Jaga Laut",
            "Jaga Khusus",
            "jaga Rutin"
        ],
        correct: 0,
        analysis: "Jaga Pelabuhan adalah tugas jaga saat kapal sandar atau berlabuh dengan sistem 24 jam bergantian untuk memungkinkan crew beristirahat."
    },
    {
        id: 53,
        question: "Tugas jaga yg dilakukan oleh awak kapal yg bersifat rutin baik dilaut maupun dipelabuhan sesuai pembagian tugas dan jadwal yg ditetapkan didalam pengoperasian kapal.",
        options: [
            "Jaga Laut",
            "jaga pelabuhan",
            "jaga Darurat",
            "Jaga Khusus",
            "jaga Rutin"
        ],
        correct: 4,
        analysis: "Jaga Rutin adalah tugas jaga yang dilakukan sesuai jadwal tetap baik di laut maupun pelabuhan sebagai bagian operasi normal kapal."
    },
    {
        id: 54,
        question: "Tugas jaga yang dilaksanakan agar pengopeasian permesinan selama berlayar dapat di laksanakan dengan lancar dan aman,tugas tersebut dilaksanakan bergantian setiap 4 jam sekali i,yaitu dinamakan",
        options: [
            "jaga Rutin",
            "Jaga Khusus",
            "jaga darurat",
            "jaga pelabuhan",
            "Jaga Laut"
        ],
        correct: 4,
        analysis: "Jaga Laut adalah tugas jaga selama kapal berlayar dengan sistem bergantian setiap 4 jam untuk menjamin operasi mesin yang aman dan lancar."
    },
    {
        id: 55,
        question: "Untuk Menjaga tinggi draft dan posisi kapal agar tetap aman,serta system stabilitas kapal pada saat berlayar atau di pelabuhan tangki yang di pergunakan adalah",
        options: [
            "BALLAST TANK",
            "BILGES TANK",
            "SLOP TANK",
            "DASAR BERGANDA",
            "SLUDGE TANK"
        ],
        correct: 0,
        analysis: "Ballast Tank digunakan untuk mengatur draft, trim, dan stabilitas kapal dengan mengisi atau mengosongkan air ballast sesuai kebutuhan."
    },
    {
        id: 56,
        question: "Tanki yang di pergunakan untuk mencegah air masuk kebagian dalam kapal yg disebabkan kapal kandas dll",
        options: [
            "BALLAST TANK",
            "BILGES TANK",
            "SLOP TANK",
            "SLUDGE TANK",
            "DASAR BERGANDA"
        ],
        correct: 4,
        analysis: "Dasar Berganda (Double Bottom) adalah konstruksi perlindungan untuk mencegah air masuk ke dalam kapal jika terjadi kerusakan lambung akibat kandas."
    },
    {
        id: 57,
        question: "Pada saat melaksanakan dinas jaga tiba tiba di ketahui air got kamar mesin penuh mendekati Roda Gila Main Engine maka pesawat di pergunakan untuk membuang air got tersebut adalah",
        options: [
            "OWS",
            "Fresh Water Generator",
            "Sewage Pump",
            "Purifier",
            "Ballast Pump"
        ],
        correct: 4,
        analysis: "Ballast Pump dapat digunakan sebagai emergency bilge pump untuk membuang air got yang berlebihan di kamar mesin saat pompa bilge utama tidak tersedia."
    },
    {
        id: 58,
        question: "Tanki yg dirancang khusus dan di pergunakan untuk menampung campuran yg mengandung minyak seperti sisa�sisa pembersihan tanki bahan bakar,muatan 7 buangan dari pencucian tanki",
        options: [
            "BALLAST TANK",
            "DASAR BERGANDA",
            "BILGES TANK",
            "SLOP TANK",
            "SLUDGE TANK"
        ],
        correct: 3,
        analysis: "Slop Tank adalah tangki khusus untuk menampung campuran berminyak dari sisa pembersihan tangki, pencucian, dan waste yang mengandung minyak."
    },
    {
        id: 59,
        question: "Pengaturan tugas jaga di kapal pelaksanaannya mengacu pada peraturan berdasarkan ketentuan sebagi berikut",
        options: [
            "Peraturan yang berlaku pada masing masing negara",
            "Amandemen manila 2010",
            "STCW 1978 Amandemen 1995 bab VIII",
            "Semua jawaban benar SOLAS 74/78"
        ],
        correct: 2,
        analysis: "Pengaturan tugas jaga di kapal mengacu pada STCW 1978 Amandemen 1995 Chapter VIII yang mengatur watchkeeping standards."
    },
    {
        id: 60,
        question: "Persiapan apa saja yang harus dilakukan padasaat kapal akan berangkat atau kapal tiba di pelabuhan,diantaranya adalah",
        options: [
            "Menjalankan Emergency fire pump",
            "Menjalankan Pompa ballast",
            "Menjalankan Kemudi darurat",
            "Menjalankan Boiler bila kapal menggunakan boiler",
            "Menyiapkan dan memararel generator unutk menambah power Electrik."
        ],
        correct: 4,
        analysis: "Saat arrival/departure, persiapan utama adalah memararel generator untuk menambah daya listrik yang dibutuhkan untuk manuver dan operasi pelabuhan."
    },
    {
        id: 61,
        question: "Yang harus diisi pada buku harian mesin adalah :kecuali",
        options: [
            "Pemakaian minyak lumas",
            "Jumlah Muatan",
            "Temperatur-temperatur permesinan dan tekanan-tekanan.",
            "Pemakaian bahan bakar",
            "Laporan maintenance"
        ],
        correct: 1,
        analysis: "Jumlah muatan bukan tanggung jawab engine department dan tidak dicatat dalam engine log book. Itu adalah tanggung jawab deck department."
    },
    {
        id: 62,
        question: "Jelaskan tugas dan tanggung jawab perwira jaga Mesin saat kapal berlabuh,kecuali",
        options: [
            "Melaksanakan pelatihan roll sekoci dan Roll kebakaran",
            "Suatu tugas jaga mesin yg efesien selalu dilaksanakan",
            "Mesin induk dan motor Bantu dijaga tetap siap siaga sesuai dgn perintah dari anjungan.",
            "Semua system pengendalian kebakaran dan pemadaman selalu siap.",
            "Pemeriksaan secara berkala selalu dilaksanakan terhadap seluruh mesin penggerak ME dan AE"
        ],
        correct: 0,
        analysis: "Pelatihan roll sekoci dan roll kebakaran adalah tanggung jawab deck department dan safety officer, bukan perwira jaga mesin."
    },
    {
        id: 63,
        question: "Jelaskan apa yang harus disiapkan oleh perwira jaga mesin setelah menerima order perintah O.H.N. Kecuali",
        options: [
            "Mengisi botol angin sampai pada tekanan masimum",
            "Menjalankan pompa oil standby (saat manouver)",
            "Menyiapkan electric power untuk manouver yaitu menjalankan generator pararel",
            "menunggu Pilot naik Kapal",
            "Mengadakan test telegraph dengan anjungan"
        ],
        correct: 3,
        analysis: "Menunggu pilot naik kapal adalah tanggung jawab deck department, bukan persiapan yang dilakukan perwira jaga mesin untuk O.H.N."
    },
    {
        id: 64,
        question: "Apa yang harus dilakukan pada saat dinas jaga, berikan beberapa prosedur dan aturan pada saat melakukan dinas jaga ,adalah",
        options: [
            "menonton TV di ruang pewira",
            "Tidak perlu dilakukan pemeriksaan cukup melihat di LOG BooK kamar mesin .",
            "Melakukn pengawasan terhadap jalannya permesinan sesuai SOP yang ada di atas kapal",
            "Duduk duduk di Engine Control Room",
            "Duduk di Anjungan"
        ],
        correct: 2,
        analysis: "Saat dinas jaga, yang harus dilakukan adalah melakukan pengawasan aktif terhadap jalannya permesinan sesuai SOP yang berlaku di kapal."
    },
    {
        id: 65,
        question: "Sebutkan jam Dinas jaga Masinis I",
        options: [
            "04.00 – 08,00 dan 16.00 – 20.00",
            "12.00 – 16,00 dan 24.00 – 04.00",
            "12.00- 18.00 dan 06.00 – 12.00",
            "08.00 – 12.00 dan 20.00 – 24.00",
            "18,00 – 24.00 dan 00.00- 06.00"
        ],
        correct: 3,
        analysis: "Masinis I (First Engineer) bertugas pada jam 08.00-12.00 dan 20.00-24.00 dalam sistem pembagian jaga standar 4 jam."
    },
    {
        id: 66,
        question: "Sebutkan bagian-bagian apa saja yang perlu diperhatikan pada saat melaksanan dinas jaga",
        options: [
            "Memeriksa kondisi bahan bakar di tanki harian yang di pakai saat pergantian jaga",
            "jawaban a,b,c benar",
            "Memeriksa temperatur ,Tekanan ,adanya kebocoran pada saat pesawat sedang beroperasi.",
            "memeriksa Got kamar mesin",
            "memeriksa Got kamar mesin"
        ],
        correct: 1,
        analysis: "Semua aspek tersebut (bahan bakar di tanki harian, temperatur/tekanan/kebocoran, dan got kamar mesin) perlu diperhatikan saat dinas jaga."
    },
    {
        id: 67,
        question: "Sebutkan Tugas Tugas Masinsis I di atas kapal",
        options: [
            "mengepalai crew /perwira mesin dan bertanggung jawab terhadap mesin induk.",
            "Bertugas untuk mengatur oiler dan bertanggung jawab terhadap permesinan Bantu.",
            "semua jawaban benar",
            "Bertugas untuk mengatur oilr dan mandor mesin dan bertnggung jawab terhadap semua pompa-pompa yg ada siatas kapal termasuk winck dan mesin jangkar dan compressor",
            "mengatur semua crew dan perwira mesin. Tanggung jawabnya : atas semua peralatan yang ada dikamar mesin dan semua crew di engine departemen."
        ],
        correct: 0,
        analysis: "Masinis I (First Engineer) bertugas mengepalai crew/perwira mesin dan bertanggung jawab khusus terhadap mesin induk (main engine)."
    },
    {
        id: 68,
        question: "Sebutkan tugas tugas selaku Kepala kamar mesin (Chief Engineer) di atas kapal.",
        options: [
            "semua jawaban benar",
            "Bertugas untuk mengatur oilr dan mandor mesin dan bertnggung jawab terhadap semua pompa-pompa yg ada siatas kapal termasuk winck dan mesin jangkar dan compressor",
            "mengatur semua crew dan perwira mesin. Tanggung jawabnya : atas semua peralatan yang ada dikamar mesin dan semua crew di engine departemen.",
            "Bertugas untuk mengatur oiler dan bertanggung jawab terhadap permesinan Bantu.",
            "mengepalai crew /perwira mesin dan bertanggung jawab terhadap mesin induk."
        ],
        correct: 2,
        analysis: "Chief Engineer mengatur semua crew dan perwira mesin serta bertanggung jawab atas semua peralatan di kamar mesin dan seluruh crew engine department."
    },
    {
        id: 69,
        question: "Tugas jaga khusus adalah",
        options: [
            "tugas jaga yang dilakukan pada saat kapal sedang kondisi darurat",
            "tugas jaga yang dilakukan pada saat kapal sedang bongkar muat",
            "tugas jaga yang dilakukan pada saat kapal sedang dalam perbaikan",
            "tugas jaga yang dilakukan pada saat kapal dalam perbaikan / perawatan (dock) dan pelaksanaannya tidak mengacu pada pembagian tugas dan jadwal yang ditetapkan"
        ],
        correct: 3,
        analysis: "Tugas jaga khusus dilakukan saat kapal dalam perbaikan/perawatan (dock) dengan jadwal yang tidak mengacu pada pembagian tugas normal."
    },
    {
        id: 70,
        question: "Tugas jaga pelabuhan adalah",
        options: [
            "tugas jaga yang dilakukan pada saat kapal sedang dalam keadaan darurat",
            "tugas jaga yang dilakukan pada saat kapal sedang docking (perbaikan)",
            "tugas jaga yang dilakukan pada saat kapal sedang berlabuh jangkar",
            "tugas jaga yang dilakukan pada saat kapal sedang berada dipelabuhan baik sandar maupun berlabuh jangkar"
        ],
        correct: 3,
        analysis: "Tugas jaga pelabuhan dilakukan saat kapal berada di pelabuhan, baik dalam kondisi sandar maupun berlabuh jangkar."
    },
    {
        id: 71,
        question: "Tugas jaga laut adalah :",
        options: [
            "tugas jaga yang dilakukan pada saat kapal sedang bongkar muat",
            "tugas jaga yang dilakukan pada saat kapal sedang berlayar atau bernavigasi",
            "tugas jaga yang dilakukan pada saat kapal sedang berlabuh/sandar dipelabuhan",
            "tugas jaga yang dilakukan pada saat kapal sedang docking (perbaikan)"
        ],
        correct: 1,
        analysis: "Tugas jaga laut adalah tugas jaga yang dilakukan saat kapal sedang berlayar atau bernavigasi di laut lepas."
    },
    {
        id: 72,
        question: "Jurnal jaga mesin yang telah diisi lengkap harus ditanda tangani oleh :",
        options: [
            "juru minyak dan masih jaga",
            "perwira jaga deck",
            "perwira jaga mesin",
            "perwira jaga mesin",
            "seluruh petugas jaga mesin"
        ],
        correct: 2,
        analysis: "Engine log book yang telah diisi lengkap harus ditandatangani oleh perwira jaga mesin sebagai penanggung jawab periode jaga tersebut."
    },
    {
        id: 73,
        question: "Pada waktu serah terima jaga mesin, regu pengganti harus berada dikamar mesin minimal :",
        options: [
            "10 menit",
            "30 menit sebelum dinas jaga",
            "15 menit",
            "5 menit"
        ],
        correct: 2,
        analysis: "Regu pengganti harus berada di kamar mesin minimal 15 menit sebelum serah terima jaga untuk memahami kondisi terkini dan melakukan handover yang proper."
    },
    {
        id: 74,
        question: "Yang harus dicatat pada LOG BOOK pada waktu dinas jaga mesin adalah tekanan dari",
        options: [
            "lub oil, fuel oil, air pendingin, udara pejalan",
            "lub oil, fuel oil, air pendingin, uap ketel",
            "jawaban semua benar",
            "lub oil, fuel oil, air pendingin, udara bilas"
        ],
        correct: 2,
        analysis: "Semua parameter tekanan tersebut (lub oil, fuel oil, air pendingin, udara pejalan, uap ketel, udara bilas) harus dicatat dalam engine log book."
    },
    {
        id: 75,
        question: "Yang harus di catat pada LOG BOOK pada waktu dinas jaga mesin adalah SUHU dari:",
        options: [
            "udara pejalan, lub oil, fuel oil, air pendingin",
            "Gas buang,lub oil, fuel oil, gear box",
            "gas buang, lub oil, pompa, air pendingin",
            "Gas buang, lub oil, fuel oil, air pendingin"
        ],
        correct: 3,
        analysis: "Parameter suhu yang harus dicatat dalam log book adalah: gas buang, lub oil, fuel oil, dan air pendingin sebagai parameter operasional utama."
    },
    {
        id: 76,
        question: "Yang isinya mencakup antara lain :",
        options: [
            "⚬ pengetahuan dan keterampilan sesuai tanggung jawabnya ⚬ Kesiapan fisik dan mental ⚬ Pengetahuan dan kelengkapan dalam menjalankan tugas",
            "⚬ pengetahuan dan keterampilan sesuai tanggung jawabnya ⚬ Kesiapan fisik dan mental ⚬ Sosialisasi dalam berorganisasi",
            "⚬ pengetahuan dan keterampilan sesuai tanggung jawabnya ⚬ Melakukan kesiapan olah gerak kapal ⚬ Pengetahuan dan kelengkapan dalam menjalankan tugas",
            "⚬ mempunyai pengalaman kerja ⚬ Kesiapan fisik dan mental ⚬ Pengetahuan dan kelengkapan dalam menjalankan tugas"
        ],
        correct: 0,
        analysis: "Persyaratan petugas jaga mencakup: pengetahuan dan keterampilan sesuai tanggung jawab, kesiapan fisik dan mental, serta pengetahuan dan kelengkapan dalam menjalankan tugas."
    },
    {
        id: 77,
        question: "Persyaratan untuk keselamatan dinas jaga kamar mesin prinsip-prinsip tugas jaga pada umumnya berdasarkan :",
        options: [
            "SOLAS 1978 amandement STCW 1995",
            "SOLAS 1978 amandement STCW 1985",
            "SOLAS 1978 amandement STCW 2010",
            "SOLAS 1978 amandement STCW 2015"
        ],
        correct: 0,
        analysis: "Persyaratan keselamatan dinas jaga kamar mesin berdasarkan pada SOLAS 1978 dan STCW 1995 yang mengatur standar watchkeeping internasional."
    }
];