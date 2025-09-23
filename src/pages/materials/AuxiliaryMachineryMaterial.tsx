import { useState, useMemo, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Link } from 'react-router-dom';

const AuxiliaryMachineryMaterialPage = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [visitedSections, setVisitedSections] = useState<Set<string>>(() => new Set(['overview']));

  const totalMaterialSections = 5; // overview, dc-motors, diesel, boiler, turbine (quiz is separate)

  useEffect(() => {
    setVisitedSections((prev) => new Set(prev).add(activeSection));
  }, [activeSection]);

  const learningProgress = useMemo(() => {
    return (visitedSections.size / totalMaterialSections) * 100;
  }, [visitedSections]);

  const renderSection = (sectionId: string, title: string, icon: string, content: JSX.Element) => (
    <div id={sectionId} className={cn("content-section", activeSection !== sectionId && "hidden")}>
      <Card className="mb-8 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-navy to-ocean text-white p-6 flex items-center gap-4">
          <div className="text-4xl">{icon}</div>
          <div>
            <CardTitle className="text-2xl font-bold">{title}</CardTitle>
            <p className="text-blue-100 text-lg">Prinsip Kerja dan Aplikasi</p>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {content}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <Card className="mb-6 shadow-lg border-b-4 border-blue-600">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-4xl font-bold text-gray-800">📚 Materi Pembelajaran</CardTitle>
              <p className="text-gray-600 mt-2">Auxiliary Machinery - Panduan Lengkap Teknik Permesinan Kapal</p>
            </div>
            <div className="text-right">
              <span className="text-6xl">⚙️</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-xl text-center">
            <h3 className="text-xl font-bold mb-3">📊 Progress Pembelajaran Anda</h3>
            <Progress value={learningProgress} className="w-full h-3 bg-blue-200" />
            <p className="mt-3 text-sm">{visitedSections.size}/{totalMaterialSections} bagian telah dipelajari ({Math.round(learningProgress)}%)</p>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Tabs */}
      <div className="sticky top-20 z-40 border-b border-gray-200 bg-white/90 backdrop-blur-sm mb-8">
        <div className="max-w-7xl mx-auto px-0 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            <Button
              variant={activeSection === 'overview' ? 'default' : 'outline'}
              onClick={() => setActiveSection('overview')}
              className={cn(activeSection === 'overview' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')}
            >
              🎯 Overview
            </Button>
            <Button
              variant={activeSection === 'dc-motors' ? 'default' : 'outline'}
              onClick={() => setActiveSection('dc-motors')}
              className={cn(activeSection === 'dc-motors' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')}
            >
              ⚡ Motor & Generator DC
            </Button>
            <Button
              variant={activeSection === 'diesel' ? 'default' : 'outline'}
              onClick={() => setActiveSection('diesel')}
              className={cn(activeSection === 'diesel' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')}
            >
              🔧 Motor Diesel
            </Button>
            <Button
              variant={activeSection === 'boiler' ? 'default' : 'outline'}
              onClick={() => setActiveSection('boiler')}
              className={cn(activeSection === 'boiler' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')}
            >
              🔥 Ketel Uap
            </Button>
            <Button
              variant={activeSection === 'turbine' ? 'default' : 'outline'}
              onClick={() => setActiveSection('turbine')}
              className={cn(activeSection === 'turbine' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')}
            >
              💨 Turbin Uap
            </Button>
            <Link to="/latihan/auxiliary-machinery">
              <Button variant="default" className="bg-green-600 text-white hover:bg-green-700">
                📝 Kuis Interaktif
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      {renderSection('overview', 'Auxiliary Machinery', '🚢', (
        <>
          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🎯 Tujuan Pembelajaran</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <ul className="list-none space-y-2 pl-0">
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Memahami prinsip kerja motor dan generator DC</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Menguasai sistem motor diesel dan komponennya</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Memahami operasi ketel uap dan treatment air</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Mengenal berbagai jenis turbin uap dan karakteristiknya</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Mampu melakukan perhitungan teknis dasar</li>
              </ul>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">📋 Struktur Materi</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="p-3 text-left">Topik</th>
                    <th className="p-3 text-left">Jumlah Soal</th>
                    <th className="p-3 text-left">Fokus Pembelajaran</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-3">⚡ Motor & Generator DC</td>
                    <td className="p-3">25 soal</td>
                    <td className="p-3">Prinsip kerja, jenis, troubleshooting</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-3">🔧 Motor Diesel</td>
                    <td className="p-3">20 soal</td>
                    <td className="p-3">Siklus kerja, komponen, perhitungan</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-3">🔥 Ketel Uap</td>
                    <td className="p-3">26 soal</td>
                    <td className="p-3">Operasi, water treatment, efisiensi</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-3">💨 Turbin Uap</td>
                    <td className="p-3">14 soal</td>
                    <td className="p-3">Jenis turbin, karakteristik, perhitungan</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gradient-to-r from-navy to-ocean text-white p-6 rounded-xl text-center">
            <h3 className="text-xl font-bold mb-4">🚀 Mulai Pembelajaran</h3>
            <p className="mb-4">Pilih topik yang ingin Anda pelajari dari menu di atas</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button onClick={() => setActiveSection('dc-motors')} className="bg-white text-navy hover:bg-gray-100">Mulai dengan Motor DC</Button>
              <Link to="/latihan/auxiliary-machinery">
                <Button className="bg-white text-navy hover:bg-gray-100">Langsung ke Kuis</Button>
              </Link>
            </div>
          </div>
        </>
      ))}

      {renderSection('dc-motors', 'Motor & Generator DC', '⚡', (
        <>
          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🔋 Prinsip Dasar Motor DC</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-green-800 mb-2">Prinsip Kerja</h4>
              <p className="text-gray-700">Motor DC bekerja berdasarkan prinsip gaya Lorentz, dimana konduktor berarus dalam medan magnet akan mengalami gaya. Arah gaya ditentukan oleh aturan tangan kanan Fleming.</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <div className="text-xl font-bold text-blue-800 mb-2">F = B × I × L</div>
              <p className="text-gray-700">F = Gaya (Newton), B = Kerapatan fluks magnet (Tesla), I = Arus (Ampere), L = Panjang konduktor (meter)</p>
            </div>
            <h4 className="font-bold text-navy mb-2 mt-6">Jenis-jenis Motor DC</h4>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="p-3 text-left">Jenis Motor</th>
                    <th className="p-3 text-left">Karakteristik</th>
                    <th className="p-3 text-left">Aplikasi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-3"><strong>Series Motor</strong></td>
                    <td className="p-3">Torque start tinggi, kecepatan bervariasi dengan beban</td>
                    <td className="p-3">Crane, elevator, traksi</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-3"><strong>Shunt Motor</strong></td>
                    <td className="p-3">Kecepatan konstan, torque proporsional dengan arus</td>
                    <td className="p-3">Pompa, fan, conveyor</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-3"><strong>Compound Motor</strong></td>
                    <td className="p-3">Kombinasi series dan shunt</td>
                    <td className="p-3">Rolling mill, punch press</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🔧 Generator DC</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-green-800 mb-2">Prinsip Kerja Generator</h4>
              <p className="text-gray-700">Generator DC mengkonversi energi mekanik menjadi energi listrik berdasarkan hukum Faraday tentang induksi elektromagnetik.</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <div className="text-xl font-bold text-blue-800 mb-2">E = ΦZNP/60A</div>
              <p className="text-gray-700">E = EMF (Volt), Φ = Fluks per pole (Weber), Z = Jumlah konduktor, N = Kecepatan (RPM), P = Jumlah pole, A = Jumlah parallel path</p>
            </div>
            <h4 className="font-bold text-navy mb-2 mt-6">Faktor yang Mempengaruhi Tegangan Generator</h4>
            <div className="bg-gray-50 p-6 rounded-lg">
              <ul className="list-none space-y-2 pl-0">
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Kekuatan medan magnet (field strength)</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Jumlah konduktor armature</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Kecepatan putaran armature</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Jumlah pole dan parallel path</li>
              </ul>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">⚠️ Troubleshooting Motor DC</h3>
            <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-orange-800 mb-2">Masalah Umum dan Solusi</h4>
              <p className="font-semibold text-gray-800">Sparking pada Commutator:</p>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Penyebab: Brush salah jenis, overload, field strength tidak tepat</li>
                <li>Solusi: Ganti brush yang sesuai, kurangi beban, adjust field</li>
              </ul>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Contoh Kasus: Series Motor Belt Putus</h4>
              <p className="text-gray-700">Ketika belt pada series motor putus, motor akan overspeed karena beban hilang. Series motor memiliki karakteristik kecepatan berbanding terbalik dengan beban.</p>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🔩 Komponen Penting</h3>
            <h4 className="font-bold text-navy mb-2 mt-6">Commutator dan Brush System</h4>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <p className="text-gray-700"><strong>Commutator:</strong> Terbuat dari hard drawn copper bars yang diisolasi dengan mica. Berfungsi mengubah arus AC menjadi DC pada generator, atau sebaliknya pada motor.</p>
              <p className="text-gray-700"><strong>Interpoles:</strong> Dipasang seri dengan armature untuk membantu komutasi dan menetralkan armature reaction.</p>
            </div>
            <h4 className="font-bold text-navy mb-2 mt-6">Fungsi Interpoles:</h4>
            <div className="bg-gray-50 p-6 rounded-lg">
              <ul className="list-none space-y-2 pl-0">
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Membantu proses komutasi</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Menetralkan armature reaction</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Mengurangi sparking pada brush</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Meningkatkan efisiensi dan umur brush</li>
              </ul>
            </div>
          </div>
        </>
      ))}

      {renderSection('diesel', 'Motor Diesel', '🔧', (
        <>
          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🔥 Prinsip Pembakaran Diesel</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-green-800 mb-2">Compression Ignition</h4>
              <p className="text-gray-700">Motor diesel menggunakan compression ignition, dimana bahan bakar terbakar akibat temperatur dan tekanan tinggi hasil kompresi udara (500-700°C). Rasio kompresi: 14:1 hingga 23:1.</p>
            </div>
            <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-orange-800 mb-2">Penyebab Engine Tidak Start</h4>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Bahan bakar tercampur air</li>
                <li>Tekanan air pendingin rendah</li>
                <li>Air starting valve macet/bocor</li>
                <li>Filter bahan bakar kotor</li>
                <li>Kompresi rendah (ring piston aus)</li>
              </ul>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🔄 Siklus Kerja Motor Diesel</h3>
            <div className="overflow-x-auto mb-4">
              <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="p-3 text-left">Jenis</th>
                    <th className="p-3 text-left">Langkah</th>
                    <th className="p-3 text-left">Putaran Crankshaft</th>
                    <th className="p-3 text-left">Power Stroke</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-3"><strong>2 Tak</strong></td>
                    <td className="p-3">2 langkah torak</td>
                    <td className="p-3">1 putaran (360°)</td>
                    <td className="p-3">1 kali per putaran</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-3"><strong>4 Tak</strong></td>
                    <td className="p-3">4 langkah torak</td>
                    <td className="p-3">2 putaran (720°)</td>
                    <td className="p-3">1 kali per 2 putaran</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h4 className="font-bold text-navy mb-2 mt-6">Siklus 4 Tak (Four Stroke)</h4>
            <div className="bg-gray-50 p-6 rounded-lg mb-4">
              <ul className="list-none space-y-2 pl-0">
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Langkah 1 - Isap:</strong> Piston turun, katup masuk terbuka, udara segar masuk</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Langkah 2 - Kompresi:</strong> Piston naik, udara dikompres hingga tekanan tinggi</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Langkah 3 - Ekspansi:</strong> Injeksi bahan bakar, pembakaran, piston turun (power stroke)</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Langkah 4 - Buang:</strong> Piston naik, katup buang terbuka, gas sisa keluar</li>
              </ul>
            </div>
            <h4 className="font-bold text-navy mb-2 mt-6">Siklus 2 Tak (Two Stroke)</h4>
            <div className="bg-gray-50 p-6 rounded-lg mb-4">
              <ul className="list-none space-y-2 pl-0">
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Langkah 1 (Upstroke):</strong> Pembilasan, kompresi, pembakaran</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Langkah 2 (Downstroke):</strong> Ekspansi, pembuangan, pembilasan</li>
              </ul>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🔩 Komponen Utama Motor Diesel</h3>
            <h4 className="font-bold text-navy mb-2 mt-6">Sistem Piston dan Connecting Rod</h4>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <p className="text-gray-700"><strong>Ring Piston Kompresi:</strong> Mencegah kebocoran gas saat kompresi untuk mempertahankan tekanan yang diperlukan pembakaran efisien.</p>
              <p className="text-gray-700"><strong>Connecting Rod:</strong> Menghubungkan piston ke crankshaft, mengkonversi gerakan linear piston menjadi gerakan rotary crankshaft.</p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Jumlah Bearing pada Motor 6 Silinder</h4>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li><strong>Main Bearing (Metal Duduk):</strong> 7 buah</li>
                <li><strong>Connecting Rod Bearing (Metal Jalan):</strong> 6 buah</li>
              </ul>
            </div>
            <h4 className="font-bold text-navy mb-2 mt-6">Sistem Injeksi</h4>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <p className="text-gray-700"><strong>Fungsi Injector:</strong> Mengabutkan (atomizing) bahan bakar dengan tekanan tinggi sehingga terbentuk kabut halus yang dapat bercampur dengan udara panas dan terbakar merata.</p>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">📊 Perhitungan Teknis</h3>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Tekanan Rata-rata Efektif (Pme)</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">Pme = (Pe × 60) / (Vs × n × i)</div>
              <p className="text-gray-700">Pe = Daya efektif (kW), Vs = Volume langkah (m³), n = Putaran (RPM), i = Jumlah silinder</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Daya Indikator (Pi)</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">Pi = (Pmi × Vs × n × i) / 60</div>
              <p className="text-gray-700">Pmi = Tekanan rata-rata indikator (Pa), untuk motor 2 tak</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Daya Efektif (Pe)</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">Pe = Pi × ηm</div>
              <p className="text-gray-700">ηm = Rendemen mekanis</p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Contoh Perhitungan</h4>
              <p className="text-gray-700"><strong>Data:</strong> Motor 2 tak, 6 silinder, D=600mm, L=800mm, n=2,08 rps, Pmi=6,8 bar, ηm=85%</p>
              <p className="text-gray-700"><strong>Vs:</strong> π×D²×L/4 = π×0,6²×0,8/4 = 0,226 m³</p>
              <p className="text-gray-700"><strong>Pi:</strong> (6,8×10⁵×0,226×2,08×6)/60 = 793,42 kW</p>
              <p className="text-gray-700"><strong>Pe:</strong> 793,42×0,85 = 674,11 kW</p>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">⚠️ Troubleshooting</h3>
            <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-orange-800 mb-2">Surging pada Turbocharger</h4>
              <p className="text-gray-700"><strong>Penyebab Utama:</strong> Katup buang tidak terbuka dengan benar</p>
              <p className="text-gray-700"><strong>Akibat:</strong> Aliran gas buang tidak stabil, tekanan berfluktuasi, turbocharger bergetar</p>
            </div>
            <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-orange-800 mb-2">Kebakaran di Scavenge Air Box (Motor 2 Tak)</h4>
              <p className="text-gray-700"><strong>Penyebab:</strong></p>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Ring piston macet atau patah (blow-by)</li>
                <li>Minyak pelumas berlebihan atau timing salah</li>
                <li>Ruang udara bilas kotor</li>
                <li>Cylinder liner dan ring piston aus</li>
              </ul>
            </div>
          </div>
        </>
      ))}

      {renderSection('boiler', 'Ketel Uap', '🔥', (
        <>
          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🚰 Water Treatment</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-green-800 mb-2">Pentingnya Kualitas Air Ketel</h4>
              <p className="text-gray-700">Air ketel harus bebas dari kontaminan yang dapat menyebabkan korosi, scale formation, dan penurunan efisiensi. Treatment yang tepat sangat penting untuk operasi yang aman dan efisien.</p>
            </div>
            <h4 className="font-bold text-navy mb-2 mt-6">Parameter Kualitas Air</h4>
            <div className="overflow-x-auto mb-4">
              <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="p-3 text-left">Parameter</th>
                    <th className="p-3 text-left">Standar</th>
                    <th className="p-3 text-left">Dampak jika Tidak Sesuai</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-3"><strong>pH</strong></td>
                    <td className="p-3">10,5 - 11,5 (max 11)</td>
                    <td className="p-3">pH rendah: korosi, pH tinggi: caustic embrittlement</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-3"><strong>Oksigen (O₂)</strong></td>
                    <td className="p-3">&lt; 0,1 ppm</td>
                    <td className="p-3">Korosi oksidasi pada material besi</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-3"><strong>CO₂</strong></td>
                    <td className="p-3">Minimal</td>
                    <td className="p-3">Membentuk asam karbonat, menurunkan pH</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-3"><strong>Chloride</strong></td>
                    <td className="p-3">&lt; 1 ppm</td>
                    <td className="p-3">Pitting corrosion, stress corrosion cracking</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h4 className="font-bold text-navy mb-2 mt-6">Reaksi Kimia Treatment</h4>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Penghilangan Kesadahan Sementara</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">Ca(HCO₃)₂ + Na₂CO₃ → CaCO₃↓ + 2NaHCO₃</div>
              <p className="text-gray-700">Kalsium bikarbonat + Soda → Kalsium karbonat (mengendap) + Sodium bikarbonat</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Penghilangan Kesadahan Tetap</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">CaSO₄ + Na₂CO₃ → CaCO₃↓ + Na₂SO₄</div>
              <p className="text-gray-700">Kalsium sulfat + Soda → Kalsium karbonat (mengendap) + Sodium sulfat</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Penghilangan Oksigen</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">2Na₂SO₃ + O₂ → 2Na₂SO₄</div>
              <p className="text-gray-700">Sodium sulfit + Oksigen → Sodium sulfat</p>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🔧 Appendix Ketel Uap</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-green-800 mb-2">Peralatan Wajib Berdasarkan Undang-undang Uap</h4>
              <p className="text-gray-700">Setiap ketel uap harus dilengkapi dengan appendix untuk operasi yang aman dan efisien.</p>
            </div>
            <h4 className="font-bold text-navy mb-2 mt-6">Appendix Ruang Uap</h4>
            <div className="bg-gray-50 p-6 rounded-lg mb-4">
              <ul className="list-none space-y-2 pl-0">
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Manometer:</strong> Mengukur tekanan uap</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>2 Katup Keamanan:</strong> Proteksi overpressure (redundancy)</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Katup Uap Utama:</strong> Kontrol distribusi uap</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Katup Cerat Udara:</strong> Mengeluarkan udara dari sistem</li>
              </ul>
            </div>
            <h4 className="font-bold text-navy mb-2 mt-6">Appendix Ruang Air</h4>
            <div className="bg-gray-50 p-6 rounded-lg mb-4">
              <ul className="list-none space-y-2 pl-0">
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Gelas Penduga:</strong> Menunjukkan level air</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Katup Pengisian:</strong> Mengisi air ke ketel</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Katup Spui/Blowdown:</strong> Membuang air dan endapan</li>
              </ul>
            </div>
            <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-orange-800 mb-2">Persiapan Operasi Ketel</h4>
              <p className="font-semibold text-gray-800">Yang HARUS dilakukan:</p>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Tutup kran blowdown</li>
                <li>Buka katup pengisian</li>
                <li>Tutup katup utama</li>
                <li>Pastikan gelas penduga berfungsi</li>
              </ul>
              <p className="font-semibold text-red-800 mt-2">JANGAN PERNAH: Tutup katup keamanan saat operasi!</p>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🏭 Jenis Ketel Uap</h3>
            <div className="overflow-x-auto mb-4">
              <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="p-3 text-left">Jenis</th>
                    <th className="p-3 text-left">Prinsip</th>
                    <th className="p-3 text-left">Keunggulan</th>
                    <th className="p-3 text-left">Aplikasi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-3"><strong>Ketel Pipa Api</strong></td>
                    <td className="p-3">Gas panas dalam pipa, air di luar</td>
                    <td className="p-3">Konstruksi sederhana, biaya rendah</td>
                    <td className="p-3">Kapasitas kecil-menengah</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-3"><strong>Ketel Pipa Air</strong></td>
                    <td className="p-3">Air dalam pipa, gas panas di luar</td>
                    <td className="p-3">Efisiensi tinggi, tekanan tinggi</td>
                    <td className="p-3">Kapasitas besar, power plant</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">📊 Perhitungan Efisiensi Ketel</h3>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Rendemen Ketel</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">η = (Panas Berguna / Panas Masuk) × 100%</div>
              <p className="text-gray-700">Panas Berguna = ms × (h₁ - h₂)</p>
              <p className="text-gray-700">Panas Masuk = mbb × LHV</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Kelipatan Penguapan</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">Kelipatan Penguapan = (h₁ - h₂) / 2257</div>
              <p className="text-gray-700">2257 kJ/kg = panas laten penguapan air pada 100°C, 1 atm</p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Contoh Perhitungan</h4>
              <p className="text-gray-700"><strong>Data:</strong> Produksi uap 9300 kg/jam, konsumsi BB 720 kg/jam, h₁=3230 kJ/kg, h₂=417 kJ/kg, LHV=40,8 MJ/kg</p>
              <p className="text-gray-700"><strong>Panas Berguna:</strong> 9300 × (3230-417) = 26.160.900 kJ/jam</p>
              <p className="text-gray-700"><strong>Panas Masuk:</strong> 720 × 40.800 = 29.376.000 kJ/jam</p>
              <p className="text-gray-700"><strong>Rendemen:</strong> (26.160.900 / 29.376.000) × 100% = 89%</p>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🔄 Peralatan Pendukung</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-green-800 mb-2">Economizer</h4>
              <p className="text-gray-700"><strong>Fungsi:</strong> Memanaskan air pengisi menggunakan gas buang untuk meningkatkan efisiensi</p>
              <p className="text-gray-700"><strong>Sumber Panas:</strong> Gas buang dari dapur ketel (furnace)</p>
              <p className="text-gray-700"><strong>Keuntungan:</strong> Mengurangi energi yang diperlukan untuk penguapan</p>
            </div>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-green-800 mb-2">Superheater</h4>
              <p className="text-gray-700"><strong>Fungsi:</strong> Memanaskan uap jenuh menjadi uap panas lanjut</p>
              <p className="text-gray-700"><strong>Keuntungan:</strong> Meningkatkan efisiensi turbin, mengurangi kondensasi</p>
            </div>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-green-800 mb-2">Preheater</h4>
              <p className="text-gray-700"><strong>Fungsi:</strong> Memanaskan udara pembakaran</p>
              <p className="text-gray-700"><strong>Sumber Panas:</strong> Gas buang dari dapur ketel</p>
              <p className="text-gray-700"><strong>Keuntungan:</strong> Meningkatkan efisiensi pembakaran</p>
            </div>
          </div>
        </>
      ))}

      {renderSection('turbine', 'Turbin Uap', '💨', (
        <>
          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">⚙️ Klasifikasi Turbin Uap</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-green-800 mb-2">Berdasarkan Prinsip Kerja</h4>
              <p className="text-gray-700"><strong>Turbin Aksi (Impulse):</strong> Ekspansi uap hanya terjadi pada nozzle/sudu hantar</p>
              <p className="text-gray-700"><strong>Turbin Reaksi:</strong> Ekspansi uap terjadi pada sudu hantar dan sudu jalan</p>
            </div>
            <div className="overflow-x-auto mb-4">
              <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="p-3 text-left">Jenis Turbin</th>
                    <th className="p-3 text-left">Prinsip</th>
                    <th className="p-3 text-left">Tingkat</th>
                    <th className="p-3 text-left">Karakteristik</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-3"><strong>De Laval</strong></td>
                    <td className="p-3">Aksi</td>
                    <td className="p-3">1 tingkat</td>
                    <td className="p-3">Sederhana, murah, rendemen rendah</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-3"><strong>Curtis</strong></td>
                    <td className="p-3">Aksi</td>
                    <td className="p-3">Multi tingkat kecepatan</td>
                    <td className="p-3">Velocity compounding, sudu balik</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-3"><strong>Parson</strong></td>
                    <td className="p-3">Aksi</td>
                    <td className="p-3">Multi tingkat tekanan</td>
                    <td className="p-3">Pressure compounding</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-3"><strong>Zoelly</strong></td>
                    <td className="p-3">Reaksi</td>
                    <td className="p-3">Multi tingkat</td>
                    <td className="p-3">Rendemen tinggi, konstruksi kompleks</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🔧 Komponen Turbin</h3>
            <h4 className="font-bold text-navy mb-2 mt-6">Turbin Curtis</h4>
            <div className="bg-gray-50 p-6 rounded-lg mb-4">
              <h4 className="font-bold text-gray-800 mb-2">Bagian Utama:</h4>
              <ul className="list-none space-y-2 pl-0">
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Pipa Pancar (Nozzle):</strong> Mengarahkan aliran uap ke sudu</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Sudu Jalan (Moving Blade):</strong> Berputar dengan rotor</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Sudu Balik (Fixed Blade):</strong> Mengubah arah aliran uap</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold"><strong>Poros Turbin (Rotor):</strong> Poros utama turbin</li>
              </ul>
            </div>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-green-800 mb-2">Ciri-ciri Turbin Curtis</h4>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li>Beberapa tingkat tekanan, tiap tingkat memiliki beberapa tingkat kecepatan</li>
                <li>Merupakan turbin aksi (tekanan rata)</li>
                <li>Bentuk sudu simetris</li>
                <li>Ada sudu balik antara tingkat kecepatan berurutan</li>
              </ul>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">📊 Perhitungan Turbin</h3>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Kecepatan Mutlak Masuk Sudu</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">C₁ = 44,7 √Ho</div>
              <p className="text-gray-700">C₁ = Kecepatan mutlak (m/s), Ho = Jatuh kalor total (kJ/kg)</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Kecepatan Keliling</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">U = π × D × n</div>
              <p className="text-gray-700">U = Kecepatan keliling (m/s), D = Diameter (m), n = Putaran (rps)</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Rendemen Aliran Maksimum</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">ηs max = cos²α</div>
              <p className="text-gray-700">α = Sudut pancar uap</p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Contoh: Turbin Curtis 3 Tingkat Kecepatan</h4>
              <p className="text-gray-700"><strong>Data:</strong> U = 125 m/s, cos α = 0,85</p>
              <p className="text-gray-700"><strong>Rendemen Aliran:</strong> ηs max = (0,85)² = 0,7225 = 72,25%</p>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">⚖️ Perbandingan Jenis Turbin</h3>
            <h4 className="font-bold text-navy mb-2 mt-6">Keuntungan Turbin De Laval</h4>
            <div className="bg-gray-50 p-6 rounded-lg mb-4">
              <ul className="list-none space-y-2 pl-0">
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Konstruksi sederhana</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Harga beli relatif murah</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Perawatan sederhana</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Cocok untuk aplikasi kecil</li>
              </ul>
            </div>
            <h4 className="font-bold text-navy mb-2 mt-6">Keuntungan Turbin Zoelly (Reaksi)</h4>
            <div className="bg-gray-50 p-6 rounded-lg mb-4">
              <ul className="list-none space-y-2 pl-0">
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Rendemen dalam besar</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Tenaga panas kecil (energi dimanfaatkan bertahap)</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Rendemen aliran besar (jatuh kalor per tingkat kecil)</li>
                <li className="relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-green-500 before:font-bold">Kecepatan uap dan gesekan relatif kecil</li>
              </ul>
            </div>
            <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-orange-800 mb-2">Kerugian Turbin</h4>
              <ul className="list-disc list-inside text-gray-700 ml-4">
                <li><strong>De Laval:</strong> Rendemen rendah, putaran sangat tinggi, gesekan besar</li>
                <li><strong>Curtis:</strong> Rendemen lebih rendah dari reaksi, konstruksi lebih kompleks dari De Laval</li>
                <li><strong>Zoelly:</strong> Konstruksi kompleks, biaya tinggi, perawatan rumit</li>
              </ul>
            </div>
          </div>

          <div className="section mb-8">
            <h3 className="text-xl font-bold text-navy mb-4 border-l-4 border-navy pl-4">🔬 Derajat Reaksi</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-4">
              <h4 className="font-bold text-green-800 mb-2">Definisi</h4>
              <p className="text-gray-700"><strong>Derajat Reaksi</strong> adalah perbandingan antara usaha aliran berguna pada sudu jalan terhadap usaha total aliran berguna pada tiap tingkat tekanan ganda.</p>
              <p className="text-gray-700">Derajat reaksi menunjukkan seberapa besar ekspansi uap yang terjadi pada sudu jalan dibandingkan total ekspansi pada satu tingkat.</p>
            </div>
            <div className="bg-blue-50 border-2 border-blue-500 p-6 rounded-lg text-center mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Derajat Reaksi</h4>
              <div className="text-xl font-bold text-blue-800 mb-2">R = (Usaha pada Sudu Jalan) / (Usaha Total per Tingkat)</div>
              <p className="text-gray-700">R = 0 untuk turbin aksi murni, R = 0,5 untuk turbin reaksi 50%</p>
            </div>
          </div>
        </>
      ))}

      {/* Footer for the material page */}
      <div className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-xl font-bold mb-2">📚 Materi Pembelajaran Auxiliary Machinery</h3>
          <p className="text-gray-300 mb-4">ATT IV - Function 1 - Operate main and auxiliary machinery</p>
          <div className="flex justify-center gap-4 text-sm">
            <span className="bg-blue-600 px-3 py-1 rounded">STCW Compliant</span>
            <span className="bg-green-600 px-3 py-1 rounded">Comprehensive Learning</span>
            <span className="bg-purple-600 px-3 py-1 rounded">Interactive Content</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuxiliaryMachineryMaterialPage;