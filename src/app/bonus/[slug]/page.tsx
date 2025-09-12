import { bonuses } from '@/lib/course-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function BonusPage({ params }: { params: { slug: string } }) {
  const bonus = bonuses.find(b => b.link === `/bonus/${params.slug}`);

  if (!bonus) {
    notFound();
  }

  return (
    <div className="bg-background min-h-screen">
       <header className="bg-muted/50 py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Button asChild variant="ghost">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar para os Módulos
              </Link>
            </Button>
        </div>
      </header>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h1 className="text-4xl font-headline font-bold text-foreground mb-4">{bonus.title}</h1>
        <p className="text-lg text-muted-foreground mb-12">{bonus.description}</p>

        <div className="grid grid-cols-1 gap-8">
          {bonus.videos.map((video, index) => (
            <Card key={index} className="overflow-hidden">
              <CardHeader>
                <CardTitle>Aula {index + 1}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video">
                  <iframe
                    src={video}
                    title={`Aula ${index + 1}: ${bonus.title}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <footer className="bg-accent text-accent-foreground py-4 mt-16">
        <div className="container mx-auto text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Rosarium Portal. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export async function generateStaticParams() {
  return bonuses.filter(b => b.videos && b.videos.length > 0).map(bonus => ({
    slug: bonus.link.split('/').pop(),
  }));
}

    