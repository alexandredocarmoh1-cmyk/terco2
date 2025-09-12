
'use client';

import { modules } from '@/lib/course-data';
import { notFound } from 'next/navigation';
import { ArrowLeft, ChevronRight, FileText } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';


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

const PdfIcon = () => (
    <svg viewBox="0 0 52 64" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width: '32px', height:'40px'}}>
        <path d="M32 0H4C1.79086 0 0 1.79086 0 4V60C0 62.2091 1.79086 64 4 64H48C50.2091 64 52 62.2091 52 60V20L32 0Z" fill="#F2F2F2"/>
        <path d="M52 20V60C52 62.2091 50.2091 64 48 64H4C1.79086 64 0 62.2091 0 60V44H52V20Z" fill="#E85353"/>
        <path d="M32 0L52 20H36C33.7909 20 32 18.2091 32 16V0Z" fill="#E0E0E0"/>
        <text x="26" y="56" fill="white" textAnchor="middle" fontSize="20" fontWeight="bold" fontFamily="Arial">PDF</text>
    </svg>
);

const PdfListItem = ({ pdf, onClick }: { pdf: Pdf; onClick: () => void }) => (
    <li className="ap-item" onClick={onClick}>
      <div className="ap-thumb">
        <PdfIcon />
      </div>
      <div className="ap-title">
        <p>{pdf.title}</p>
        <p className="ap-date">{pdf.date}</p>
      </div>
      <ChevronRight size={24} className="ap-arrow" />
    </li>
);
  

