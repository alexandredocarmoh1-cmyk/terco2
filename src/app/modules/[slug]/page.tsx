
import { modules } from '@/lib/course-data';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import ModuleClientPage from './client-page';

export default function ModulePage({ params }: { params: { slug: string } }) {
  if (params.slug === 'meus-fornecedores' || params.slug === 'apostilas-digitais') {
    redirect(`/modules/${params.slug}`);
  }
  
  const module = modules.find(m => m.link === `/modules/${params.slug}`);

  if (!module) {
    notFound();
  }

  return (
    <>
        <div className="back-btn-container">
          <Button asChild variant="ghost">
            <Link href="/" scroll={false}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para os Módulos
            </Link>
          </Button>
      </div>
      <ModuleClientPage module={module} />
      <footer className="bg-accent text-accent-foreground py-4 mt-16">
        <div className="container mx-auto text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Rosarium Portal. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}

export async function generateStaticParams() {
  return modules
    .filter(m => m.videos && m.videos.length > 0)
    .filter(m => !['/modules/meus-fornecedores', '/modules/apostilas-digitais'].includes(m.link)) // Exclude special pages
    .map(module => ({
      slug: module.link.split('/').pop(),
  }));
}
