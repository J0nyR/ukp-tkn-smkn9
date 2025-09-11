import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { showSuccess } from "@/utils/toast";
import { Link } from "react-router-dom";

const practices = [
    { id: "engineering-watch", title: "Latihan 1 - Engineering Watch", details: "20 Soal • 30 Menit", description: "Soal latihan tentang pemeliharaan jaga mesin yang aman", color: "blue", available: true },
    { id: "pumping-systems", title: "Latihan 2 - Pumping Systems", details: "25 Soal • 35 Menit", description: "Soal tentang operasi sistem pompa bahan bakar dan pelumas", color: "blue" },
    { id: "auxiliary-machinery", title: "Latihan 3 - Auxiliary Machinery", details: "30 Soal • 40 Menit", description: "Soal tentang operasi mesin bantu dan peralatan terkait", color: "blue", available: true },
    { id: "main-propulsion", title: "Latihan 4 - Main Propulsion", details: "35 Soal • 45 Menit", description: "Soal tentang operasi mesin penggerak utama (MPU)", color: "blue" },
    { id: "english-communication", title: "Latihan 5 - English Communication", details: "25 Soal • 30 Menit", description: "Soal bahasa Inggris lisan dan tulisan untuk pelaut", color: "blue" },
    { id: "communication-systems", title: "Latihan 6 - Communication Systems", details: "20 Soal • 25 Menit", description: "Soal tentang penggunaan sistem komunikasi internal", color: "blue" },
    { id: "electrical-maintenance", title: "Latihan 7 - Electrical Maintenance", details: "30 Soal • 40 Menit", description: "Soal pemeliharaan dan perbaikan sistem elektrik", color: "green" },
    { id: "control-systems", title: "Latihan 8 - Control Systems", details: "25 Soal • 35 Menit", description: "Soal operasi sistem kontrol elektronik kapal", color: "green" },
    { id: "hand-tools", title: "Latihan 9 - Hand Tools", details: "20 Soal • 25 Menit", description: "Soal penggunaan alat tangan dan mesin perkakas", color: "purple" },
    { id: "machinery-maintenance", title: "Latihan 10 - Machinery Maintenance", details: "35 Soal • 45 Menit", description: "Soal pemeliharaan dan perbaikan mesin kapal", color: "purple" },
    { id: "leadership", title: "Latihan 11 - Leadership", details: "15 Soal • 20 Menit", description: "Soal kepemimpinan dan kerjasama tim", color: "orange" },
    { id: "safety-procedures", title: "Latihan 12 - Safety Procedures", details: "25 Soal • 30 Menit", description: "Soal prosedur keselamatan kerja di kapal", color: "indigo" },
    { id: "emergency-response", title: "Latihan 13 - Emergency Response", details: "20 Soal • 25 Menit", description: "Soal tanggap darurat dan prosedur emergency", color: "teal" },
    { id: "marine-engineering", title: "Latihan 14 - Marine Engineering", details: "40 Soal • 50 Menit", description: "Soal teknik permesinan kapal secara umum", color: "pink" },
    { id: "ship-operations", title: "Latihan 15 - Ship Operations", details: "30 Soal • 35 Menit", description: "Soal operasional kapal dan sistem navigasi", color: "cyan" },
    { id: "maritime-regulations", title: "Latihan 16 - Maritime Regulations", details: "25 Soal • 30 Menit", description: "Soal peraturan maritim dan standar internasional", color: "amber" },
    { id: "comprehensive-review", title: "Latihan 17 - Comprehensive Review", details: "50 Soal • 60 Menit", description: "Soal gabungan dari semua materi UKP", color: "rose" },
];

const colorVariants = {
    blue: "from-blue-400 to-blue-500",
    green: "from-green-400 to-green-500",
    purple: "from-purple-400 to-purple-500",
    orange: "from-orange-400 to-orange-500",
    indigo: "from-indigo-400 to-indigo-500",
    teal: "from-teal-400 to-teal-500",
    pink: "from-pink-400 to-pink-500",
    cyan: "from-cyan-400 to-cyan-500",
    amber: "from-amber-400 to-amber-500",
    rose: "from-rose-400 to-rose-500",
};

const PracticePage = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold text-navy mb-8 text-center">
        <span className="bg-gradient-to-r from-navy to-ocean bg-clip-text text-transparent">💪 Latihan Soal</span>
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {practices.map((item, index) => (
          <Card key={index} className="overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
            <CardHeader className={`bg-gradient-to-r ${colorVariants[item.color]} p-4 text-white`}>
              <CardTitle className="text-lg">{item.title}</CardTitle>
              <p className="text-sm opacity-80">{item.details}</p>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-600 mb-4 h-12">{item.description}</p>
              <div className="flex items-center justify-between mb-4">
                <Badge className="bg-green-100 text-green-800">Tersedia</Badge>
                <span className="text-sm text-gray-500">Belum dikerjakan</span>
              </div>
              {item.available ? (
                <Link to={`/latihan/${item.id}`} className="w-full">
                  <Button className="w-full">Mulai Latihan</Button>
                </Link>
              ) : (
                <Button className="w-full" onClick={() => showSuccess('Fitur latihan akan segera tersedia!')}>Mulai Latihan</Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default PracticePage;