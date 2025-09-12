
'use client';

import { useState } from 'react';
import { modules } from '@/lib/course-data';
import { notFound } from 'next/navigation';
import { ArrowLeft, ChevronRight, FileText, X, ExternalLink, Download } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogOverlay, DialogPortal, DialogClose } from '@/components/ui/dialog';


const materiaisAulas = [
    { title: 'Terço Casal', date: '5 de jan. de 2023', url: 'https://drive.google.com/file/d/12wDfuznRvcElAAiBRI-nkhdguCTur6uo/view?usp=sharing' },
    { title: 'Terço Devocional Divina Misericórdia', date: '10 de fev. de 2023', url: 'https://drive.google.com/file/d/1lV5OVMl_kVYgljOlQzS_enXmKKnNbZ--/view?usp=sharing' },
    { title: 'Terço Infantil', date: '25 e mar. de 2023', url: 'https://drive.google.com/file/d/1IBNN_n2aayTHI0cixylLLbYsUzGPqFGC/view?usp=sharing' },
    { title: 'Terço Noiva', date: '17 de abril de 2023', url: 'https://drive.google.com/file/d/1Syf48Dx0sp7EO4fLlc4DaZTF5PQ74QqU/view?usp=sharing' },
    { title: 'Terço Com Nome', date: '8 de mai. de 2023', url: 'https://drive.google.com/file/d/1tRzxfHVibOJQNiDbe-PYMH6otysDishO/view?usp=sharing' },
    { title: 'Terço Pulseira', date: '15 de jun de 2023', url: 'https://drive.google.com/file/d/1E38NKqWZHtaQ55BoZzoUthOHGgXkQjaU/view?usp=sharing' },
    { title: 'Dezena de Retrovisor', date: '20 de jul de 2023', url: 'https://drive.google.com/file/d/1APt_WZ4-Smy9GCkHFve6iCSDqQPPigiS/view?usp=sharing' },
    { title: 'Scrap Celular', date: '12 de ago de 2023', url: 'https://drive.google.com/file/d/1ZnCic9Cz6JL8ePwAuEMejEk6veqwgPsG/view?usp=sharing' },
    { title: 'Terço Trançado', date: '25 de set de 2023', url: 'https://drive.google.com/file/d/1R6X0_Se-XqB1cYdDo0szCiH64ikPgmDj/view?usp=sharing' },
];

const outrosModelos = [
    { title: 'Terço de Miçangas', date: '10 de out. de 2023', url: 'https://drive.google.com/file/d/1fehjmXUUj9DEx28ZJsyWa44fKh4VjYhY/view?usp=sharing' },
    { title: 'Terço de Flores', date: '15 de out. de 2023', url: 'https://drive.google.com/file/d/1pwpP7Pef3-sejYntBiXy_z2xMOUqeVTg/view?usp=sharing' },
    { title: 'Terço com Nós', date: '20 de out. de 2023', url: 'https://drive.google.com/file/d/1p1-KpnoyKGCJnKN_01P8uZNiYpWvbS5x/view?usp=sharing' },
    { title: 'Terço com Cabo de Nylon', date: '25 de out. de 2023', url: 'https://drive.google.com/file/d/11dmLmfBDtKAWsVcLJBw20G8GSnhbGjHj/view?usp=sharing' },
    { title: 'Rosário com Nós', date: '30 de out. de 2023', url: 'https://drive.google.com/file/d/1sKfCU8HYZrv16PPxtQTgbi0utVLl_pi_/view?usp=sharing' },
    { title: 'Rosário com Miçangas Transparentes', date: '5 de nov. de 2023', url: 'https://drive.google.com/file/d/1TaPA5RUc4grLM8JovH1QS-vgkNQuAuMf/view?usp=sharing' },
    { title: 'Rosário com Miçangas de Vidro', date: '10 de nov. de 2023', url: 'https://drive.google.com/file/d/18ifFSroqnv4YH1xlsjJUrRdWVD3cEGf4/view?usp=sharing' },
    { title: 'Rosário com Alfinetes', date: '15 de nov. de 2023', url: 'https://drive.google.com/file/d/1TdjNtYVS36AGdkAnnCp8ss5B2ZyQRFLw/view?usp=sharing' },
];

