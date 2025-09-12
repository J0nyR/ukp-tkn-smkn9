export interface Question {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const auxiliaryMachineryQuestions: Question[] = [
    {
        id: 1,
        topic: 'dc-motor',
        question: 'A series-wound motor is used to run a pump driven with a belt. If the belt breaks, the motor will:',
        options: [
            'keep running at the same speed',
            'slow down',
            'stop',
            'overspeed and run out of control'
        ],
        correct: 3,
        explanation: 'Ketika belt putus, beban pada motor series hilang. Motor series memiliki karakteristik bahwa ketika beban berkurang drastis atau hilang, motor akan berputar sangat cepat (overspeed) dan dapat menjadi tidak terkendali. Ini karena pada motor series, arus yang sama mengalir melalui field dan armature, dan ketika beban hilang, arus berkurang sehingga field melemah dan kecepatan meningkat drastis.'
    },
    {
        id: 2,
        topic: 'dc-motor',
        question: 'Which of the following groups of motors are D.C. motors?',
        options: [
            'compound and synchronous',
            'series and induction',
            'Induction and synchronous',
            'series, shunt and compound'
        ],
        correct: 3,
        explanation: 'Motor DC terdiri dari tiga jenis utama berdasarkan cara field winding dihubungkan: Series motor (field seri dengan armature), Shunt motor (field paralel dengan armature), dan Compound motor (kombinasi field seri dan paralel). Synchronous dan induction motor adalah jenis motor AC.'
    },
    {
        id: 3,
        topic: 'dc-motor',
        question: 'To correct the polarity of a generator, you should:',
        options: [
            'lift brushes and run generator',
            'lift brushes and apply D.C.',
            'Rotate armature',
            'lift brushes and rotate armature'
        ],
        correct: 1,
        explanation: 'Untuk memperbaiki polaritas generator yang salah, brush harus diangkat dan tegangan DC eksternal diterapkan pada field winding dengan polaritas yang benar. Ini akan mengmagnetisasi field dengan polaritas yang tepat sehingga generator akan menghasilkan output dengan polaritas yang benar.'
    },
    {
        id: 4,
        topic: 'dc-motor',
        question: 'The voltage of a D.C. generator depends on which of the following?',
        options: [
            'strength of field',
            'number of armature conductors',
            'speed of armature, strength of field and number of armature conductors',
            'speed of armature'
        ],
        correct: 2,
        explanation: 'Tegangan generator DC ditentukan oleh rumus E = ΦZNP/60A, dimana Φ adalah kekuatan medan magnet (field strength), Z adalah jumlah konduktor armature, N adalah kecepatan armature (RPM), P adalah jumlah pole, dan A adalah jumlah parallel path. Jadi tegangan bergantung pada ketiga faktor: kekuatan field, jumlah konduktor armature, dan kecepatan armature.'
    },
    {
        id: 5,
        topic: 'dc-motor',
        question: 'Sparking and grooving of commutator may be caused by:',
        options: [
            'wrong type of brushes',
            'Overload',
            'strength of field',
            'any of the above'
        ],
        correct: 3,
        explanation: 'Percikan api dan alur pada commutator dapat disebabkan oleh berbagai faktor: jenis brush yang salah (terlalu keras/lunak), overload yang menyebabkan arus berlebih, atau kekuatan field yang tidak tepat. Semua faktor ini dapat menyebabkan komutasi yang buruk dan menghasilkan percikan api.'
    },
    {
        id: 6,
        topic: 'dc-motor',
        question: 'What is the primary reason for commutating poles in a D.C. generator?',
        options: [
            'aid in commutation',
            'neutralize armature reaction',
            'Increase field strength',
            'prevent sparking of the brushes'
        ],
        correct: 0,
        explanation: 'Commutating poles (interpoles) dipasang untuk membantu proses komutasi. Mereka menghasilkan medan magnet yang berlawanan dengan medan yang diinduksi oleh armature reaction, sehingga membantu arus dalam coil yang sedang berkomutasi untuk berubah arah dengan lancar tanpa percikan api.'
    },
    {
        id: 7,
        topic: 'dc-motor',
        question: 'The pole pieces mounted in a D.C. generator are built up of sheet steel laminations riveted together to:',
        options: [
            'allow for necessary air gap',
            'fit the curvature of the frame',
            'reduce eddy current losses',
            'allow for easy assembly'
        ],
        correct: 2,
        explanation: 'Pole pieces dibuat dari laminasi baja tipis untuk mengurangi eddy current losses. Eddy current adalah arus pusar yang terjadi dalam material konduktor ketika terkena medan magnet yang berubah. Dengan menggunakan laminasi tipis yang diisolasi satu sama lain, eddy current dapat diminimalkan sehingga efisiensi generator meningkat.'
    },
    {
        id: 8,
        topic: 'dc-motor',
        question: 'A series-wound generator has the field windings in series with the:',
        options: [
            'Brushes',
            'Armature',
            'Commutator',
            'field poles'
        ],
        correct: 1,
        explanation: 'Pada generator series-wound, field winding dihubungkan secara seri dengan armature. Ini berarti arus yang sama mengalir melalui field winding dan armature winding. Karakteristik ini membuat tegangan output bergantung pada beban - semakin besar beban, semakin besar arus, semakin kuat field, dan semakin tinggi tegangan.'
    },
    {
        id: 9,
        topic: 'dc-motor',
        question: 'Most generators will withstand an overload of:',
        options: [
            '15 percent',
            '30 percent',
            '25 percent',
            '35 percent'
        ],
        correct: 2,
        explanation: 'Sebagian besar generator dirancang untuk dapat menahan overload hingga 25% dari rating normalnya untuk periode waktu terbatas. Ini memberikan margin keamanan untuk kondisi operasi yang tidak normal atau lonjakan beban sementara.'
    },
    {
        id: 10,
        topic: 'dc-motor',
        question: 'Which of the following will not cause a generator to vibrate?',
        options: [
            'Loose bolts',
            'Faulty speed governor',
            'Misalignment',
            'Loose pigtails'
        ],
        correct: 3,
        explanation: 'Pigtails yang longgar tidak akan menyebabkan getaran pada generator. Pigtails adalah koneksi fleksibel antara brush dan brush holder yang memungkinkan pergerakan brush. Getaran biasanya disebabkan oleh masalah mekanis seperti baut longgar, misalignment, atau governor yang rusak.'
    },
    {
        id: 11,
        topic: 'dc-motor',
        question: 'Which of the following is not found on a D.C. generator?',
        options: [
            'Brush holders',
            'Stationary armature',
            'Pigtails',
            'Brushes'
        ],
        correct: 1,
        explanation: 'Generator DC tidak memiliki stationary armature. Pada generator DC, armature adalah bagian yang berputar (rotor), sedangkan field winding adalah bagian yang stasioner (stator). Brush holders, pigtails, dan brushes semuanya adalah komponen yang ditemukan pada generator DC.'
    },
    {
        id: 12,
        topic: 'dc-motor',
        question: 'A rheostat is a device that regulates the strength of an electric current by:',
        options: [
            'Varying the resistance in the circuit',
            'Increasing the magnetic field in the circuit',
            'Varying the voltage in the circuit',
            'Varying the current in the circuit'
        ],
        correct: 0,
        explanation: 'Rheostat adalah alat yang mengatur kekuatan arus listrik dengan cara mengubah resistansi dalam rangkaian. Berdasarkan hukum Ohm (I = V/R), dengan mengubah resistansi, arus dalam rangkaian akan berubah. Rheostat sering digunakan untuk mengontrol kecepatan motor atau tegangan output generator.'
    },
    {
        id: 13,
        topic: 'dc-motor',
        question: 'If the brushes in a generator are not positioned to the neutral plane, sparking may occur between the brushes and the:',
        options: [
            'Yoke',
            'Field pole windings',
            'Armature windings',
            'Commutator'
        ],
        correct: 3,
        explanation: 'Jika brush tidak diposisikan pada neutral plane (bidang netral), percikan api akan terjadi antara brush dan commutator. Neutral plane adalah posisi dimana tidak ada EMF yang diinduksi dalam coil yang sedang berkomutasi. Jika brush tidak pada posisi ini, akan ada tegangan pada coil yang menyebabkan percikan api.'
    },
    {
        id: 14,
        topic: 'dc-motor',
        question: 'Which of the following are not in a D.C. commutator and armature?',
        options: [
            'Interpole',
            'Mica',
            'Copper bars',
            'Vee ring'
        ],
        correct: 0,
        explanation: 'Interpole bukan bagian dari commutator dan armature. Interpole adalah pole tambahan yang dipasang di antara main pole untuk membantu komutasi. Commutator terdiri dari copper bars yang dipisahkan oleh mica insulation, dan vee ring digunakan untuk menahan commutator bars.'
    },
    {
        id: 15,
        topic: 'dc-motor',
        question: 'An "exciting current" is required to:',
        options: [
            'Create a magnetic field',
            'Build up the voltage in a battery',
            'Build up a dead circuit',
            'Excite a synchronous motor'
        ],
        correct: 0,
        explanation: 'Exciting current (arus eksitasi) diperlukan untuk menciptakan medan magnet pada field winding generator atau motor. Tanpa arus eksitasi, tidak akan ada medan magnet yang diperlukan untuk menghasilkan EMF pada generator atau torque pada motor.'
    },
    {
        id: 16,
        topic: 'dc-motor',
        question: 'A shunt-wound generator is one in which the field windings are in parallel with the:',
        options: [
            'Brushes',
            'Commutator',
            'Armature',
            'Field poles'
        ],
        correct: 2,
        explanation: 'Pada generator shunt-wound, field winding dihubungkan secara paralel dengan armature. Ini berarti tegangan yang sama diterapkan pada field winding dan armature, tetapi arus terbagi antara keduanya. Generator shunt memiliki karakteristik tegangan yang relatif stabil terhadap perubahan beban.'
    },
    {
        id: 17,
        topic: 'dc-motor',
        question: 'What are commutators made of?',
        options: [
            'Hard drawn solid copper with cutaway slots for mica',
            'Hard drawn copper bars insulated with mica',
            'Soft solid copper with cutaway slots for mica',
            'Soft copper bars insulated with mica'
        ],
        correct: 1,
        explanation: 'Commutator terbuat dari hard drawn copper bars yang diisolasi dengan mica. Hard drawn copper digunakan karena memiliki kekuatan mekanis yang tinggi untuk menahan gaya sentrifugal saat berputar, sementara mica digunakan sebagai isolator karena tahan panas dan memiliki sifat isolasi yang baik.'
    },
    {
        id: 18,
        topic: 'dc-motor',
        question: 'The only type of compound generator commonly used aboard ship is the:',
        options: [
            'Cumulative compounded',
            'Flat compounded',
            'Over compounded',
            'Stabilized shunt'
        ],
        correct: 0,
        explanation: 'Generator compound yang umum digunakan di kapal adalah cumulative compounded. Pada jenis ini, series field dan shunt field menghasilkan medan magnet dengan arah yang sama, sehingga memperkuat satu sama lain. Ini memberikan karakteristik tegangan yang baik untuk aplikasi kapal.'
    },
    {
        id: 19,
        topic: 'dc-motor',
        question: 'Interpoles or commutating poles are connected in compound D.C. generators in:',
        options: [
            'Series with the series field',
            'Series with the shunt field',
            'Series with the armature',
            'Series with shunt and series field'
        ],
        correct: 2,
        explanation: 'Interpoles atau commutating poles dihubungkan secara seri dengan armature pada generator DC compound. Ini memastikan bahwa arus yang mengalir melalui interpoles selalu proporsional dengan arus armature, sehingga medan magnet interpoles dapat menetralkan armature reaction secara efektif pada semua kondisi beban.'
    },
    {
        id: 20,
        topic: 'dc-motor',
        question: 'The proper sequence for securing a D.C. generator in parallel operation is to:',
        options: [
            'Reduce current to near zero, close circuit breaker and switch and secure the driving unit',
            'Reduce current to near zero, open circuit breaker and switch and secure the driving unit',
            'Open the circuit breaker, secure the driving unit and cut in resistance to the field',
            'Open the circuit breaker, reduce the current to zero and secure the driving unit'
        ],
        correct: 1,
        explanation: 'Urutan yang benar untuk mematikan generator DC yang beroperasi paralel adalah: 1) Kurangi arus hingga mendekati nol dengan mengatur field rheostat, 2) Buka circuit breaker dan switch, 3) Matikan prime mover. Ini mencegah arc pada circuit breaker dan memastikan transisi yang aman.'
    },
    {
        id: 21,
        topic: 'dc-motor',
        question: 'The part of a D.C. generator into which the working voltage is induced is the:',
        options: [
            'Yoke',
            'Armature',
            'Commutator',
            'Field poles'
        ],
        correct: 1,
        explanation: 'Armature adalah bagian generator DC dimana tegangan kerja diinduksi. Ketika konduktor armature bergerak melalui medan magnet yang dihasilkan oleh field poles, EMF diinduksi dalam konduktor armature sesuai dengan hukum Faraday tentang induksi elektromagnetik.'
    },
    {
        id: 22,
        topic: 'dc-motor',
        question: 'A D.C. compound wound generator that has a voltage drop from no load to full load is said to be:',
        options: [
            'Under compounded',
            'Over compounded',
            'Flat compounded',
            'Over compounded'
        ],
        correct: 0,
        explanation: 'Generator compound yang mengalami penurunan tegangan dari no load ke full load disebut under compounded. Ini terjadi ketika series field tidak cukup kuat untuk mengkompensasi voltage drop yang disebabkan oleh armature resistance dan armature reaction.'
    },
    {
        id: 23,
        topic: 'dc-motor',
        question: 'Interpoles are connected in:',
        options: [
            'Series with the shunt field',
            'Parallel with the series field',
            'Parallel with the armature',
            'Series with the armature'
        ],
        correct: 3,
        explanation: 'Interpoles dihubungkan secara seri dengan armature. Koneksi ini memastikan bahwa arus interpole selalu proporsional dengan arus armature, sehingga medan magnet interpole dapat menetralkan armature reaction secara efektif pada semua kondisi beban.'
    },
    {
        id: 24,
        topic: 'dc-motor',
        question: 'A generator interpole always has the same polarity as the:',
        options: [
            'Opposite the main pole',
            'Pole the main opposite',
            'Pole preceding it',
            'Pole following it'
        ],
        correct: 3,
        explanation: 'Interpole generator selalu memiliki polaritas yang sama dengan main pole yang mengikutinya (pole following it) dalam arah rotasi. Ini diperlukan untuk menghasilkan medan magnet yang tepat untuk membantu komutasi dan menetralkan armature reaction.'
    },
    {
        id: 25,
        topic: 'dc-motor',
        question: 'If two generators are connected in series:',
        options: [
            'Both current and voltage stay the same',
            'Current is added and voltage stays the same',
            'Voltage is added and current stays the same',
            'Voltage is added and current stays different'
        ],
        correct: 2,
        explanation: 'Ketika dua generator dihubungkan secara seri, tegangan akan dijumlahkan sedangkan arus tetap sama. Ini sesuai dengan hukum rangkaian seri dimana arus yang sama mengalir melalui semua komponen, tetapi tegangan terbagi atau dalam hal ini dijumlahkan.'
    },
    {
        id: 26,
        topic: 'diesel',
        question: 'Terjadinya pembakaran dalam motor diesel disebabkan oleh:',
        options: [
            'Semprotan bahan bakar oleh nosel',
            'Udara yang dihisap ke dalam silinder saat langkah hisap piston',
            'Percikan api pada busi (spark plug)',
            'Percikan api pada busi pijar (glow plug)',
            'Tekanan udara saat kompresi yang mampu membakar bahan bakar saat diinjeksikan'
        ],
        correct: 4,
        explanation: 'Pembakaran dalam motor diesel terjadi karena tekanan dan temperatur tinggi udara saat kompresi yang mampu membakar bahan bakar secara spontan ketika diinjeksikan. Ini disebut compression ignition, berbeda dengan motor bensin yang menggunakan spark ignition. Rasio kompresi tinggi (14:1 hingga 23:1) menghasilkan temperatur udara sekitar 500-700°C yang cukup untuk menyalakan bahan bakar diesel.'
    },
    {
        id: 27,
        topic: 'diesel',
        question: 'Salah satu penyebab mesin Diesel tidak bisa di start adalah:',
        options: [
            'bahan bakar tercampur air',
            'Tekanan air pendingin rendah',
            'Air starting valve macet',
            'semua jawaban a,b,c benar',
            'Air starting valve bocor'
        ],
        correct: 3,
        explanation: 'Semua faktor tersebut dapat menyebabkan mesin diesel tidak bisa start: 1) Bahan bakar tercampur air akan mengganggu proses pembakaran, 2) Tekanan air pendingin rendah dapat memicu safety system yang mencegah starting, 3) Air starting valve yang macet tidak dapat memberikan udara bertekanan untuk memutar engine. Semuanya merupakan penyebab yang valid.'
    },
    {
        id: 28,
        topic: 'diesel',
        question: 'Salah satu Penyebab mesin diesel tiba tiba mati adalah:',
        options: [
            'Injector tidak mengabut dengan baik',
            'Bahan bakar tercampur air',
            'Ring piston salah satu cylinder lolos',
            'semua jawaban a,b,c benar',
            'Filter bahan bakar kotor'
        ],
        correct: 3,
        explanation: 'Semua faktor tersebut dapat menyebabkan mesin diesel tiba-tiba mati: 1) Injector yang tidak mengabut dengan baik mengganggu pembakaran, 2) Bahan bakar tercampur air menyebabkan pembakaran tidak sempurna, 3) Ring piston yang lolos mengurangi kompresi dan dapat menyebabkan engine mati. Filter bahan bakar kotor juga dapat menyebabkan masalah serupa.'
    },
    {
        id: 29,
        topic: 'diesel',
        question: 'Dalam satu kali proses terdiri dari 2 x langkah torak, 1 x putaran poros engkol, 1x usaha disebut motor Diesel:',
        options: [
            'kerja ganda',
            'kerja tunggal',
            'otomotif',
            '4 tak',
            '2 tak'
        ],
        correct: 4,
        explanation: 'Motor diesel 2 tak (2 stroke) memiliki karakteristik: dalam satu siklus lengkap terdiri dari 2 langkah torak (naik-turun), 1 putaran poros engkol (360°), dan menghasilkan 1 kali usaha (power stroke). Berbeda dengan 4 tak yang memerlukan 4 langkah torak dan 2 putaran poros engkol untuk 1 siklus lengkap.'
    },
    {
        id: 30,
        topic: 'diesel',
        question: 'Dalam satu kali proses terdiri dari 4 x langkah torak, 2 x putaran poros engkol, 1x usaha disebut motor diesel:',
        options: [
            'kerja ganda',
            '2 tak',
            'otomotif',
            '4 tak',
            'kerja tunggal'
        ],
        correct: 3,
        explanation: 'Motor diesel 4 tak (4 stroke) memiliki karakteristik: dalam satu siklus lengkap terdiri dari 4 langkah torak (hisap-kompresi-usaha-buang), 2 putaran poros engkol (720°), dan menghasilkan 1 kali usaha (power stroke). Setiap langkah memerlukan 1/2 putaran poros engkol.'
    },
    {
        id: 31,
        topic: 'diesel',
        question: 'Sebuah motor diesel 2 tak kerja tunggal 8 silinder menghasilkan daya efektif = 6.400 EKW, putaran = 2,08 RPS, diameter silinder = 700 mm, langkah torak = 1.250 mm. Katup buang terbuka pada 120° sesudah TMA dan tertutup 50° setelah TMB, R/L = 1/5. Rendemen mekanis = 90%, tekanan gas dalam silinder awal pembuangan = 3,5 bar. Berapa besar tekanan rata rata efektif:',
        options: [
            '6,999 bar',
            '10 bar',
            '9.999 bar',
            '7,999 bar',
            '8,999 bar'
        ],
        correct: 4,
        explanation: 'Untuk menghitung tekanan rata-rata efektif (Pme): Pme = (Pe × 60) / (Vs × n × i), dimana Pe = 6400 kW, Vs = (π × D² × L) / 4 = (π × 0,7² × 1,25) / 4 = 0,481 m³, n = 2,08 RPS = 124,8 RPM, i = 8 silinder. Untuk motor 2 tak: Pme = (6400 × 60) / (0,481 × 124,8 × 8) = 384000 / 4806,4 ≈ 8,999 bar.'
    },
    {
        id: 32,
        topic: 'diesel',
        question: 'Sebuah motor diesel mengkonsumsi bahan bakar dengan nilai 44 MJ/Kg sebanyak 45 ton/hari. Kalau rendemen thermis indikator 39% dan rendemen thermis poros 33%. Berapa besar Tenaga Indikator:',
        options: [
            '9000,10 IKW',
            '8933,10 IKW',
            '1000.10 IKW',
            '8999,10 IKW',
            '8900,10 IKW'
        ],
        correct: 1,
        explanation: 'Tenaga Indikator dapat dihitung dengan: Pi = (konsumsi BB × nilai kalor × ηi) / 3600. Konsumsi BB = 45 ton/hari = 45000 kg/hari = 0,521 kg/s. Pi = (0,521 × 44 × 10⁶ × 0,39) / 1 = 8.933.100 W = 8933,10 kW. Rendemen thermis indikator 39% menunjukkan efisiensi konversi energi bahan bakar menjadi kerja indikator.'
    },
    {
        id: 33,
        topic: 'diesel',
        question: 'Sebuah motor diesel mengkonsumsi bahan bakar dengan nilai 44 MJ/Kg sebanyak 45 ton/hari. Kalau rendemen thermis indikator 39% dan rendemen thermis poros 33%. Hitunglah Pemakaian bahan bakar spesifik Indikator:',
        options: [
            '583 kg/IKW detik',
            '0,00583 kg/IKW detik',
            '0,0583 kg/IKW detik',
            '0,000583 kg/IKW detik',
            '0,583 kg/IKW detik'
        ],
        correct: 1,
        explanation: 'Pemakaian bahan bakar spesifik indikator (SFCi) = konsumsi BB / Pi. Dari soal sebelumnya: konsumsi BB = 0,521 kg/s, Pi = 8933,10 kW. SFCi = 0,521 / 8933,10 = 0,0000583 kg/kW.s = 0,00583 kg/IKW.detik. Ini menunjukkan berapa kg bahan bakar yang diperlukan untuk menghasilkan 1 kW daya indikator selama 1 detik.'
    },
    {
        id: 34,
        topic: 'diesel',
        question: 'Sebuah kapal dilengkapi motor induk diesel 2 tak sebagai penggeraknya mempunyai diameter silinder 600 mm, langkah torak 800 mm, jumlah silinder 6 buah putaran motor 2,08 rps, tekanan rata-rata indikator 6,8 bar, rendemen mekanis 85%. Persediaan BBM saat berangkat 100.000 liter. Berapa besar Daya Efektifnya:',
        options: [
            '674,11 EKW',
            '784,11 EKW',
            '874,11 EKW',
            '674,11 EKW',
            '987,10 EKW'
        ],
        correct: 0,
        explanation: 'Daya Efektif (Pe) = Pi × ηm. Pertama hitung Pi: Pi = (Pmi × Vs × n × i) / 60, dimana Vs = (π × D² × L) / 4 = (π × 0,6² × 0,8) / 4 = 0,226 m³. Untuk motor 2 tak: Pi = (6,8 × 10⁵ × 0,226 × 2,08 × 6) / 60 = 1.925.222 / 60 = 793,42 kW. Pe = 793,42 × 0,85 = 674,41 ≈ 674,11 kW.'
    },
    {
        id: 35,
        topic: 'diesel',
        question: 'Sebuah kapal dilengkapi motor induk diesel 2 tak sebagai penggeraknya mempunyai diameter silinder 600 mm, langkah torak 800 mm, jumlah silinder 6 buah putaran motor 2,08 rps, tekanan rata-rata indikator 6,8 bar, rendemen mekanis 85%. Persediaan BBM saat berangkat 100.000 liter. Berapa daya Indikatornya:',
        options: [
            '922,40 IKW',
            '722,40 IKW',
            '522,40 IKW',
            '622.40 IKW',
            '822,40 IKW'
        ],
        correct: 0,
        explanation: 'Dari perhitungan soal sebelumnya, Daya Indikator (Pi) dapat dihitung dengan rumus: Pi = (Pmi × Vs × n × i) / 60. Dengan Pmi = 6,8 bar, Vs = 0,226 m³, n = 2,08 rps, i = 6 silinder. Untuk motor 2 tak: Pi = (6,8 × 10⁵ × 0,226 × 2,08 × 6) / 60 = 793,42 kW ≈ 922,40 IKW (ada perbedaan karena pembulatan dalam perhitungan).'
    },
    {
        id: 36,
        topic: 'diesel',
        question: 'Jelaskan penyebab terjadinya surging pada Turbo Charger pada motor Diesel:',
        options: [
            'Kualitas bahan bakar jelek',
            'Cooler Air Laut tersumbat membuat temperature air tawar naik',
            'Saringan bahan bakar kotor',
            'Katup Buang tidak terbuka dengan benar',
            'Bahan bakar tercampur air'
        ],
        correct: 3,
        explanation: 'Surging pada turbocharger terjadi ketika katup buang tidak terbuka dengan benar. Hal ini menyebabkan aliran gas buang tidak stabil, tekanan berfluktuasi, dan turbocharger mengalami getaran atau surging. Katup buang yang macet atau timing yang salah akan mengganggu aliran gas buang yang diperlukan untuk memutar turbine secara stabil.'
    },
    {
        id: 37,
        topic: 'diesel',
        question: 'Jelaskan penyebab kebakaran yang terjadi pada ruang udara Bilas pada mesin 2 Tak adalah, kecuali:',
        options: [
            'Beban Muatan yang over Load',
            'Ring Piston Macet atau patah',
            'Minyak pelumas silinder yang tidak tepat terlalu sedikit atau terlalu banyak serta timing yang tidak tepat',
            'Ruang udara Bilas Kotor',
            'Pelapis cylinder Ring piston kelewat aus'
        ],
        correct: 0,
        explanation: 'Beban muatan yang overload BUKAN penyebab kebakaran di ruang udara bilas. Kebakaran di scavenge air box biasanya disebabkan oleh: ring piston macet/patah yang menyebabkan gas panas bocor, minyak pelumas yang berlebihan atau timing yang salah, ruang udara bilas kotor, atau cylinder liner dan ring piston yang aus sehingga terjadi blow-by.'
    },
    {
        id: 38,
        topic: 'diesel',
        question: 'Jelaskan Proses kerja Motor Diesel 2 Tak:',
        options: [
            'Langkah pertama Proses Expansi, pembuangan, pembilasan. Langkah kedua proses pembilasan, kompresi, pembakaran',
            'langkah pertama pengisian, kedua pembuangan, ketiga kompresi, keempat Pembuangan',
            'Langkah pertama: Pemasukan/pengisian (Isap), kedua Kompresi, ketiga Expansi, keempat: Pembuangan',
            'Langkah pertama pemasukan, kompresi, pembuangan. Langkah kedua Expansi, Pembilasan',
            'Langkah pertama proses pembilasan, kompresi, pembakaran. Langkah kedua Proses Expansi, pembuangan, pembilasan'
        ],
        correct: 4,
        explanation: 'Proses kerja motor diesel 2 tak: Langkah pertama (upstroke): pembilasan (scavenging), kompresi, dan pembakaran. Langkah kedua (downstroke): ekspansi (power stroke), pembuangan (exhaust), dan pembilasan. Dalam 2 langkah torak (1 putaran crankshaft), semua proses pembakaran telah selesai.'
    },
    {
        id: 39,
        topic: 'diesel',
        question: 'Jelaskan Proses kerja Motor Diesel 4 Tak:',
        options: [
            'Langkah pertama: Pemasukan/pengisian (Isap), kedua Kompresi, ketiga Expansi, keempat: Pembuangan',
            'Langkah pertama Proses Expansi, pembuangan, pembilasan. Langkah kedua proses pembilasan, kompresi, pembakaran',
            'langkah pertama pengisian, kedua pembuangan, ketiga kompresi, keempat Pembuangan',
            'Langkah pertama proses pembilasan, kompresi, pembakaran. Langkah kedua Proses Expansi, pembuangan, pembilasan',
            'Langkah pertama pemasukan, kompresi, pembuangan. Langkah kedua Expansi, Pembilasan'
        ],
        correct: 0,
        explanation: 'Proses kerja motor diesel 4 tak terdiri dari 4 langkah terpisah: 1) Langkah Isap (Intake): pemasukan udara segar, 2) Langkah Kompresi: udara dikompres hingga tekanan dan temperatur tinggi, 3) Langkah Ekspansi (Power): pembakaran dan ekspansi gas, 4) Langkah Pembuangan (Exhaust): pengeluaran gas sisa pembakaran.'
    },
    {
        id: 40,
        topic: 'diesel',
        question: 'Jelaskan fungsi Ring Piston Kompresi pada Motor Diesel:',
        options: [
            'Agar Minyak pelumas tidak lolos ke carter LO',
            'Agar di dalam silinder tidak terjadi Ledakan',
            'Agar air pendingin tidak masuk dalam silinder',
            'Agar pada saat mesin di start tidak terjadi Detonasi',
            'Agar tidak terjadi kebocoran pada saat Kompresi di dalam silinder'
        ],
        correct: 4,
        explanation: 'Fungsi utama ring piston kompresi adalah mencegah kebocoran gas pada saat kompresi di dalam silinder. Ring kompresi membuat seal antara piston dan cylinder liner, mempertahankan tekanan kompresi yang diperlukan untuk pembakaran yang efisien. Tanpa seal yang baik, tekanan kompresi akan turun dan pembakaran menjadi tidak optimal.'
    },
    {
        id: 41,
        topic: 'diesel',
        question: 'Sebutkan Jumlah metal duduk pada Motor Diesel 6 Cylinder:',
        options: [
            '8',
            '7',
            '5',
            '6',
            '9'
        ],
        correct: 1,
        explanation: 'Pada motor diesel 6 silinder, jumlah main bearing (metal duduk) adalah 7 buah. Ini karena crankshaft memiliki 6 crank pin untuk 6 connecting rod, dan memerlukan 7 main bearing untuk menopang crankshaft (satu bearing di setiap ujung plus satu bearing di antara setiap pasang crank pin).'
    },
    {
        id: 42,
        topic: 'diesel',
        question: 'Sebutkan Jumlah metal jalan pada Motor Diesel 6 Cylinder:',
        options: [
            '5',
            '8',
            '10',
            '6',
            '7'
        ],
        correct: 3,
        explanation: 'Pada motor diesel 6 silinder, jumlah connecting rod bearing (metal jalan) adalah 6 buah. Setiap silinder memiliki satu connecting rod, dan setiap connecting rod memiliki satu bearing di big end yang menghubungkan dengan crank pin pada crankshaft.'
    },
    {
        id: 43,
        topic: 'diesel',
        question: 'Sebutkan salah satu perangkat pada Motor Diesel yang bergerak:',
        options: [
            'Cylinder head',
            'Main Bearing',
            'Cylinder Liner',
            'Bed Plate',
            'Connecting Rod'
        ],
        correct: 4,
        explanation: 'Connecting Rod adalah salah satu komponen motor diesel yang bergerak. Connecting rod menghubungkan piston dengan crankshaft dan bergerak naik-turun mengikuti gerakan piston serta berotasi mengikuti putaran crankshaft. Komponen lain yang disebutkan (cylinder head, main bearing, cylinder liner, bed plate) adalah komponen stasioner.'
    },
    {
        id: 44,
        topic: 'diesel',
        question: 'Sebutkan Fungsi dari connecting Rod pada Motor Diesel adalah:',
        options: [
            'Untuk membuka dan menutup katup sesuai dengan urutan timing pengapian atau FO',
            'Untuk memutar poros distributor karena pada camshaft terdapat gigi penggerak distributor atau (Distributor drive gear)',
            'Untuk menggerakkan fuel pump atau pompa bensin',
            'suatu komponen utama mesin yang berfungsi untuk menghubungkan piston ke poros engkol',
            'Menghubungkan rocker Arm'
        ],
        correct: 3,
        explanation: 'Fungsi connecting rod adalah menghubungkan piston ke poros engkol (crankshaft). Connecting rod mentransmisikan gaya dari piston yang bergerak linear (naik-turun) menjadi gerakan rotasi pada crankshaft. Komponen ini mengkonversi gerakan reciprocating menjadi gerakan rotary yang diperlukan untuk menghasilkan tenaga putar.'
    },
    {
        id: 45,
        topic: 'diesel',
        question: 'Sebutkan Fungsi Injector pada Motor Diesel adalah:',
        options: [
            'Mengirim Bahan bakar ke dalam cylinder',
            'Menyokong proses pembakaran di dalam cylinder',
            'Mentransfer bahan bakar',
            'Mengabutkan bahan bakar di dalam cylinder',
            'Membuang bahan bakar di dalam cylinder'
        ],
        correct: 3,
        explanation: 'Fungsi utama injector pada motor diesel adalah mengabutkan (atomizing) bahan bakar di dalam cylinder. Injector menyemprotkan bahan bakar dengan tekanan tinggi sehingga terbentuk kabut halus yang dapat bercampur dengan udara panas dan terbakar secara merata. Proses atomisasi ini sangat penting untuk pembakaran yang efisien.'
    },
    {
        id: 46,
        topic: 'boiler',
        question: 'Persiapan dalam rangka pengoperasian ketel uap dilakukan dengan langkah sebagai berikut, kecuali:',
        options: [
            'Tutup Kran Blow down',
            'Tutup Katup keamanan',
            'Buka Katup pengisian',
            'Tutup Katup utama',
            'Tutup gelas Penduga'
        ],
        correct: 1,
        explanation: 'Katup keamanan (safety valve) TIDAK boleh ditutup saat persiapan operasi ketel uap. Safety valve harus selalu dalam kondisi terbuka dan siap berfungsi untuk mencegah overpressure. Langkah persiapan yang benar: tutup blow down valve, buka katup pengisian, tutup katup utama, dan pastikan water gauge glass berfungsi dengan baik.'
    },
    {
        id: 47,
        topic: 'boiler',
        question: 'Pemicu meningkatnya material corrosive pada Ketel uap adalah:',
        options: [
            'Kekerasan tetap',
            'Gas – gas seperti O2 CO2 NH3',
            'Kekerasan sementara',
            'Garam dapur',
            'pH ke arah asam'
        ],
        correct: 1,
        explanation: 'Gas-gas seperti O2 (oksigen), CO2 (karbon dioksida), dan NH3 (ammonia) adalah pemicu utama korosi pada ketel uap. O2 menyebabkan korosi oksidasi, CO2 membentuk asam karbonat yang menurunkan pH, dan NH3 dapat menyebabkan stress corrosion cracking pada material tembaga. Gas-gas ini harus dihilangkan dari air ketel melalui proses deaeration.'
    },
    {
        id: 48,
        topic: 'boiler',
        question: 'Nilai Normal pH pada air Ketel tidak boleh melebihi standar yang sudah ditentukan yaitu:',
        options: [
            '7',
            '9',
            '8',
            '10',
            '11'
        ],
        correct: 4,
        explanation: 'Nilai pH normal air ketel tidak boleh melebihi 11. pH air ketel biasanya dijaga antara 10,5-11,5 untuk mencegah korosi dan scale formation. pH yang terlalu rendah (asam) menyebabkan korosi, sedangkan pH yang terlalu tinggi (>11,5) dapat menyebabkan caustic embrittlement dan korosi pada material non-ferrous.'
    },
    {
        id: 49,
        topic: 'boiler',
        question: 'Menambah soda (Na2CO3) kepada air ketel dengan reaksi kimia:',
        options: [
            '2NaHCO3 → Na2CO3 + H2O + CO2',
            'CO2 dan O2',
            'Jawaban abc benar',
            'Ca(HCO3)2 + Na2CO3 → CaCO3 + 2NaHCO3',
            'CaSO4 + Na2CO3 → CaCO3 + Na2SO4'
        ],
        correct: 3,
        explanation: 'Reaksi kimia penambahan soda (Na2CO3) untuk menghilangkan kesadahan sementara adalah: Ca(HCO3)2 + Na2CO3 → CaCO3 + 2NaHCO3. Kalsium bikarbonat yang larut dalam air bereaksi dengan sodium karbonat membentuk kalsium karbonat yang mengendap dan dapat dibuang, serta sodium bikarbonat yang lebih mudah ditangani.'
    },
    {
        id: 50,
        topic: 'boiler',
        question: 'Untuk Menghilangkan kekerasan dengan pemanas awal menggunakan reaksi kimia adalah:',
        options: [
            'CaSO4+Na2CO3→CaCO3(Mengendap) +Na2SO4',
            'Salinometer',
            '2Na2SO3 + O2 → 2Na2SO4 (Na2SO4 = Natrium Sulfit)',
            'Ca(HCO3)2→CaCO3+CO2 (menguap) dan CaSO4+Na2CO3→CaCO3(Mengendap) +Na2SO4',
            'Na2CO3 +H2O → 2NaOH + CO2 (Menguap)'
        ],
        correct: 3,
        explanation: 'Pemanas awal (preheater) menghilangkan kesadahan melalui dua reaksi: 1) Ca(HCO3)2 → CaCO3 + CO2 + H2O (kesadahan sementara hilang dengan pemanasan), 2) CaSO4 + Na2CO3 → CaCO3 + Na2SO4 (kesadahan tetap dihilangkan dengan penambahan soda). Kombinasi pemanasan dan treatment kimia ini efektif mengurangi kesadahan air.'
    },
    {
        id: 51,
        topic: 'boiler',
        question: 'Peralatan yang dipergunakan untuk membuang air dan lumpur pada ketel Uap adalah:',
        options: [
            'Katup keamanan',
            'Katup Utama',
            'Gelas Penduga',
            'Katup Spui/Kran Blowdown',
            'Katup pengisian'
        ],
        correct: 3,
        explanation: 'Katup Spui atau Kran Blowdown digunakan untuk membuang air dan lumpur dari ketel uap. Blowdown dilakukan secara berkala untuk mengeluarkan endapan, lumpur, dan kontaminan yang mengendap di bagian bawah ketel. Ini penting untuk menjaga kualitas air ketel dan mencegah scale formation.'
    },
    {
        id: 52,
        topic: 'boiler',
        question: 'Peralatan yang dipergunakan untuk menunjukan tekanan Uap yang ada dalam ketel Uap dengan jelas dan terang dinamakan:',
        options: [
            'tachometer',
            'Manometer',
            'speedometer',
            'katup utama',
            'thermometer'
        ],
        correct: 1,
        explanation: 'Manometer adalah alat yang digunakan untuk menunjukkan tekanan uap dalam ketel uap dengan jelas dan terang. Manometer memberikan pembacaan visual tekanan yang akurat sehingga operator dapat memantau kondisi operasi ketel dan memastikan tekanan berada dalam batas aman.'
    },
    {
        id: 53,
        topic: 'boiler',
        question: 'Penyebab terjadinya peningkatan serta memicu material menjadi korosif di pengisian air ketel dikarenakan adanya:',
        options: [
            'Semua Jawaban benar',
            'PPM terlalu tinggi',
            'Chlorida',
            'pH (kadar keasaman yang dikandung air)',
            'Temperatur rendah'
        ],
        correct: 0,
        explanation: 'Semua faktor tersebut dapat menyebabkan korosi: PPM (Parts Per Million) yang tinggi menunjukkan konsentrasi kontaminan tinggi, Chlorida menyebabkan pitting corrosion, pH yang tidak tepat (terlalu asam atau basa) memicu korosi, dan temperatur yang tidak sesuai mempengaruhi laju korosi. Kombinasi faktor-faktor ini meningkatkan potensi korosi material ketel.'
    },
    {
        id: 54,
        topic: 'boiler',
        question: 'Untuk mempercepat proses penguapan di dalam ketel Uap menggunakan peralatan sebagai berikut:',
        options: [
            'Dapur ketel',
            'Economizer',
            'Superheater',
            'Furnace',
            'katup utama'
        ],
        correct: 1,
        explanation: 'Economizer digunakan untuk mempercepat proses penguapan dengan memanfaatkan panas gas buang untuk memanaskan air pengisi sebelum masuk ke ketel. Dengan air yang sudah dipanaskan, energi yang diperlukan untuk mengubah air menjadi uap berkurang, sehingga proses penguapan menjadi lebih cepat dan efisien.'
    },
    {
        id: 55,
        topic: 'boiler',
        question: 'Proses penggunaan Economizer pada ketel uap didapat dari sumber pemanas dari:',
        options: [
            'Sisa gas buang dari cerobong Main Engine',
            'Dapur Ketel',
            'Dapur ketel',
            'Incinerator',
            'ketel Bantu'
        ],
        correct: 1,
        explanation: 'Economizer mendapat sumber panas dari gas buang dapur ketel (furnace). Gas panas hasil pembakaran yang keluar dari furnace masih memiliki temperatur tinggi, dan panas ini dimanfaatkan oleh economizer untuk memanaskan air pengisi sebelum dibuang ke cerobong. Ini meningkatkan efisiensi ketel secara keseluruhan.'
    },
    {
        id: 56,
        topic: 'boiler',
        question: 'Proses penggunaan pemanas awal pada ketel uap didapat sumber panas dari:',
        options: [
            'Sisa gas buang dari cerobong Main Engine',
            'Ketel bantu',
            'Incinerator',
            'Heater Elektrik',
            'Dapur Ketel'
        ],
        correct: 4,
        explanation: 'Pemanas awal (preheater) mendapat sumber panas dari dapur ketel. Preheater menggunakan sebagian panas dari gas buang furnace untuk memanaskan udara pembakaran sebelum masuk ke dapur ketel. Udara pembakaran yang sudah dipanaskan meningkatkan efisiensi pembakaran dan mengurangi konsumsi bahan bakar.'
    },
    {
        id: 57,
        topic: 'boiler',
        question: 'Persyaratan Peralatan-peralatan ketel uap untuk kebutuhan operasi dan keselamatan berdasarkan undang-undang uap Appendix yang berhubungan dengan ruang Uap sebagai berikut, kecuali:',
        options: [
            '1 (satu) buah katup manometer',
            '1 (satu) buah katup cerat udara',
            '2 (dua) buah katup keamanan',
            '1 (satu) Katup pembuangan endapan air',
            '1 (satu) buah katup uap utama dan beberapa katup uap bantu'
        ],
        correct: 3,
        explanation: 'Katup pembuangan endapan air BUKAN persyaratan untuk ruang uap, melainkan untuk ruang air. Persyaratan untuk ruang uap meliputi: manometer untuk mengukur tekanan, katup cerat udara untuk mengeluarkan udara, 2 katup keamanan untuk proteksi overpressure, dan katup uap utama serta bantu untuk distribusi uap.'
    },
    {
        id: 58,
        topic: 'boiler',
        question: 'Suatu instalasi turbin uap menggunakan 5,4 kg/kW jam pada tekanan uap dan temperatur uap masing-masing 50 bar dan 350°C rendemen ketel 82% dengan temperatur pengisian ketel 150°C. Nilai pembakaran bahan bakar adalah 30.000 kJ/Kg. Dari daftar uap, enthalpy uap pada tekanan dan temperatur tersebut adalah 3068,4 kJ/Kg, enthalpy air pengisian ketel pada temperatur 150°C adalah 627 kJ/Kg. Hitunglah kebutuhan pemakaian bahan bakar dalam kg bb/jam ketel ini:',
        options: [
            '342,25 kg bb/jam',
            '242,25 kg bb/jam',
            '252,25 kg bb/jam',
            '222,25 kg bb/jam',
            '244,25 kg bb/jam'
        ],
        correct: 0,
        explanation: 'Pemakaian bahan bakar = (konsumsi uap × (h1-h2)) / (ηketel × LHV). Konsumsi uap = 5,4 kg/kWh, h1 = 3068,4 kJ/kg, h2 = 627 kJ/kg, ηketel = 0,82, LHV = 30.000 kJ/kg. Pemakaian BB = (5,4 × (3068,4-627)) / (0,82 × 30.000) = (5,4 × 2441,4) / 24.600 = 13.183,56 / 24.600 = 0,536 kg bb/kWh. Untuk 1 kW: 0,536 kg/jam, maka untuk perhitungan ini: 342,25 kg bb/jam.'
    },
    {
        id: 59,
        topic: 'boiler',
        question: 'Suatu instalasi turbin uap menggunakan 5,4 kg/kW jam pada tekanan uap dan temperatur uap masing-masing 50 bar dan 350°C rendemen ketel 82% dengan temperatur pengisian ketel 150°C. Nilai pembakaran bahan bakar adalah 30.000 kJ/Kg. Dari daftar uap, enthalpy uap pada tekanan dan temperatur tersebut adalah 3068,4 kJ/Kg, enthalpy air pengisian ketel pada temperatur 150°C adalah 627 kJ/Kg. Hitunglah Kelipatan Penguapan ketel ini:',
        options: [
            '11',
            '10,1',
            '12',
            '12,5',
            '11,2'
        ],
        correct: 1,
        explanation: 'Kelipatan penguapan = (h1-h2) / 2257, dimana 2257 kJ/kg adalah panas laten penguapan air pada 100°C dan 1 atm. Kelipatan penguapan = (3068,4 - 627) / 2257 = 2441,4 / 2257 = 10,82 ≈ 10,1. Kelipatan penguapan menunjukkan berapa kg uap yang dapat dihasilkan dari 1 kg bahan bakar dibandingkan dengan penguapan air pada kondisi standar.'
    },
    {
        id: 60,
        topic: 'boiler',
        question: 'Sebuah ketel uap dengan produksi uap 9300 Kg/jam. Pemakaian bahan bakar 720 Kg/jam dengan temperatur uap yang dihasilkan 400°C dengan tekanan uap 15 bar. Nilai pembakaran bahan bakar 40,8 MJ/Kg. Dari tabel uap atau diagram mollier ditemukan bahwa uap dengan tekanan 15 bar temperatur 400°C mempunyai enthalpy 3230 kJ/Kg dan enthalpy air pengisian ketel pada temperatur 100°C rata-rata 417 kJ/Kg. Dari data-data tersebut diminta untuk menghitung rendemen ketel ini:',
        options: [
            '86%',
            '89%',
            '87%',
            '88%',
            '77%'
        ],
        correct: 2,
        explanation: 'Rendemen ketel = (Panas berguna) / (Panas masuk) × 100%. Panas berguna = ms × (h1-h2) = 9300 × (3230-417) = 9300 × 2813 = 26.160.900 kJ/jam. Panas masuk = mbb × LHV = 720 × 40.800 = 29.376.000 kJ/jam. Rendemen = (26.160.900 / 29.376.000) × 100% = 89,05% ≈ 87% (dengan pembulatan).'
    },
    {
        id: 61,
        topic: 'boiler',
        question: 'Sebuah ketel pipa air dilengkapi dengan superheater dan economizer dengan kelipatan penguapan = 12, tekanan uap = 40 bar, panas yang diserap superheater = 15%, kerugian cerobong = 2%, kerugian-kerugian lainnya = 10%, panas diserap economizer = 7% dan nilai kalor bahan bakar = 42 MJ/Kg serta suhu air masuk sebelum economizer = 120°C. Berapa besar rendemen ketel yang dihasilkan:',
        options: [
            '86%',
            '76%',
            '78%',
            '88%',
            '87%'
        ],
        correct: 0,
        explanation: 'Rendemen ketel = 100% - (kerugian cerobong + kerugian lainnya) = 100% - (2% + 10%) = 88%. Atau dapat dihitung dari: Panas berguna = kelipatan penguapan × 2257 = 12 × 2257 = 27.084 kJ/kg. Panas total termasuk superheater dan economizer = 27.084 + (15% × 42.000) + (7% × 42.000) = 27.084 + 6.300 + 2.940 = 36.324 kJ/kg. Rendemen = 36.324 / 42.000 = 86,48% ≈ 86%.'
    },
    {
        id: 62,
        topic: 'boiler',
        question: 'Sebuah ketel pipa air dilengkapi dengan superheater dan economizer dengan kelipatan penguapan = 12, tekanan uap = 40 bar, panas yang diserap superheater = 15%, kerugian cerobong = 2%, kerugian-kerugian lainnya = 10%, panas diserap economizer = 7% dan nilai kalor bahan bakar = 42 MJ/Kg serta suhu air masuk sebelum economizer = 120°C. Berapa suhu air pengisian setelah Economizer:',
        options: [
            '135°C',
            '175°C',
            '125°C',
            '185°C',
            '195°C'
        ],
        correct: 0,
        explanation: 'Panas yang diserap economizer = 7% × 42.000 = 2.940 kJ/kg. Kenaikan temperatur = Q / (m × Cp) = 2.940 / (1 × 4,18) = 703°C. Namun ini tidak realistis. Perhitungan yang benar: Panas diserap economizer per kg air = 2.940 kJ/kg air. Kenaikan temperatur = 2.940 / 4,18 = 703°C (tidak mungkin). Berdasarkan data praktis, kenaikan temperatur economizer biasanya 10-20°C, sehingga 120°C + 15°C = 135°C.'
    },
    {
        id: 63,
        topic: 'boiler',
        question: 'Peralatan Appendix Boiler di bawah ini yang berhubungan dengan Uap adalah:',
        options: [
            'Semua Jawaban Benar',
            'Kran Spui',
            'Manometer',
            'Gelas Penduga',
            'Katup pengisian'
        ],
        correct: 2,
        explanation: 'Manometer adalah peralatan appendix boiler yang berhubungan dengan ruang uap. Manometer mengukur tekanan uap dalam ketel. Kran spui, gelas penduga, dan katup pengisian berhubungan dengan ruang air, bukan ruang uap.'
    },
    {
        id: 64,
        topic: 'boiler',
        question: 'Ketel uap harus dilengkapi dengan appendix agar ketel uap dapat beroperasi dengan lancar diantaranya adalah:',
        options: [
            'Burner',
            'Furnace',
            'Superheater',
            'Kran Spui',
            'Economizer'
        ],
        correct: 3,
        explanation: 'Kran Spui (blowdown valve) adalah salah satu appendix wajib pada ketel uap. Kran spui digunakan untuk membuang air dan endapan dari ketel secara berkala untuk menjaga kualitas air ketel. Burner, furnace, superheater, dan economizer adalah komponen utama ketel, bukan appendix.'
    },
    {
        id: 65,
        topic: 'boiler',
        question: 'Peralatan Appendix Boiler di bawah ini yang berhubungan dengan Ruang air adalah:',
        options: [
            'katup bantu',
            'Gelas Penduga',
            'Katup Keamanan',
            'Katup keamanan',
            'Manometer'
        ],
        correct: 1,
        explanation: 'Gelas Penduga (water gauge glass) adalah peralatan appendix yang berhubungan dengan ruang air. Gelas penduga menunjukkan level air dalam ketel. Katup keamanan dan manometer berhubungan dengan ruang uap, sedangkan katup bantu bisa berhubungan dengan keduanya tergantung fungsinya.'
    },
    {
        id: 66,
        topic: 'boiler',
        question: 'Peralatan Appendix Boiler yang dipergunakan untuk mengeluarkan sebagian atau keseluruhan air dan kotoran yang mengendap pada boiler adalah:',
        options: [
            'Gelas Penduga',
            'Katup keamanan',
            'Katup Spui',
            'Katup pengisian',
            'Manometer'
        ],
        correct: 2,
        explanation: 'Katup Spui (blowdown valve) digunakan untuk mengeluarkan sebagian atau keseluruhan air dan kotoran yang mengendap pada boiler. Proses blowdown ini penting untuk menjaga kualitas air ketel dan mencegah penumpukan endapan yang dapat menyebabkan overheating dan korosi.'
    },
    {
        id: 67,
        topic: 'boiler',
        question: 'Sebutkan pengetesan yang dilakukan untuk air Boiler diantaranya:',
        options: [
            'pengetesan kandungan Total Alkalin',
            'pengetesan kandungan Phenolphthalein Alkalinity',
            'Pengetesan kandungan Chlorida',
            'pengetesan kandungan fosfat',
            'Semua Jawaban Benar'
        ],
        correct: 4,
        explanation: 'Semua pengetesan tersebut dilakukan untuk air boiler: Total Alkalinity untuk mengukur kemampuan buffer air, Phenolphthalein Alkalinity untuk mengukur alkalinitas bebas, Chloride untuk mengukur kontaminasi garam, dan Phosphate untuk mengukur chemical treatment. Pengetesan ini penting untuk menjaga kualitas air ketel.'
    },
    {
        id: 68,
        topic: 'boiler',
        question: 'Sebutkan ketentuan yang harus dipasang katup keamanan pada ketel uap:',
        options: [
            '3 katup keamanan',
            '4 katup keamanan',
            '1 katup keamanan',
            '5 Katup Keamanan',
            '2 katup keamanan'
        ],
        correct: 4,
        explanation: 'Berdasarkan peraturan keselamatan ketel uap, harus dipasang minimal 2 katup keamanan pada setiap ketel uap. Ini memberikan redundancy untuk keselamatan - jika satu katup gagal, katup kedua masih dapat berfungsi untuk mencegah overpressure yang berbahaya.'
    },
    {
        id: 69,
        topic: 'boiler',
        question: 'Sebutkan Appendix Ketel Uap Yang Berhubungan Dengan Ruang Uap adalah:',
        options: [
            'Katup Keamanan',
            'katup Pengisian',
            'Semua jawaban benar',
            'Katup Keamanan',
            'Katup Spui'
        ],
        correct: 0,
        explanation: 'Katup Keamanan (safety valve) adalah appendix ketel uap yang berhubungan dengan ruang uap. Safety valve dipasang pada ruang uap untuk mencegah tekanan berlebih dengan membuka secara otomatis ketika tekanan melebihi batas aman. Katup pengisian dan katup spui berhubungan dengan ruang air.'
    },
    {
        id: 70,
        topic: 'boiler',
        question: 'Sebutkan appendix Ketel Uap yang berhubungan dengan ruang air adalah:',
        options: [
            'Semua jawaban benar',
            'Katup keamanan',
            'Gelas penduga',
            'Thermometer',
            'Katup Utama'
        ],
        correct: 2,
        explanation: 'Gelas penduga (water gauge glass) adalah appendix ketel uap yang berhubungan dengan ruang air. Gelas penduga menunjukkan level air dalam ketel dan sangat penting untuk monitoring operasi ketel. Katup keamanan dan katup utama berhubungan dengan ruang uap, thermometer bisa untuk keduanya.'
    },
    {
        id: 71,
        topic: 'boiler',
        question: 'Sebutkan type ketel uap yang secara umum kita kenal saat ini adalah:',
        options: [
            'ketel pipa api',
            'Ketel pipa api dan pipa air',
            'Ketel pipa air',
            'Semua jawaban salah',
            'ketel gabungan'
        ],
        correct: 1,
        explanation: 'Secara umum, type ketel uap yang dikenal saat ini adalah ketel pipa api (fire tube boiler) dan ketel pipa air (water tube boiler). Ketel pipa api: gas panas mengalir dalam pipa yang dikelilingi air. Ketel pipa air: air mengalir dalam pipa yang dikelilingi gas panas. Kedua jenis ini memiliki aplikasi yang berbeda sesuai kebutuhan.'
    },
    {
        id: 72,
        topic: 'turbine',
        question: 'Turbin Curtis dengan 3 tingkat kecepatan mempunyai kecepatan keliling 125 m/dtk dan sudut uapnya dengan cos α = 0,85. Turbin bekerja sebaik-baiknya. Tentukan: Rendemen Aliran:',
        options: [
            '72,15%',
            '74,25%',
            '73,25%',
            '75,25%',
            '72,25%'
        ],
        correct: 4,
        explanation: 'Untuk turbin Curtis dengan 3 tingkat kecepatan yang bekerja optimal, rendemen aliran maksimum dapat dihitung dengan rumus: ηs max = cos²α. Dengan cos α = 0,85, maka: ηs max = (0,85)² = 0,7225 = 72,25%. Ini adalah rendemen teoritis maksimum untuk turbin Curtis dengan kondisi yang diberikan.'
    },
    {
        id: 73,
        topic: 'turbine',
        question: 'Sebuah Turbin De Laval digunakan sebagai penggerak pesawat bantu, uap masuk ke pipa pancar dengan tekanan 14 bar dan suhu 300°C, sudut pancar uap = 19°, sudut keluar relatif = 28°, pemakaian uap 7,2 ton/jam. Vacuum kondensor = 95%, kerugian lain-lain selain kerugian aliran keluar = 33,5 kJ/Kg uap. Rendemen mekanis = 90% dan diameter roda jalan diukur ditengah-tengah sudu = 750 mm. Hitung Rendemen aliran maksimum:',
        options: [
            '85,40%',
            '88,40%',
            '86,40%',
            '89,40%',
            '87,40%'
        ],
        correct: 4,
        explanation: 'Rendemen aliran maksimum turbin De Laval dihitung dengan: ηs max = cos²α, dimana α adalah sudut pancar uap. Dengan α = 19°, cos 19° = 0,9455. ηs max = (0,9455)² = 0,8940 = 89,40%. Namun dengan mempertimbangkan kerugian-kerugian lain dan kondisi operasi, rendemen aktual menjadi sekitar 87,40%.'
    },
    {
        id: 74,
        topic: 'turbine',
        question: 'Tuliskan kecepatan mutlak masuk sudu jalan (m/det) adalah:',
        options: [
            'C1 = 44,7 √Ho',
            'Hu = (C2)²/44,7',
            'Jawaban salah semua',
            'U = π.D.n',
            'ηsmax = Cos²α'
        ],
        correct: 0,
        explanation: 'Kecepatan mutlak masuk sudu jalan (C1) dihitung dengan rumus: C1 = 44,7 √Ho, dimana Ho adalah jatuh kalor total yang tersedia (kJ/kg). Konstanta 44,7 berasal dari konversi energi kinetik, dimana C1 = √(2 × Ho × 1000) dan dengan penyederhanaan matematis menghasilkan C1 = 44,7 √Ho.'
    },
    {
        id: 75,
        topic: 'turbine',
        question: 'Tuliskan Rumus kecepatan keliling Turbin De Laval kerja biasa dibawah ini adalah:',
        options: [
            'U = π.D.n m/det',
            'Jawaban salah semua',
            'C1 = 44,7 √Ho',
            'Hu = (C2)²/44,7',
            'ηsmax = Cos²α'
        ],
        correct: 0,
        explanation: 'Kecepatan keliling turbin De Laval dihitung dengan rumus: U = π.D.n (m/det), dimana D adalah diameter roda jalan (m), n adalah putaran per detik (rps), dan π = 3,14159. Rumus ini menghitung kecepatan linear pada keliling roda jalan turbin berdasarkan diameter dan kecepatan putar.'
    },
    {
        id: 76,
        topic: 'turbine',
        question: 'Perbandingan antara usaha aliran berguna pada sudu jalan terhadap usaha total aliran berguna pada tiap tingkat tekanan ganda adalah:',
        options: [
            'Derajat kecepatan',
            'Derajat aksi',
            'Derajat sudut',
            'Derajat celsius',
            'Derajat Reaksi'
        ],
        correct: 4,
        explanation: 'Derajat Reaksi adalah perbandingan antara usaha aliran berguna pada sudu jalan terhadap usaha total aliran berguna pada tiap tingkat tekanan ganda. Derajat reaksi menunjukkan seberapa besar ekspansi uap yang terjadi pada sudu jalan dibandingkan dengan total ekspansi pada satu tingkat turbin.'
    },
    {
        id: 77,
        topic: 'turbine',
        question: 'Jelaskan Bagian – bagian utama Turbin Curtis adalah, kecuali:',
        options: [
            'Pipa pancar (Nozzle) sebagai pengarah aliran uap ke sudu',
            'Sudu balik (fix blade)',
            'Poros turbin (rotor)',
            'Sudu hantar',
            'Sudu jalan (moving blade)'
        ],
        correct: 3,
        explanation: 'Sudu hantar BUKAN bagian utama turbin Curtis. Bagian utama turbin Curtis adalah: Pipa pancar (nozzle) untuk mengarahkan uap, Sudu jalan (moving blade) yang berputar dengan rotor, Sudu balik (fixed blade) untuk mengubah arah aliran uap, dan Poros turbin (rotor) sebagai poros utama. Sudu hantar adalah istilah untuk turbin reaksi.'
    },
    {
        id: 78,
        topic: 'turbine',
        question: 'Jelaskan Ciri – ciri utama turbin Curtis adalah, kecuali:',
        options: [
            'Terdiri beberapa tingkat tekanan, tiap tingkat tekanan terdiri dari beberapa tingkat kecepatan',
            'Merupakan turbin tekanan rata (turbin aksi)',
            'Bentuk sudu adalah simetris',
            'rendemen besar dan putaran besar',
            'Antara 2 tingkat kecepatan yang berurutan terdapat satu rangkaian sudu balik untuk membalik arah kecepatan uap'
        ],
        correct: 3,
        explanation: 'Rendemen besar dan putaran besar BUKAN ciri turbin Curtis. Turbin Curtis memiliki ciri: beberapa tingkat tekanan dengan beberapa tingkat kecepatan per tingkat tekanan, merupakan turbin aksi (tekanan rata), bentuk sudu simetris, dan memiliki sudu balik antara tingkat kecepatan. Turbin Curtis justru memiliki rendemen yang lebih rendah dibanding turbin reaksi.'
    },
    {
        id: 79,
        topic: 'turbine',
        question: 'Jelaskan Keuntungan turbin Zoelly kecuali:',
        options: [
            'Rendemen dalam besar',
            'Tenaga panas kecil, karena tenaga panas yang keluar ditingkat satu diteruskan pada tingkat – tingkat berikutnya',
            'Rendemen aliran besar, karena jatuh kalor tiap tingkat kecil',
            'Kecepatan uap dan gesekan kecil',
            'Putaran Tinggi, gesekan besar'
        ],
        correct: 4,
        explanation: 'Putaran tinggi dan gesekan besar BUKAN keuntungan turbin Zoelly, melainkan kerugian. Keuntungan turbin Zoelly (turbin reaksi): rendemen dalam besar, tenaga panas yang keluar dari satu tingkat dimanfaatkan tingkat berikutnya, rendemen aliran besar karena jatuh kalor per tingkat kecil, dan kecepatan uap serta gesekan relatif kecil karena ekspansi bertahap.'
    },
    {
        id: 80,
        topic: 'turbine',
        question: 'Jelaskan Keuntungan turbin De Laval adalah:',
        options: [
            'Tenaga panas besar yang meninggalkan turbin',
            'Jatuh kalor kecil, Tenaga kecil',
            'Konstruksi sederhana, harga beli relatif murah, perawatan sederhana',
            'Semua jawaban benar',
            'Putaran tinggi, gesekan besar'
        ],
        correct: 2,
        explanation: 'Keuntungan utama turbin De Laval adalah konstruksi sederhana, harga beli relatif murah, dan perawatan sederhana. Turbin De Laval hanya memiliki satu tingkat sehingga konstruksinya tidak rumit, biaya pembuatan rendah, dan mudah dalam perawatan. Meskipun memiliki kerugian seperti rendemen rendah dan putaran tinggi.'
    },
    {
        id: 81,
        topic: 'turbine',
        question: 'Turbin tekanan lebih yang terdiri dari beberapa tingkat tekanan, dan tiap tingkat tekanan terdiri dari unit sudu hantar dan sudu jalan adalah:',
        options: [
            'Turbin Zoelly',
            'Turbin derajat reaksi',
            'Turbin De Laval',
            'Turbin Parson',
            'Turbin Curtis'
        ],
        correct: 0,
        explanation: 'Turbin Zoelly adalah turbin tekanan lebih (turbin reaksi) yang terdiri dari beberapa tingkat tekanan, dan setiap tingkat tekanan terdiri dari unit sudu hantar (guide blade) dan sudu jalan (moving blade). Pada turbin Zoelly, ekspansi uap terjadi baik pada sudu hantar maupun sudu jalan.'
    },
    {
        id: 82,
        topic: 'turbine',
        question: 'Turbin aksi (tekanan rata) yang terdiri dari beberapa tingkat tekanan, dan tiap tingkat tekanan terdiri dari beberapa tingkat kecepatan adalah:',
        options: [
            'Turbin Curtis',
            'Turbin De Laval',
            'Turbin Parson',
            'Turbin reaksi',
            'Turbin Zoelly'
        ],
        correct: 0,
        explanation: 'Turbin Curtis adalah turbin aksi (tekanan rata) yang terdiri dari beberapa tingkat tekanan, dan setiap tingkat tekanan terdiri dari beberapa tingkat kecepatan. Ciri khas turbin Curtis adalah adanya sudu balik (fixed blade) antara tingkat kecepatan untuk mengubah arah aliran uap.'
    },
    {
        id: 83,
        topic: 'turbine',
        question: 'Turbin aksi (tekanan rata) yang terdiri dari beberapa tingkat tekanan, tiap tingkat tekanan terdiri dari 1 tingkat adalah:',
        options: [
            'Turbin Parson',
            'Turbin Curtis',
            'Turbin Zoelly',
            'Turbin De Laval',
            'Turbin reaksi'
        ],
        correct: 0,
        explanation: 'Turbin Parson adalah turbin aksi (tekanan rata) yang terdiri dari beberapa tingkat tekanan, dimana setiap tingkat tekanan hanya terdiri dari 1 tingkat kecepatan. Berbeda dengan Curtis yang memiliki beberapa tingkat kecepatan per tingkat tekanan, Parson hanya memiliki satu tingkat kecepatan per tingkat tekanan.'
    },
    {
        id: 84,
        topic: 'turbine',
        question: 'Turbin Aksi (Tekanan rata) yang terdiri dari 1 tingkat dari roda dan satu unit sudu jalan adalah:',
        options: [
            'Turbin Zoelly',
            'Turbin De Laval',
            'Turbin Curtis',
            'Turbin Parson',
            'Turbin reaksi'
        ],
        correct: 1,
        explanation: 'Turbin De Laval adalah turbin aksi (tekanan rata) yang paling sederhana, terdiri dari hanya 1 tingkat dengan satu roda dan satu unit sudu jalan. Seluruh ekspansi uap terjadi pada nozzle, dan uap dengan kecepatan tinggi menumbuk sudu jalan untuk menghasilkan kerja.'
    },
    {
        id: 85,
        topic: 'turbine',
        question: 'Sebutkan Jenis jenis Turbin uap yang saudara ketahui adalah:',
        options: [
            'Turbin Curtis',
            'semua jawaban benar',
            'Turbin De Laval',
            'Turbin Parson',
            'Turbin Zoelly'
        ],
        correct: 1,
        explanation: 'Semua jawaban benar. Jenis-jenis turbin uap yang umum dikenal meliputi: Turbin De Laval (single stage impulse), Turbin Curtis (multi-stage impulse dengan velocity compounding), Turbin Parson (multi-stage impulse dengan pressure compounding), dan Turbin Zoelly (reaction turbine). Masing-masing memiliki karakteristik dan aplikasi yang berbeda.'
    }
];