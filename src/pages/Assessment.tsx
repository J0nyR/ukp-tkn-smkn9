import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { showSuccess } from "@/utils/toast";

const assessments = [
    { title: "Asesmen 1 - Engineering Watch", details: "30 Soal • 45 Menit • Passing: 80%", description: "Ujian asesmen pemeliharaan jaga mesin yang aman" },
    { title: "Asesmen 2 - Pumping Systems", details: "35 Soal • 50 Menit • Passing: 80%", description: "Ujian operasi sistem pompa bahan bakar dan pelumas" },
    { title: "Asesmen 3 - Auxiliary Machinery", details: "40 Soal • 55 Menit • Passing: 80%", description: "Ujian operasi mesin bantu dan peralatan terkait" },
    { title: "Asesmen 4 - Main Propulsion", details: "45 Soal • 60 Menit • Passing: 80%", description: "Ujian operasi mesin penggerak utama (MPU)" },
    { title: "Asesmen 5 - English Communication", details: "30 Soal • 40 Menit • Passing: 80%", description: "Ujian bahasa Inggris lisan dan tulisan untuk pelaut" },
    { title: "Asesmen 6 - Communication Systems", details: "25 Soal • 35 Menit • Passing: 80%", description: "Ujian penggunaan sistem komunikasi internal" },
    { title: "Asesmen 7 - Electrical Maintenance", details: "40 Soal • 55 Menit • Passing: 80%", description: "Ujian pemeliharaan dan perbaikan sistem elektrik" },
    { title: "Asesmen 8 - Control Systems", details: "35 Soal • 50 Menit • Passing: 80%", description: "Ujian operasi sistem kontrol elektronik kapal" },
    { title: "Asesmen 9 - Hand Tools", details: "25 Soal • 35 Menit • Passing: 80%", description: "Ujian penggunaan alat tangan dan mesin perkakas" },
    { title: "Asesmen 10 - Machinery Maintenance", details: "45 Soal • 60 Menit • Passing: 80%", description: "Ujian pemeliharaan dan perbaikan mesin kapal" },
    { title: "Asesmen 11 - Leadership", details: "20 Soal • 30 Menit • Passing: 80%", description: "Ujian kepemimpinan dan kerjasama tim" },
    { title: "Asesmen 12 - Safety Procedures", details: "30 Soal • 40 Menit • Passing: 80%", description: "Ujian prosedur keselamatan kerja di kapal" },
    { title: "Asesmen 13 - Emergency Response", details: "25 Soal • 35 Menit • Passing: 80%", description: "Ujian tanggap darurat dan prosedur emergency" },
    { title: "Asesmen 14 - Marine Engineering", details: "50 Soal • 70 Menit • Passing: 80%", description: "Ujian teknik permesinan kapal secara umum" },
    { title: "Asesmen 15 - Ship Operations", details: "40 Soal • 55 Menit • Passing: 80%", description: "Ujian operasional kapal dan sistem navigasi" },
    { title: "Asesmen 16 - Maritime Regulations", details: "30 Soal • 40 Menit • Passing: 80%", description: "Ujian peraturan maritim dan standar internasional" },
    { title: "Asesmen 17 - Final Comprehensive", details: "100 Soal • 120 Menit • Passing: 85%", description: "Ujian akhir komprehensif semua materi UKP" },
];

const AssessmentPage = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold text-navy mb-8 text-center">
        <span className="bg-gradient-to-r from-navy to-ocean bg-clip-text text-transparent">📊 Asesmen</span>
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {assessments.map((item, index) => (
          <Card key={index} className="overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl border-l-4 border-red-500">
            <CardHeader className="bg-gradient-to-r from-red-500 to-red-600 p-4 text-white">
              <CardTitle className="text-lg">{item.title}</CardTitle>
              <p className="text-sm opacity-80">{item.details}</p>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-600 mb-4 h-12">{item.description}</p>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-500">Belum dikerjakan</span>
              </div>
              <Button variant="destructive" className="w-full" onClick={() => showSuccess('Fitur asesmen akan segera tersedia!')}>Mulai Asesmen</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default AssessmentPage;