export default function ApostilasDigitaisPage() {
  const module = modules.find(m => m.link === '/modules/apostilas-digitais');

  useEffect(() => {
    const pdfModal = document.getElementById('pdfModal') as HTMLDialogElement;
    if (!pdfModal) return;

    const pdfFrame = document.getElementById('pdfFrame') as HTMLIFrameElement;
    const pdfOpen = document.getElementById('pdfOpen') as HTMLAnchorElement;
    const pdfDown = document.getElementById('pdfDown') as HTMLAnchorElement;
    const closeButton = pdfModal.querySelector('.ap-close') as HTMLButtonElement;

    const toViewer = (u: string) => {
        if (/drive\.google\.com\/file\/d\/([^/]+)/.test(u)) {
            const id = u.match(/\/d\/([^/]+)/)![1];
            return `https://drive.google.com/file/d/${id}/preview`;
        }
        if (u.endsWith('.pdf')) return `${u}#toolbar=0&view=FitH`;
        return u;
    };

    const handleItemClick = (pdf: Pdf) => {
        return () => {
            const url = toViewer(pdf.url);
            pdfFrame.src = url;
            pdfOpen.href = url.replace("#toolbar=0","");
            pdfDown.href = pdf.url;
            pdfModal.showModal();
        };
    };

    const setupList = (listId: string, pdfs: Pdf[]) => {
        const listElement = document.getElementById(listId);
        if (listElement) {
            pdfs.forEach(pdf => {
                const itemContainer = document.createElement('div');
                listElement.appendChild(itemContainer);

                const item = <PdfListItem pdf={pdf} onClick={handleItemClick(pdf)} />;
                
                const tempDiv = document.createElement('div');
                const pdfIconHtml = `
                    <svg viewBox="0 0 52 64" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 32px; height: 40px;">
                        <path d="M32 0H4C1.79086 0 0 1.79086 0 4V60C0 62.2091 1.79086 64 4 64H48C50.2091 64 52 62.2091 52 60V20L32 0Z" fill="#F2F2F2"/>
                        <path d="M52 20V60C52 62.2091 50.2091 64 48 64H4C1.79086 64 0 62.2091 0 60V44H52V20Z" fill="#E85353"/>
                        <path d="M32 0L52 20H36C33.7909 20 32 18.2091 32 16V0Z" fill="#E0E0E0"/>
                        <text x="26" y="56" fill="white" text-anchor="middle" font-size="20" font-weight="bold" font-family="Arial">PDF</text>
                    </svg>
                `;

                tempDiv.innerHTML = `
                    <li class="ap-item">
                        <div class="ap-thumb">${pdfIconHtml}</div>
                        <div class="ap-title">
                            <p>${pdf.title}</p>
                            <p class="ap-date">${pdf.date}</p>
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ap-arrow"><polyline points="9 18 15 12 9 6"/></svg>
                    </li>`;
                
                const li = tempDiv.firstElementChild!;
                li.addEventListener('click', handleItemClick(pdf));
                listElement.appendChild(li);
            });
        }
    };
    
    // Clear lists before setting up to prevent duplicates on re-render
    const list1 = document.getElementById('materiais-aulas-list');
    const list2 = document.getElementById('outros-modelos-list');
    if (list1) list1.innerHTML = '';
    if (list2) list2.innerHTML = '';

    setupList('materiais-aulas-list', materiaisAulas);
    setupList('outros-modelos-list', outrosModelos);

    const closeModal = () => pdfModal.close();
    closeButton.onclick = closeModal;
    pdfModal.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
    pdfModal.addEventListener('click', (e) => {
        if (e.target === pdfModal) closeModal();
    });
  }, []);

  if (!module) {
    notFound();
  }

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
        
        .ap-list { display: flex; flex-direction: column; gap: 10px; padding-left: 0; list-style: none; }
        .ap-item { display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid #e5e7eb; border-radius: 12px; background: #fff; cursor: pointer; transition: all 0.2s; }
        .ap-item:hover { border-color: #D2A85C; box-shadow: 0 4px 10px rgba(0,0,0,0.05); transform: translateY(-2px); }
        .ap-thumb { width: 56px; height: 72px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .ap-title { flex: 1; font-weight: 600; color: #1f2937; }
        .ap-title p { margin: 0; }
        .ap-date { font-size: 0.875rem; color: #6b7280; font-weight: 400; margin-top: 4px; }
        .ap-arrow { font-size: 20px; opacity: .6; color: #9ca3af; }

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

        /* Modal Styles */
        .ap-modal::backdrop { background: rgba(0,0,0,.5); }
        .ap-modal { max-width: min(100vw, 900px); width: 96vw; border: 0; border-radius: 16px; padding: 0; box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25); }
        .ap-modal-body { padding: 14px; display: flex; flex-direction: column; gap: 12px; }
        .ap-close { align-self: flex-end; font-size: 22px; background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; width: 36px; height: 36px; cursor: pointer; display: flex; align-items: center; justify-content: center; line-height: 1; }
        .ap-actions { display: flex; gap: 10px; justify-content: center; }
        .ap-btn { padding: 10px 14px; border: 1px solid #e5e7eb; border-radius: 10px; text-decoration: none; color: #374151; background: #fff; transition: background-color 0.2s; }
        .ap-btn:hover { background: #f3f4f6; }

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
            <ul id="materiais-aulas-list" className="ap-list">
                {/* Items will be rendered by script */}
            </ul>
        </div>

         <div className="pdf-section">
            <h2>Outros Modelos de Terços</h2>
            <ul id="outros-modelos-list" className="ap-list">
                {/* Items will be rendered by script */}
            </ul>
        </div>
      </main>

      <dialog id="pdfModal" className="ap-modal" aria-label="Visualizar apostila">
        <div className="ap-modal-body">
          <button className="ap-close" aria-label="Fechar">×</button>
          <iframe id="pdfFrame" style={{width:'100%', aspectRatio:'3/4', border:0, borderRadius:'12px'}} allow="fullscreen"></iframe>
          <div className="ap-actions">
            <a id="pdfOpen" target="_blank" rel="noopener" className="ap-btn">Abrir em nova aba</a>
            <a id="pdfDown" download className="ap-btn">Baixar PDF</a>
          </div>
        </div>
      </dialog>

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

    


