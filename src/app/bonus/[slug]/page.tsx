
import { bonuses } from '@/lib/course-data';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import BonusClientPage from './client-page';


export default function BonusPage({ params }: { params: { slug: string } }) {
  const bonus = bonuses.find(b => b.link === `/bonus/${params.slug}`);

  if (!bonus) {
    notFound();
  }

  return (
    <>
       <div className="back-btn-container" style={{maxWidth: '1050px', margin: '16px auto', padding: '0 16px'}}>
          <Button asChild variant="ghost">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para os Módulos
            </Link>
          </Button>
      </div>

      <BonusClientPage bonus={bonus} />
      
      <footer className="bg-accent text-accent-foreground py-4 mt-16">
        <div className="container mx-auto text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Rosarium Portal. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}

export async function generateStaticParams() {
  return bonuses
    .filter(b => b.link !== '#')
    .map(bonus => ({
      slug: bonus.link.split('/').pop(),
  }));
}



    