type Pdf = { title: string; date: string; url: string };

const PdfListItem = ({ pdf, onPdfSelect }: { pdf: Pdf; onPdfSelect: (pdf: Pdf) => void }) => (
    <button onClick={() => onPdfSelect(pdf)} className="pdf-list-item">
        <div className="flex items-center gap-4">
            <div className="pdf-icon">
                <FileText size={20} />
            </div>
            <div>
                <p className="font-semibold text-gray-800 text-left">{pdf.title}</p>
                <p className="text-sm text-gray-500">{pdf.date}</p>
            </div>
        </div>
        <ChevronRight size={20} className="text-gray-400" />
    </button>
);

export default function ApostilasDigitaisPage() {
  const [selectedPdf, setSelectedPdf] = useState<Pdf | null>(null);

  const module = modules.find(m => m.link === '/modules/apostilas-digitais');

  if (!module) {
    notFound();
  }

  const handlePdfSelect = (pdf: Pdf) => {
    setSelectedPdf(pdf);
  };
  
  const closeDialog = () => setSelectedPdf(null);

  const getEmbedUrl = (url: string) => {
      const fileId = url.match(/id=([^&]+)/)?.[1];
      return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : url;
  }
  
  const getDownloadUrl = (url: string) => url.replace('/view?usp=sharing', '?usp=sharing&download=1');


  return (
    <>
      <style>{`
        body { background-color: #F7F7F9; font-family: 'Inter', sans-serif; }
        .mod-hero{
          color:#fff; padding:32px 16px; border-radius:0 0 18px 18px;
          background:
            radial-gradient(1200px 500px at 85% -10%, rgba(255,255,255,.14), transparent 60%),
            radial-gradient(800px 600px at -10% 120%, rgba(255,210,130,.22), transparent 60%),
            linear-gradient(135deg, #4b2f1a 0%, #935624 45%, #d4a764 100%);
        }
        .mod-wrap{max-width:800px;margin:0 auto}
        .mod-hero h1{margin:0 0 6px;font-size:28px; font-family: 'Poppins', sans-serif;}
        .mod-sub{margin:0 0 8px;opacity:.95}
        .pdf-section { margin-bottom: 2.5rem; }
        .pdf-section h2 { font-size: 1.25rem; font-weight: 700; margin-bottom: 1rem; font-family: 'Poppins', sans-serif;}
        .pdf-list { display: flex; flex-direction: column; gap: 0.75rem; }
        .pdf-list-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background-color: white;
            padding: 1rem;
            border-radius: 0.75rem;
            border: 1px solid #e5e7eb;
            text-decoration: none;
            transition: all 0.2s;
            width: 100%;
            cursor: pointer;
        }
        .pdf-list-item:hover {
            border-color: #D2A85C;
            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
            transform: translateY(-2px);
        }
        .pdf-icon {
            flex-shrink: 0;
            width: 44px;
            height: 44px;
            border-radius: 0.5rem;
            background-color: #fee2e2;
            color: #ef4444;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .mod-progress{
          max-width: 320px;
          margin: 42px auto; 
          padding:16px;border:1px solid #e5e7eb;border-radius:14px;
          background:#fff;display:flex; flex-direction: column; align-items:center; gap:12px;
          text-align: center;
        }
        .mod-progress div {
          width: 100%;
        }
        .mod-progress strong { font-family: 'Poppins', sans-serif; }
        .mod-progress .btn-primary {
          margin: 0 auto;
        }
        .btn-primary{display:inline-flex;align-items:center;justify-content:center;padding:10px 14px;border-radius:10px;
          background:linear-gradient(180deg,#f1c76c,#d1a45a);color:#2b210f;text-decoration:none;border:1px solid rgba(0,0,0,.08); font-weight: 600;}
        .btn-primary:hover { background:linear-gradient(180deg,#e9bf61,#c89c52); }

        .pdf-dialog-overlay {
          background-color: rgba(0,0,0,0.7);
        }
        .pdf-dialog-content {
          width: 90vw;
          max-width: 1000px;
          height: 90vh;
          padding: 0;
          display: flex;
          flex-direction: column;
          background: #f3f4f6;
          border-radius: 1rem;
          overflow: hidden;
        }
        .pdf-dialog-header {
          position: absolute;
          top: 1rem;
          right: 1rem;
          z-index: 20;
        }
        .pdf-viewer-body {
            flex: 1;
            position: relative;
        }
        .pdf-iframe {
            width: 100%;
            height: 100%;
            border: none;
        }
        .pdf-viewer-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem 1.5rem;
          background-color: #fff;
          border-top: 1px solid #e5e7eb;
        }
        .pdf-viewer-footer .page-indicator {
          background-color: #374151;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 999px;
          font-size: 0.875rem;
        }
        .pdf-viewer-footer .footer-buttons {
          display: flex;
          gap: 0.5rem;
        }
        .footer-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          background-color: white;
          font-weight: 600;
          color: #374151;
          text-decoration: none;
        }
        .footer-btn:hover {
          background-color: #f9fafb;
        }
      `}</style>
      
      <div className="back-btn-container" style={{maxWidth: '800px', margin: '16px auto', padding: '0 16px'}}>
          <Button asChild variant="ghost">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para os Módulos
            </Link>
          </Button>
      </div>

      <header className="mod-hero">
        <div className="mod-wrap">
          <h1 id="modTitle">{module.title}</h1>
          <p className="mod-sub" id="modSub">{module.description}</p>
        </div>
      </header>

      <main className="mod-wrap px-4 py-8">
        <div className="pdf-section">
            <h2>Materiais das Aulas</h2>
            <div className="pdf-list">
                {materiaisAulas.map(pdf => <PdfListItem key={pdf.title} pdf={pdf} onPdfSelect={handlePdfSelect} />)}
            </div>
        </div>

         <div className="pdf-section">
            <h2>Outros Modelos de Terços</h2>
            <div className="pdf-list">
                {outrosModelos.map(pdf => <PdfListItem key={pdf.title} pdf={pdf} onPdfSelect={handlePdfSelect} />)}
            </div>
        </div>
      </main>

       {selectedPdf && (
        <Dialog open={!!selectedPdf} onOpenChange={(isOpen) => !isOpen && closeDialog()}>
            <DialogPortal>
                <DialogOverlay className="pdf-dialog-overlay" />
                <DialogContent className="pdf-dialog-content">
                    <div className="pdf-viewer-body">
                         <iframe
                            src={getEmbedUrl(selectedPdf.url)}
                            className="pdf-iframe"
                            title={selectedPdf.title}
                        />
                        <DialogClose className="absolute top-4 right-4 rounded-full bg-black/50 text-white p-1 hover:bg-black/70">
                            <X size={20} />
                        </DialogClose>
                         <a href={selectedPdf.url} target="_blank" rel="noopener noreferrer" className="absolute top-4 right-12 rounded-full bg-black/50 text-white p-1 hover:bg-black/70">
                            <ExternalLink size={20} />
                        </a>
                    </div>
                    <div className="pdf-viewer-footer">
                        <div className="footer-buttons">
                            <a href={selectedPdf.url} target="_blank" rel="noopener noreferrer" className="footer-btn">
                                <ExternalLink size={16}/>
                                Abrir em nova aba
                            </a>
                            <a href={getDownloadUrl(selectedPdf.url)} download className="footer-btn">
                                <Download size={16}/>
                                Baixar PDF
                            </a>
                        </div>
                         <div className="page-indicator">
                            Página 1 / 1
                        </div>
                    </div>
                </DialogContent>
            </DialogPortal>
        </Dialog>
      )}

      <aside className="mod-progress">
        <div>
          <strong>Parabéns pelo progresso! 🎉</strong>
          <p className="text-sm text-muted-foreground mt-1">Continue sua jornada explorando outros módulos disponíveis.</p>
        </div>
        <Link href="/" className="btn-primary">Ver Todos os Módulos</Link>
      </aside>

      <footer className="bg-accent text-accent-foreground py-4 mt-16">
        <div className="container mx-auto text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Rosarium Portal. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}
