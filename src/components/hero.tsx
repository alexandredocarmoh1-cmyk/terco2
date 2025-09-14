import { Crown } from 'lucide-react';

export function Hero() {
  return (
    <header className="w-full bg-gradient-to-br from-[#4b2f1a] via-[#935624] to-[#d4a764] rounded-b-[24px] text-white shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 text-center flex flex-col items-center justify-center min-h-[220px]">
        <h1 className="text-4xl md:text-5xl font-headline font-bold flex items-center justify-center flex-wrap gap-x-4 gap-y-2">
          <Crown className="transform -rotate-12 text-[#F2D479]" fill="#F2D479" size={40} strokeWidth={1.5}/>
          <span><span className="block sm:inline">Área de</span> <span className="block sm:inline">Membros</span></span>
          <Crown className="transform rotate-12 text-[#F2D479]" fill="#F2D479" size={40} strokeWidth={1.5}/>
        </h1>
        <p className="mt-2 text-lg font-headline">Curso Completo de Terços Artesanais</p>
        <p className="mt-3 text-base text-white/80 max-w-2xl">
          Bem-vinda! Explore os módulos, bônus e materiais para aprimorar sua arte.
        </p>
      </div>
    </header>
  );
}
