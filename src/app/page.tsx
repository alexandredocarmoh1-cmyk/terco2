import { Hero } from '@/components/hero';
import { CourseCard } from '@/components/course-card';
import { modules, bonuses } from '@/lib/course-data';
import { Star, Gift, MessageCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <Hero />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h2 className="flex items-center gap-3 text-3xl font-headline font-bold text-foreground mb-8">
          <Star className="text-primary" size={32} />
          Módulos Principais
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {modules.map((mod) => {
            const hasPdf = mod.videos.some(v => typeof v !== 'string' && v.materials?.some(m => m.url.includes('pdf')));
            const totalDuration = mod.videos.reduce((acc, v) => acc + (typeof v === 'string' ? 0 : v.duration_min || 0), 0);
            const metadata = { 
              lessons: mod.videos.length, 
              duration: `${totalDuration} min`, 
              hasPdf: hasPdf 
            };
            if (mod.link === '/modules/meus-fornecedores' || mod.link === '/modules/apostilas-digitais') {
              metadata.lessons = 0;
              metadata.duration = '0 min';
            }
            return <CourseCard key={mod.title} {...mod} metadata={metadata} />;
          })}
        </div>

        <h2 className="flex items-center gap-3 text-3xl font-headline font-bold text-foreground mt-16 mb-8">
          <Gift className="text-primary" size={32} />
          Bônus Especiais
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {bonuses.map((bonus) => {
            const hasPdf = bonus.videos.some(v => typeof v !== 'string' && v.materials?.some(m => m.url.includes('pdf')));
            const totalDuration = bonus.videos.reduce((acc, v) => acc + (typeof v === 'string' ? 0 : v.duration_min || 0), 0);
            const metadata = { 
              lessons: bonus.videos.length, 
              duration: `${totalDuration} min`,
              hasPdf: hasPdf 
            };
            if (bonus.link === '/bonus/grupo-vip-de-alunas') {
              metadata.lessons = 0;
              metadata.duration = '0 min';
            }
            return <CourseCard key={bonus.title} {...bonus} metadata={metadata} isBonus />;
          })}
        </div>
      </main>
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-3xl mx-auto text-center p-8 md:p-12 shadow-lg rounded-2xl">
            <CardContent className="p-0">
              <h2 className="text-3xl font-headline font-bold text-foreground mb-4">
                Precisa de Ajuda?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Se você tiver qualquer dúvida sobre o curso, entre em contato com nosso suporte exclusivo para alunas.
              </p>
              <Button asChild size="lg" className="bg-[#25D366] hover:bg-[#1EBE57] text-white font-bold px-8 py-6 text-base">
                <a href="https://wa.me/5522999576954?text=Olá! Vim do curso de Terços e preciso de ajuda." target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" /> Falar no WhatsApp
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
      <footer className="bg-accent text-accent-foreground py-4">
        <div className="container mx-auto text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Rosarium Portal. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

    