import { Ship } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-gradient-to-r from-navy to-ocean text-white shadow-xl">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="flex justify-center items-center mb-4">
            <div className="bg-white/20 p-3 rounded-full mr-4">
              <Ship className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Persiapan UKP</h1>
              <p className="text-xl md:text-2xl font-semibold text-blue-100">Teknika Kapal Niaga</p>
            </div>
          </div>
          <p className="text-lg text-blue-100 font-medium">SMKN 9 Pontianak</p>
          <div className="mt-6 bg-white/10 rounded-lg p-4 inline-block">
            <p className="text-sm text-blue-100">Program Persiapan Uji Kompetensi Profesi</p>
          </div>
        </div>
      </div>
    </header>
  );
};