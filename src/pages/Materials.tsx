import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { showSuccess } from "@/utils/toast";

const materials = [
    { title: "Function 1 - Engineering Watch", subtitle: "ATT IV", description: "Maintain a safe engineering watch - Pemeliharaan jaga mesin yang aman", color: "blue" },
    { title: "Function 1 - Pumping Systems", subtitle: "ATT IV", description: "Operate fuel, lubrication, ballast and other pumping systems", color: "blue" },
    { title: "Function 1 - Auxiliary Machinery", subtitle: "ATT IV", description: "Operate main and auxiliary machinery (MESIN BANTU)", color: "blue" },
    { title: "Function 1 - Main Propulsion", subtitle: "ATT IV", description: "Operate main and auxiliary machinery (MPU)", color: "blue" },
    { title: "Function 1 - English Communication", subtitle: "ATT IV", description: "Use English in written and oral form", color: "blue" },
    { title: "Function 1 - Communication Systems", subtitle: "ATT IV", description: "Use internal communication systems", color: "blue" },
    { title: "Function 2 - Electrical Maintenance", subtitle: "ATT IV", description: "Maintenance and repair of electrical and electronic systems", color: "green" },
    { title: "Function 2 - Control Systems", subtitle: "ATT IV", description: "Operate electrical, electronic and control systems", color: "green" },
    { title: "Function 3 - Hand Tools", subtitle: "ATT IV", description: "Appropriate use of hand tools and machine tools", color: "purple" },
    { title: "Function 3 - Machinery Maintenance", subtitle: "ATT IV", description: "Maintenance and repair of shipboard machinery", color: "purple" },
    { title: "Function 4 - Leadership", subtitle: "ATT IV", description: "Application of leadership and teamworking skills", color: "orange" },
    { title: "Safety Procedures", subtitle: "Additional", description: "Prosedur keselamatan kerja di kapal", color: "indigo" },
    { title: "Emergency Response", subtitle: "Additional", description: "Tanggap darurat dan prosedur emergency", color: "teal" },
    { title: "Marine Engineering", subtitle: "Additional", description: "Teknik permesinan kapal secara umum", color: "pink" },
    { title: "Ship Operations", subtitle: "Additional", description: "Operasional kapal dan sistem navigasi", color: "cyan" },
    { title: "Maritime Regulations", subtitle: "Additional", description: "Peraturan maritim dan standar internasional", color: "amber" },
];

const colorVariants = {
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    purple: "from-purple-500 to-purple-600",
    orange: "from-orange-500 to-orange-600",
    indigo: "from-indigo-500 to-indigo-600",
    teal: "from-teal-500 to-teal-600",
    pink: "from-pink-500 to-pink-600",
    cyan: "from-cyan-500 to-cyan-600",
    amber: "from-amber-500 to-amber-600",
};

const MaterialsPage = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold text-navy mb-8 text-center">
        <span className="bg-gradient-to-r from-navy to-ocean bg-clip-text text-transparent">📚 Materi Pembelajaran</span>
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {materials.map((item, index) => (
          <Card key={index} className="overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
            <CardHeader className={`bg-gradient-to-r ${colorVariants[item.color]} p-4 text-white`}>
              <CardTitle className="text-lg">{item.title}</CardTitle>
              <p className="text-sm opacity-80">{item.subtitle}</p>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-600 mb-4 h-16">{item.description}</p>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="border-yellow-500 text-yellow-700">Belum Tersedia</Badge>
                <Button disabled onClick={() => showSuccess('Materi pembelajaran akan segera tersedia!')}>Lihat Materi</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default MaterialsPage;