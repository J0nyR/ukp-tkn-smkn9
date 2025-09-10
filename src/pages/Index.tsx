import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { showSuccess } from "@/utils/toast";

const Index = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold text-navy mb-8 text-center">
        <span className="bg-gradient-to-r from-navy to-ocean bg-clip-text text-transparent">🏠 Beranda</span>
      </h2>
      
      <Card className="mb-8 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-navy text-center">Selamat Datang di Platform Persiapan UKP</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-gray-600 text-lg mb-6">Program Teknika Kapal Niaga - SMKN 9 Pontianak</p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 text-2xl">📚</div>
              <p className="text-gray-600 font-medium">17 Materi Pembelajaran</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 text-2xl">💪</div>
              <p className="text-gray-600 font-medium">17 Latihan Soal</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 text-2xl">📊</div>
              <p className="text-gray-600 font-medium">17 Asesmen Resmi</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        <Card className="overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
          <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 p-4 text-white">
            <CardTitle className="text-lg flex items-center"><span className="mr-2">✅</span> UKP Telah Dilaksanakan</CardTitle>
            <p className="text-sm opacity-80">Kegiatan yang sudah selesai</p>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4"><h4 className="font-semibold text-gray-800">UKP Batch 1 - 2024</h4><p className="text-sm text-gray-600">15-20 Januari 2024</p><p className="text-sm text-green-600 font-medium">✓ Selesai - 25 Peserta Lulus</p></div>
              <div className="border-l-4 border-green-500 pl-4"><h4 className="font-semibold text-gray-800">UKP Batch 2 - 2024</h4><p className="text-sm text-gray-600">20-25 Februari 2024</p><p className="text-sm text-green-600 font-medium">✓ Selesai - 30 Peserta Lulus</p></div>
              <div className="border-l-4 border-green-500 pl-4"><h4 className="font-semibold text-gray-800">UKP Batch 3 - 2024</h4><p className="text-sm text-gray-600">15-20 Maret 2024</p><p className="text-sm text-green-600 font-medium">✓ Selesai - 28 Peserta Lulus</p></div>
            </div>
            <div className="mt-6 pt-4 border-t"><p className="text-sm text-gray-500 text-center">Total: 83 Peserta Telah Lulus UKP</p></div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 text-white">
            <CardTitle className="text-lg flex items-center"><span className="mr-2">🔄</span> UKP Sedang Dilaksanakan</CardTitle>
            <p className="text-sm opacity-80">Kegiatan yang berlangsung</p>
          </CardHeader>
          <CardContent className="p-6">
            <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 p-4 rounded-r-lg">
              <h4 className="font-semibold text-gray-800">UKP Batch 4 - 2024</h4>
              <p className="text-sm text-gray-600 mb-2">10-15 April 2024</p>
              <div className="flex items-center justify-between mb-2"><span className="text-sm text-blue-600 font-medium">🔄 Sedang Berlangsung</span><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">Hari ke-3</span></div>
              <div className="bg-white rounded p-3 mt-3"><p className="text-sm font-medium text-gray-700 mb-2">Progress Hari Ini:</p><ul className="text-xs text-gray-600 space-y-1"><li>• Asesmen Function 1 - Engineering Watch</li><li>• Asesmen Function 2 - Electrical Systems</li><li>• 32 Peserta Aktif</li></ul></div>
            </div>
            <div className="mt-6 pt-4 border-t"><div className="flex items-center justify-between"><p className="text-sm text-gray-500">Peserta Aktif: 32 orang</p><div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">Live</div></div></div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
          <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 text-white">
            <CardTitle className="text-lg flex items-center"><span className="mr-2">📅</span> UKP Akan Dilaksanakan</CardTitle>
            <p className="text-sm opacity-80">Kegiatan yang akan datang</p>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="border-l-4 border-orange-500 pl-4"><h4 className="font-semibold text-gray-800">UKP Batch 5 - 2024</h4><p className="text-sm text-gray-600">20-25 Mei 2024</p><p className="text-sm text-orange-600 font-medium">📅 Pendaftaran Dibuka</p><div className="mt-2"><span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs">35 hari lagi</span></div></div>
              <div className="border-l-4 border-orange-500 pl-4"><h4 className="font-semibold text-gray-800">UKP Batch 6 - 2024</h4><p className="text-sm text-gray-600">15-20 Juni 2024</p><p className="text-sm text-gray-500 font-medium">📋 Persiapan Dokumen</p><div className="mt-2"><span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">61 hari lagi</span></div></div>
            </div>
            <div className="mt-6 pt-4 border-t"><Button className="w-full bg-orange-500 hover:bg-orange-600" onClick={() => showSuccess('Pendaftaran UKP akan segera dibuka!')}>Daftar UKP Batch 5</Button></div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 bg-gradient-to-r from-navy to-ocean rounded-xl shadow-lg p-6 text-white">
        <h3 className="text-xl font-bold mb-4 text-center">Statistik UKP SMKN 9 Pontianak</h3>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div><div className="text-3xl font-bold mb-2">115</div><p className="text-blue-100 text-sm">Total Peserta UKP</p></div>
          <div><div className="text-3xl font-bold mb-2">83</div><p className="text-blue-100 text-sm">Peserta Lulus</p></div>
          <div><div className="text-3xl font-bold mb-2">72%</div><p className="text-blue-100 text-sm">Tingkat Kelulusan</p></div>
          <div><div className="text-3xl font-bold mb-2">7</div><p className="text-blue-100 text-sm">Batch Terlaksana</p></div>
        </div>
      </div>
    </section>
  );
};

export default Index;