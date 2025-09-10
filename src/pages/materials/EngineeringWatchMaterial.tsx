import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const EngineeringWatchMaterialPage = () => {
  const [activeSection, setActiveSection] = useState('overview');

  const renderSection = (sectionId: string, title: string, icon: string, content: JSX.Element) => (
    <div id={sectionId} className={cn("content-section", activeSection !== sectionId && "hidden")}>
      <Card className="mb-8 shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <span className="text-blue-600">{icon}</span> <span>{title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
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
              <CardTitle className="text-4xl font-bold text-gray-800">📚 Materi Ajar Engineering Watch</CardTitle>
              <p className="text-gray-600 mt-2">ATT IV - Function 1 - Maintain a safe engineering watch</p>
              <div className="flex items-center gap-4 mt-3">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">STCW Compliant</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Comprehensive</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-6xl">⚙️</span>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Navigation */}
      <div className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-sm mb-8">
        <div className="max-w-7xl mx-auto px-0 py-4">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={activeSection === 'overview' ? 'default' : 'outline'}
              onClick={() => setActiveSection('overview')}
              className={cn(activeSection === 'overview' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')}
            >
              Overview
            </Button>
            <Button
              variant={activeSection === 'watchkeeping' ? 'default' : 'outline'}
              onClick={() => setActiveSection('watchkeeping')}
              className={cn(activeSection === 'watchkeeping' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')}
            >
              Dinas Jaga
            </Button>
            <Button
              variant={activeSection === 'systems' ? 'default' : 'outline'}
              onClick={() => setActiveSection('systems')}
              className={cn(activeSection === 'systems' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')}
            >
              Sistem Kapal
            </Button>
            <Button
              variant={activeSection === 'safety' ? 'default' : 'outline'}
              onClick={() => setActiveSection('safety')}
              className={cn(activeSection === 'safety' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')}
            >
              Keselamatan
            </Button>
            <Button
              variant={activeSection === 'procedures' ? 'default' : 'outline'}
              onClick={() => setActiveSection('procedures')}
              className={cn(activeSection === 'procedures' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')}
            >
              Prosedur
            </Button>
            <Button
              variant={activeSection === 'regulations' ? 'default' : 'outline'}
              onClick={() => setActiveSection('regulations')}
              className={cn(activeSection === 'regulations' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300')}
            >
              Peraturan
            </Button>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      {renderSection('overview', 'Overview Function 1 - Engineering Watch', '🎯', (
        <>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">🎯 Tujuan Pembelajaran</h3>
              <ul className="space-y-2">
                <li>• Memahami prinsip dinas jaga mesin yang aman</li>
                <li>• Menguasai sistem-sistem utama kapal</li>
                <li>• Memahami prosedur keselamatan</li>
                <li>• Mengetahui peraturan internasional</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">📋 Kompetensi yang Dicapai</h3>
              <ul className="space-y-2">
                <li>• Melaksanakan dinas jaga mesin dengan aman</li>
                <li>• Mengoperasikan sistem permesinan</li>
                <li>• Menangani situasi darurat</li>
                <li>• Memahami tanggung jawab perwira mesin</li>
              </ul>
            </div>
          </div>
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📖 Struktur Materi</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-600 mb-2">Bagian 1: Dinas Jaga</h4>
                <p className="text-sm text-gray-600">Sistem jaga, pembagian waktu, serah terima</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-600 mb-2">Bagian 2: Sistem Kapal</h4>
                <p className="text-sm text-gray-600">Mesin utama, sistem bantu, identifikasi pipa</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-600 mb-2">Bagian 3: Keselamatan</h4>
                <p className="text-sm text-gray-600">Prosedur darurat, sinyal bahaya, pencegahan</p>
              </div>
            </div>
          </div>
        </>
      ))}

      {renderSection('watchkeeping', 'Sistem Dinas Jaga Mesin', '⏰', (
        <>
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🔄 Jenis-jenis Dinas Jaga</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-l-4 border-blue-500 bg-blue-50 p-6 rounded-r-lg">
                <h4 className="font-bold text-blue-800 mb-3">1. Jaga Laut (Sea Watch)</h4>
                <p className="text-gray-700 mb-3">Dilaksanakan saat kapal berlayar dengan sistem 4 jam bergantian.</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Pengoperasian permesinan selama berlayar</li>
                  <li>• Sistem 3 kelompok jaga</li>
                  <li>• Rotasi setiap 4 jam</li>
                </ul>
              </div>
              <div className="border-l-4 border-green-500 bg-green-50 p-6 rounded-r-lg">
                <h4 className="font-bold text-green-800 mb-3">2. Jaga Pelabuhan (Port Watch)</h4>
                <p className="text-gray-700 mb-3">Dilaksanakan saat kapal sandar atau berlabuh jangkar.</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Jaga 24 jam secara bergantian</li>
                  <li>• Memungkinkan crew beristirahat</li>
                  <li>• Siaga untuk operasi pelabuhan</li>
                </ul>
              </div>
              <div className="border-l-4 border-orange-500 bg-orange-50 p-6 rounded-r-lg">
                <h4 className="font-bold text-orange-800 mb-3">3. Jaga Khusus (Special Watch)</h4>
                <p className="text-gray-700 mb-3">Tidak mengacu pada jadwal tetap, disesuaikan dengan kegiatan khusus.</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Perbaikan di galangan/dok</li>
                  <li>• Maintenance khusus</li>
                  <li>• Operasi non-rutin</li>
                </ul>
              </div>
              <div className="border-l-4 border-red-500 bg-red-50 p-6 rounded-r-lg">
                <h4 className="font-bold text-red-800 mb-3">4. Jaga Darurat (Emergency Watch)</h4>
                <p className="text-gray-700 mb-3">Dilaksanakan saat kondisi darurat atau penyelamatan.</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Cuaca buruk/badai</li>
                  <li>• Kebakaran atau kandas</li>
                  <li>• Tindakan penyelamatan</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🕐 Pembagian Jam Jaga Laut</h3>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                  <h4 className="font-bold text-blue-600 mb-2">Masinis III</h4>
                  <div className="text-2xl font-bold text-gray-800 mb-2">04:00 - 08:00</div>
                  <div className="text-2xl font-bold text-gray-800 mb-2">16:00 - 20:00</div>
                  <p className="text-sm text-gray-600">Third Engineer</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                  <h4 className="font-bold text-green-600 mb-2">Masinis I</h4>
                  <div className="text-2xl font-bold text-gray-800 mb-2">08:00 - 12:00</div>
                  <div className="text-2xl font-bold text-gray-800 mb-2">20:00 - 24:00</div>
                  <p className="text-sm text-gray-600">First Engineer</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                  <h4 className="font-bold text-purple-600 mb-2">Masinis II</h4>
                  <div className="text-2xl font-bold text-gray-800 mb-2">00:00 - 04:00</div>
                  <div className="text-2xl font-bold text-gray-800 mb-2">12:00 - 16:00</div>
                  <p className="text-sm text-gray-600">Second Engineer</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🔄 Prosedur Serah Terima Jaga</h3>
            <div className="bg-gradient-to-br from-orange-500 to-amber-600 text-white p-6 rounded-xl mb-4">
              <h4 className="font-bold mb-3">⚠️ Waktu Serah Terima</h4>
              <p>Regu pengganti harus berada di kamar mesin <strong>minimal 15 menit</strong> sebelum jam jaga dimulai.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-3">📋 Yang Harus Dilakukan Jaga Lama:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Melaporkan kondisi permesinan terkini</li>
                  <li>• Menjelaskan masalah atau kelainan</li>
                  <li>• Menyerahkan instruksi khusus</li>
                  <li>• Memastikan log book terisi lengkap</li>
                  <li>• Menandatangani log book</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-3">📝 Yang Harus Dilakukan Jaga Baru:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Membaca perintah tetap Chief Engineer</li>
                  <li>• Memahami instruksi khusus</li>
                  <li>• Memeriksa kondisi kamar mesin</li>
                  <li>• Mengonfirmasi pemahaman</li>
                  <li>• Mengambil alih tanggung jawab</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">👥 Hierarki dan Tanggung Jawab</h3>
            <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-xl">
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold">KKM</div>
                  <div>
                    <h4 className="font-bold text-gray-800">Kepala Kamar Mesin (Chief Engineer)</h4>
                    <p className="text-sm text-gray-600">Mengatur semua crew dan perwira mesin, bertanggung jawab atas semua peralatan kamar mesin</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">M1</div>
                  <div>
                    <h4 className="font-bold text-gray-800">Masinis I (First Engineer)</h4>
                    <p className="text-sm text-gray-600">Mengepalai crew/perwira mesin, bertanggung jawab terhadap mesin induk</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">M2</div>
                  <div>
                    <h4 className="font-bold text-gray-800">Masinis II (Second Engineer)</h4>
                    <p className="text-sm text-gray-600">Bertanggung jawab terhadap permesinan bantu dan sistem pendukung</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">M3</div>
                  <div>
                    <h4 className="font-bold text-gray-800">Masinis III (Third Engineer)</h4>
                    <p className="text-sm text-gray-600">Bertanggung jawab terhadap pompa-pompa, winch, mesin jangkar, dan kompresor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ))}

      {renderSection('systems', 'Sistem-sistem Kapal', '🔧', (
        <>
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🎨 Sistem Kode Warna Pipa</h3>
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white p-6 rounded-xl mb-4">
              <h4 className="font-bold mb-3">💡 Tujuan Kode Warna</h4>
              <p>Kode warna pipa bertujuan untuk identifikasi cepat jenis fluida yang mengalir dalam pipa, sehingga mempermudah masinis dalam operasional dan maintenance.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-red-500 text-white p-4 rounded-lg text-center">
                <h4 className="font-bold mb-2">🔴 MERAH</h4>
                <p className="text-sm">Fuel Oil<br/>(Bahan Bakar Minyak)</p>
              </div>
              <div className="bg-yellow-500 text-white p-4 rounded-lg text-center">
                <h4 className="font-bold mb-2">🟡 KUNING</h4>
                <p className="text-sm">Lubrication Oil<br/>(Minyak Pelumas)</p>
              </div>
              <div className="bg-blue-500 text-white p-4 rounded-lg text-center">
                <h4 className="font-bold mb-2">🔵 BIRU</h4>
                <p className="text-sm">Sea Water<br/>(Air Laut)</p>
              </div>
              <div className="bg-green-500 text-white p-4 rounded-lg text-center">
                <h4 className="font-bold mb-2">🟢 HIJAU</h4>
                <p className="text-sm">Fresh Water<br/>(Air Tawar)</p>
              </div>
              <div className="bg-gray-500 text-white p-4 rounded-lg text-center">
                <h4 className="font-bold mb-2">⚫ ABU-ABU</h4>
                <p className="text-sm">Compressed Air<br/>(Udara Tekan)</p>
              </div>
              <div className="bg-gray-400 text-white p-4 rounded-lg text-center">
                <h4 className="font-bold mb-2">⚪ PERAK</h4>
                <p className="text-sm">Steam<br/>(Uap)</p>
              </div>
              <div className="bg-orange-500 text-white p-4 rounded-lg text-center">
                <h4 className="font-bold mb-2">🟠 ORANGE</h4>
                <p className="text-sm">Hydraulic Oil<br/>(Minyak Hidrolik)</p>
              </div>
              <div className="bg-black text-white p-4 rounded-lg text-center">
                <h4 className="font-bold mb-2">⚫ HITAM</h4>
                <p className="text-sm">Bilges<br/>(Air Got)</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">⚙️ Sistem Permesinan Utama</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-l-4 border-blue-500 bg-blue-50 p-6 rounded-r-lg">
                <h4 className="font-bold text-blue-800 mb-3">🚢 Sistem Mesin Induk</h4>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Fuel Oil System:</strong> Suplai bahan bakar ke mesin</li>
                  <li><strong>Lub Oil System:</strong> Pelumasan komponen mesin</li>
                  <li><strong>Cooling System:</strong> Pendinginan mesin</li>
                  <li><strong>Starting Air System:</strong> Udara start mesin</li>
                  <li><strong>Exhaust System:</strong> Pembuangan gas sisa</li>
                </ul>
              </div>
              <div className="border-l-4 border-green-500 bg-green-50 p-6 rounded-r-lg">
                <h4 className="font-bold text-green-800 mb-3">🔌 Sistem Bantu</h4>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Generator Set:</strong> Pembangkit listrik kapal</li>
                  <li><strong>Air Compressor:</strong> Penghasil udara tekan</li>
                  <li><strong>Fresh Water Generator:</strong> Pembuat air tawar</li>
                  <li><strong>Pumps:</strong> Berbagai pompa sistem</li>
                  <li><strong>Boiler:</strong> Penghasil uap (jika ada)</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">💧 Fresh Water Generator</h3>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-blue-800 mb-3">🔄 Prinsip Kerja</h4>
                  <ol className="space-y-2 text-gray-700">
                    <li>1. Air laut dipanaskan dalam evaporator</li>
                    <li>2. Air berubah menjadi uap</li>
                    <li>3. Uap masuk ke kondensor</li>
                    <li>4. <strong>Kondensor:</strong> Uap diubah kembali menjadi air distilasi</li>
                    <li>5. Air tawar siap digunakan</li>
                  </ol>
                </div>
                <div>
                  <h4 className="font-bold text-blue-800 mb-3">⚡ Komponen Utama</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• <strong>Evaporator:</strong> Tempat penguapan</li>
                    <li>• <strong>Kondensor:</strong> Tempat kondensasi</li>
                    <li>• <strong>Feed Pump:</strong> Pompa air laut</li>
                    <li>• <strong>Ejector:</strong> Penyedot udara</li>
                    <li>• <strong>Salinometer:</strong> Pengukur kadar garam</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🛢️ Sistem Tangki Kapal</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-bold text-blue-800 mb-3">⚖️ Ballast Tank</h4>
                <p className="text-gray-700 mb-2">Fungsi:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Mengatur draft kapal</li>
                  <li>• Menjaga stabilitas</li>
                  <li>• Mengatur trim kapal</li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h4 className="font-bold text-green-800 mb-3">🛡️ Double Bottom</h4>
                <p className="text-gray-700 mb-2">Fungsi:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Perlindungan dari kandas</li>
                  <li>• Mencegah air masuk kapal</li>
                  <li>• Konstruksi dasar ganda</li>
                </ul>
              </div>
              <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
                <h4 className="font-bold text-yellow-800 mb-3">🛢️ Slop Tank</h4>
                <p className="text-gray-700 mb-2">Fungsi:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Menampung campuran berminyak</li>
                  <li>• Sisa pembersihan tangki</li>
                  <li>• Waste mengandung minyak</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-500">
                <h4 className="font-bold text-purple-800 mb-3">🗑️ Sludge Tank</h4>
                <p className="text-gray-700 mb-2">Fungsi:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Menampung lumpur minyak</li>
                  <li>• Hasil purifikasi</li>
                  <li>• Waste berminyak kental</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-gray-500">
                <h4 className="font-bold text-gray-800 mb-3">💧 Bilge Tank</h4>
                <p className="text-gray-700 mb-2">Fungsi:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Menampung air got</li>
                  <li>• Air bocoran kamar mesin</li>
                  <li>• Dipompa melalui OWS</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                <h4 className="font-bold text-red-800 mb-3">⛽ Daily Tank</h4>
                <p className="text-gray-700 mb-2">Fungsi:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Suplai bahan bakar harian</li>
                  <li>• Tangki siap pakai</li>
                  <li>• Dekat dengan mesin</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🌊 Oily Water Separator (OWS)</h3>
            <div className="bg-gradient-to-br from-orange-500 to-amber-600 text-white p-6 rounded-xl mb-4">
              <h4 className="font-bold mb-3">⚠️ Peraturan MARPOL</h4>
              <p>Kandungan minyak maksimum yang diizinkan dalam pembuangan bilge water adalah <strong>15 ppm</strong></p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-3">🔧 Fungsi OWS</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Memisahkan minyak dari air bilge</li>
                  <li>• Memenuhi standar MARPOL Annex I</li>
                  <li>• Mencegah pencemaran laut</li>
                  <li>• Monitoring kandungan minyak</li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-bold text-green-800 mb-3">📊 Proses Pemisahan</h4>
                <ol className="space-y-2 text-gray-700">
                  <li>1. Air bilge masuk ke separator</li>
                  <li>2. Proses gravitasi dan koalesen</li>
                  <li>3. Minyak terpisah ke atas</li>
                  <li>4. Air bersih keluar (max 15 ppm)</li>
                </ol>
              </div>
            </div>
          </div>
        </>
      ))}

      {renderSection('safety', 'Keselamatan dan Prosedur Darurat', '🚨', (
        <>
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">📢 Sinyal Darurat</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                <h4 className="font-bold text-red-800 mb-3">🔥 Kebakaran</h4>
                <div className="text-center mb-3">
                  <div className="text-3xl font-bold text-red-600">7 Pendek + 1 Panjang</div>
                  <p className="text-sm text-gray-600">Secara terus-menerus</p>
                </div>
                <p className="text-gray-700">Isyarat untuk kondisi kebakaran di kapal</p>
              </div>
              <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
                <h4 className="font-bold text-orange-800 mb-3">🆘 Abandon Ship</h4>
                <div className="text-center mb-3">
                  <div className="text-3xl font-bold text-orange-600">7 Pendek + 1 Panjang</div>
                  <p className="text-sm text-gray-600">Secara terus-menerus</p>
                </div>
                <p className="text-gray-700">Isyarat untuk meninggalkan kapal</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-bold text-blue-800 mb-3">🏊 Man Overboard</h4>
                <div className="text-center mb-3">
                  <div className="text-3xl font-bold text-blue-600">1 Pendek + 1 Panjang</div>
                  <p className="text-sm text-gray-600">Secara terus-menerus</p>
                </div>
                <p className="text-gray-700">Isyarat orang jatuh ke laut</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🔥 Prosedur Kebakaran</h3>
            <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-500">
              <h4 className="font-bold text-red-800 mb-4">🚨 Langkah-langkah Darurat Kebakaran</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-semibold text-red-700 mb-3">📋 Prioritas Utama:</h5>
                  <ol className="space-y-2 text-gray-700">
                    <li>1. <strong>Bunyikan alarm kebakaran</strong></li>
                    <li>2. Beritahu penjaga jembatan</li>
                    <li>3. Matikan kipas ventilasi</li>
                    <li>4. Tutup semua penutup ventilasi</li>
                    <li>5. Upaya pemadaman api</li>
                  </ol>
                </div>
                <div>
                  <h5 className="font-semibold text-red-700 mb-3">🧯 Alat Pemadam:</h5>
                  <ul className="space-y-2 text-gray-700">
                    <li>• CO₂ untuk ruang mesin</li>
                    <li>• Foam untuk minyak</li>
                    <li>• Water spray untuk pendinginan</li>
                    <li>• Dry powder untuk listrik</li>
                    <li>• Fixed fire fighting system</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🛡️ Peralatan Keselamatan</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">🚪</div>
                <h4 className="font-bold text-blue-800 mb-2">Emergency Exit</h4>
                <p className="text-sm text-gray-600">Pintu darurat untuk evakuasi</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">🛤️</div>
                <h4 className="font-bold text-green-800 mb-2">Escape Route</h4>
                <p className="text-sm text-gray-600">Jalur evakuasi darurat</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">🚨</div>
                <h4 className="font-bold text-yellow-800 mb-2">Fire Alarm</h4>
                <p className="text-sm text-gray-600">Sistem alarm kebakaran</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">🧯</div>
                <h4 className="font-bold text-red-800 mb-2">Fire Extinguisher</h4>
                <p className="text-sm text-gray-600">Alat pemadam api portabel</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">⚠️ Prosedur Keselamatan Umum</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 text-white p-6 rounded-xl">
                <h4 className="font-bold mb-3">🚫 Yang DILARANG</h4>
                <ul className="space-y-2">
                  <li>• Menutup aliran pendingin saat mesin beroperasi</li>
                  <li>• Mengoperasikan peralatan tanpa pengetahuan</li>
                  <li>• Mengabaikan alarm atau peringatan</li>
                  <li>• Bekerja sendirian di area berbahaya</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6 rounded-xl">
                <h4 className="font-bold mb-3">✅ Yang HARUS Dilakukan</h4>
                <ul className="space-y-2">
                  <li>• Selalu gunakan APD yang sesuai</li>
                  <li>• Laporkan kondisi tidak normal</li>
                  <li>• Ikuti prosedur keselamatan</li>
                  <li>• Minta bantuan jika tidak yakin</li>
                </ul>
              </div>
            </div>
          </div>
        </>
      ))}

      {renderSection('procedures', 'Prosedur Operasional', '📋', (
        <>
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🚢 Prosedur Operasi Mesin</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-bold text-blue-800 mb-3">🔧 Persiapan (Pre-Start)</h4>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Periksa semua komponen mesin</li>
                  <li>• Cek tekanan minyak pelumas</li>
                  <li>• Cek suhu sistem pendingin</li>
                  <li>• Cek tekanan bahan bakar</li>
                  <li>• Cek udara start</li>
                  <li>• Pastikan sistem siap</li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                <h4 className="font-bold text-green-800 mb-3">▶️ Pengoperasian</h4>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Start sesuai prosedur</li>
                  <li>• Monitor parameter operasi</li>
                  <li>• Catat di log book</li>
                  <li>• Lakukan inspeksi berkala</li>
                  <li>• Respond terhadap alarm</li>
                  <li>• Maintain kondisi optimal</li>
                </ul>
              </div>
              <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
                <h4 className="font-bold text-orange-800 mb-3">⏹️ Penghentian</h4>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Kurangi beban secara bertahap</li>
                  <li>• Idle sebelum stop</li>
                  <li>• JANGAN tutup pendingin</li>
                  <li>• Biarkan sirkulasi berlanjut</li>
                  <li>• Catat kondisi akhir</li>
                  <li>• Lakukan post-operation check</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🔌 Prosedur Paralel Generator</h3>
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 rounded-xl mb-4">
              <h4 className="font-bold mb-3">⚡ Syarat Paralel Generator</h4>
              <p className="text-lg"><strong>Voltage, RPM, dan Frequency (Hz) harus SAMA</strong></p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-3">📋 Langkah Persiapan:</h4>
                <ol className="space-y-2 text-gray-700">
                  <li>1. Start generator standby</li>
                  <li>2. Warm up hingga suhu normal</li>
                  <li>3. Adjust voltage sesuai running generator</li>
                  <li>4. Adjust frequency (Hz) yang sama</li>
                  <li>5. Check phase sequence</li>
                </ol>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-gray-800 mb-3">🔄 Langkah Sinkronisasi:</h4>
                <ol className="space-y-2 text-gray-700">
                  <li>1. Monitor synchroscope</li>
                  <li>2. Tunggu posisi 12 o'clock</li>
                  <li>3. Close circuit breaker</li>
                  <li>4. Load sharing secara bertahap</li>
                  <li>5. Monitor parameter kedua generator</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🚢 Prosedur Arrival/Departure</h3>
            <div className="bg-gradient-to-br from-orange-500 to-amber-600 text-white p-6 rounded-xl mb-4">
              <h4 className="font-bold mb-3">📞 Order "O.H.N" (On Harbour Navigation)</h4>
              <p>Persiapan khusus saat kapal akan tiba atau berangkat dari pelabuhan</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-3">🔧 Persiapan Mesin:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Paralel generator untuk power tambahan</li>
                  <li>• Isi botol angin sampai tekanan maksimum</li>
                  <li>• Jalankan pompa oil standby</li>
                  <li>• Test telegraph dengan anjungan</li>
                  <li>• Siapkan mesin induk untuk manuver</li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-bold text-green-800 mb-3">⚙️ Sistem Pendukung:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Test kemudi darurat</li>
                  <li>• Jalankan emergency fire pump</li>
                  <li>• Siapkan pompa ballast</li>
                  <li>• Start boiler (jika ada)</li>
                  <li>• Check semua sistem vital</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">📖 Engine Log Book</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
                <h4 className="font-bold text-yellow-800 mb-3">📝 Yang HARUS Dicatat:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Tekanan: lub oil, fuel oil, air pendingin, udara start</li>
                  <li>• Suhu: gas buang, lub oil, fuel oil, air pendingin</li>
                  <li>• Pemakaian bahan bakar</li>
                  <li>• Pemakaian minyak lumas</li>
                  <li>• Kondisi mesin utama dan bantu</li>
                  <li>• Laporan maintenance</li>
                  <li>• Kejadian khusus</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                <h4 className="font-bold text-red-800 mb-3">❌ Yang TIDAK Dicatat:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Kondisi kesehatan duty engineer</li>
                  <li>• Jumlah muatan (tanggung jawab deck)</li>
                  <li>• Posisi kapal (tanggung jawab navigasi)</li>
                  <li>• Kondisi cuaca</li>
                  <li>• Aktivitas non-engineering</li>
                </ul>
              </div>
            </div>
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white p-6 rounded-xl mt-4">
              <h4 className="font-bold mb-3">✍️ Penandatanganan Log Book</h4>
              <p>Engine Log Book yang telah diisi lengkap harus ditandatangani oleh <strong>Duty Engineer</strong> sebagai bentuk pertanggungjawaban atas periode jaga tersebut.</p>
            </div>
          </div>
        </>
      ))}

      {renderSection('regulations', 'Peraturan dan Standar Internasional', '📜', (
        <>
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">📚 STCW (Standards of Training, Certification and Watchkeeping)</h3>
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 rounded-xl mb-4">
              <h4 className="font-bold mb-3">📖 STCW 1978 Amendment 1995 Chapter VIII</h4>
              <p>Mengatur persyaratan keselamatan dinas jaga kamar mesin dan prinsip-prinsip tugas jaga pada umumnya.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-3">👨‍⚓ Persyaratan Perwira Jaga Mesin</h4>
                <p className="text-gray-700 mb-3">Diatur dalam <strong>Section A-III/1 Kode STCW</strong></p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Pengetahuan dan keterampilan sesuai tanggung jawab</li>
                  <li>• Kesiapan fisik dan mental</li>
                  <li>• Pengetahuan dan kelengkapan dalam menjalankan tugas</li>
                  <li>• Kemampuan komunikasi yang baik</li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-bold text-green-800 mb-3">⚖️ Persyaratan Sertifikasi</h4>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Masinis II → Masinis I:</strong></li>
                  <li>• Kapal 750-3000 KW</li>
                  <li>• Minimal 18 bulan berlayar</li>
                  <li><strong>Masinis I → Chief Engineer:</strong></li>
                  <li>• Kapal minimal 3000 KW</li>
                  <li>• Pengalaman yang memadai</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🛡️ SOLAS (Safety of Life at Sea)</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                <h4 className="font-bold text-red-800 mb-3">🚨 Persyaratan Keselamatan</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Sistem kemudi harus diuji sebelum arrival/departure</li>
                  <li>• Mesin penggerak harus diuji secara berkala</li>
                  <li>• Sistem kebakaran harus selalu siap</li>
                  <li>• Peralatan keselamatan harus berfungsi</li>
                </ul>
              </div>
              <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
                <h4 className="font-bold text-orange-800 mb-3">📢 Sinyal Darurat SOLAS</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Kebakaran:</strong> 7 pendek + 1 panjang</li>
                  <li>• <strong>Abandon Ship:</strong> 7 pendek + 1 panjang</li>
                  <li>• <strong>Man Overboard:</strong> 1 pendek + 1 panjang</li>
                  <li>• Semua secara terus-menerus</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">🌊 MARPOL (Marine Pollution Prevention)</h3>
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6 rounded-xl mb-4">
              <h4 className="font-bold mb-3">🛢️ MARPOL Annex I - Oil Pollution</h4>
              <p>Mengatur pencegahan pencemaran minyak dari kapal, termasuk pembuangan bilge water.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-3">💧 Pembuangan Bilge Water</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Maksimum <strong>15 ppm</strong> kandungan minyak</li>
                  <li>• Harus melalui OWS (Oily Water Separator)</li>
                  <li>• Monitoring dengan Oil Discharge Monitor</li>
                  <li>• Pencatatan dalam Oil Record Book</li>
                </ul>
              </div>
              <div className="bg-yellow-50 p-6 rounded-lg">
                <h4 className="font-bold text-yellow-800 mb-3">🗑️ Penanganan Sludge</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Harus dipompa ke shore facilities</li>
                  <li>• Tidak boleh dibuang ke laut</li>
                  <li>• Dicatat dalam Oil Record Book</li>
                  <li>• Fasilitas darat harus berlisensi</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">⏰ Standar Dinas Jaga</h3>
            <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-xl">
              <h4 className="font-bold text-gray-800 mb-4">📋 Prinsip Dasar Dinas Jaga</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-semibold text-blue-700 mb-3">✅ Persyaratan Personil:</h5>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Harus dalam keadaan segar dan bugar</li>
                    <li>• Memiliki kompetensi yang sesuai</li>
                    <li>• Memahami tanggung jawab</li>
                    <li>• Mampu berkomunikasi dengan baik</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-blue-700 mb-3">🎯 Tujuan Dinas Jaga:</h5>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Menjamin operasi mesin yang aman</li>
                    <li>• Mencegah kecelakaan</li>
                    <li>• Melindungi lingkungan</li>
                    <li>• Memelihara efisiensi operasional</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">✅ Kepatuhan Peraturan</h3>
            <div className="bg-gradient-to-br from-orange-500 to-amber-600 text-white p-6 rounded-xl">
              <h4 className="font-bold mb-3">⚠️ Pentingnya Kepatuhan</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-semibold mb-3">🏛️ Aspek Legal:</h5>
                  <ul className="space-y-2">
                    <li>• Kewajiban internasional</li>
                    <li>• Sertifikasi kapal</li>
                    <li>• Lisensi perwira</li>
                    <li>• Audit dan inspeksi</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold mb-3">🛡️ Aspek Keselamatan:</h5>
                  <ul className="space-y-2">
                    <li>• Keselamatan jiwa</li>
                    <li>• Perlindungan lingkungan</li>
                    <li>• Keamanan operasional</li>
                    <li>• Reputasi perusahaan</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </>
      ))}

      {/* Footer for the material page */}
      <div className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-xl font-bold mb-2">📚 Materi Ajar Engineering Watch</h3>
          <p className="text-gray-300 mb-4">ATT IV - Function 1 - Maintain a safe engineering watch</p>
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

export default EngineeringWatchMaterialPage;