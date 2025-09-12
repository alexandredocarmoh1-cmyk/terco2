
'use client';

import { modules } from '@/lib/course-data';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

// Mock data, as per instructions. This would be replaced by a real data fetch.
const suppliersData = [
    { id: '1', name: 'Contas & Co.', city: 'São Paulo, SP', description: 'Grande variedade de contas, cristais e pérolas para terços.', phones: ['11987654321'], whatsapp: ['11987654321'], site_url: 'https://example.com', instagram_url: 'https://instagram.com/contasco', logo_url: 'https://picsum.photos/seed/contasco/56/56', badge: 'Recomendado' },
    { id: '2', name: 'Fios & Tramas', city: 'Belo Horizonte, MG', description: 'Fios encerados, de nylon e silicone de alta resistência.', phones: ['31912345678'], whatsapp: ['31912345678'], site_url: null, instagram_url: 'https://instagram.com/fiostramas', logo_url: null, badge: null },
    { id: '3', name: 'Cruzes Divinas', city: 'Fortaleza, CE', description: 'Crucifixos, medalhas e entremeios em metal e madeira.', phones: ['85999998888'], whatsapp: ['85999998888'], site_url: 'https://example.com', instagram_url: 'https://instagram.com/cruzesdivinas', logo_url: 'https://picsum.photos/seed/cruzes/56/56', badge: 'Exclusivo' },
    { id: '4', name: 'Arte em Resina', city: 'Curitiba, PR', description: 'Entremeios personalizados e santinhos em resina.', phones: ['41988776655'], whatsapp: ['41988776655'], site_url: 'https://example.com', instagram_url: null, logo_url: null, badge: null },
];


export default function MeusFornecedoresPage() {
  const [suppliers, setSuppliers] = useState(suppliersData);
  const [filteredSuppliers, setFilteredSuppliers] = useState(suppliersData);
  const [query, setQuery] = useState('');

  const module = modules.find(m => m.link === '/modules/meus-fornecedores');

  useEffect(() => {
    // This is where you would fetch data from a CMS or API
    // For now, we use the mock data
    const list = suppliers.filter(s => 
      !query || (`${s.name} ${s.city} ${s.description}`).toLowerCase().includes(query.toLowerCase())
    );
    setFilteredSuppliers(list);
  }, [query, suppliers]);


  if (!module) {
    notFound();
  }

  const num = (s: string) => String(s||"").replace(/\D/g,"");
  const waMsg = encodeURIComponent("Olá! Vim do curso de Terços e gostaria de informações/preços.");
  const makeWA = (n: string) => `https://wa.me/${num(n)}?text=${waMsg}`;
  const initials = (t: string) => t.trim().split(/\s+/).slice(0,2).map(w=>w[0]||"").join("").toUpperCase() || "FX";

  return (
    <>
      <style>{`
        :root{ 
          --gold:#D2A85C; --cocoa:#4b2f1a; --amber:#935624; 
          --line:#e5e7eb; --muted:#6b7280; --green:#22c55e; --card:#fff; 
          --ink:#1f2937;
        }
        body { background-color: #F7F7F9; font-family: 'Inter', sans-serif; }
        .mod-hero{
          color:#fff; padding:32px 16px; border-radius:0 0 18px 18px;
          background:
            radial-gradient(1200px 500px at 85% -10%, rgba(255,255,255,.14), transparent 60%),
            radial-gradient(800px 600px at -10% 120%, rgba(255,210,130,.22), transparent 60%),
            linear-gradient(135deg, var(--cocoa) 0%, var(--amber) 45%, #d4a764 100%);
        }
        .mod-wrap{max-width:1050px;margin:0 auto}
        .mod-hero h1{margin:0 0 6px;font-size:28px; font-family: 'Poppins', sans-serif;}
        .mod-sub{margin:0 0 8px;opacity:.95}
        
        #forn-toolbar{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:14px 0}
        #forn-toolbar .search{flex:1;min-width:260px;display:flex;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 12px}
        #forn-toolbar input{border:0;outline:0;width:100%;font:inherit; background: transparent;}
        .small{font-size:12px;color:var(--muted)}
        .grid{display:grid;gap:14px}
        @media(min-width:740px){.grid{grid-template-columns:1fr 1fr}}
        @media(min-width:1080px){.grid{grid-template-columns:1fr 1fr 1fr}}
        .card{position:relative;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:12px;transition:.2s}
        .card:hover{box-shadow:0 10px 24px rgba(0,0,0,.06);transform:translateY(-2px)}
        .head{display:flex;gap:12px;align-items:center}
        .logo{width:56px;height:56px;border-radius:12px;background:#f4f4f6;color:#555;display:flex;align-items:center;justify-content:center;font-weight:700; object-fit: cover;}
        .name{font-weight:700}
        .city{font-size:12px;color:var(--muted)}
        .desc{font-size:14px;color:#374151;line-height:1.45;max-height:3.9em;overflow:hidden}
        .btnrow{display:flex;flex-wrap:wrap;gap:8px; margin-top: auto; padding-top: 12px;}
        .btn{display: inline-flex; align-items: center; justify-content: center; padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;font-weight:600;font-size:14px;text-decoration:none;color:#1f2937}
        .btn:hover{background:#f7f7f7}
        .btn.wa{background:var(--green);border-color:var(--green);color:#fff}
        .badge{position:absolute;top:10px;right:10px;background:#fde68a;color:#7c5b13;font-weight:700;padding:4px 8px;border-radius:999px;font-size:12px}
        .back-btn-container { max-width:1050px;margin:16px auto;padding:0 16px; }
      `}</style>
      
      <div className="back-btn-container">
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

      <main className="mod-wrap px-4">
        <section id="forn-toolbar">
          <div className="search">
            <input 
              id="sup-q" 
              placeholder="Buscar por nome, cidade ou descrição..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div id="sup-count" className="small">
            {filteredSuppliers.length} fornecedor{filteredSuppliers.length !== 1 ? 'es' : ''}
          </div>
        </section>
        
        <section id="sup-grid" className="grid">
          {filteredSuppliers.length > 0 ? filteredSuppliers.map(s => {
              const wa  = (s.whatsapp?.length) ? makeWA(s.whatsapp[0]) : null;
              const tel = (s.phones?.length)   ? `tel:${num(s.phones[0])}` : null;
              const site= s.site_url || null;
              const ig  = s.instagram_url || null;
              return (
                <article className="card" data-id={s.id||''} key={s.id}>
                  {s.badge && <span className="badge">{s.badge}</span>}
                  <div className="head">
                    {s.logo_url 
                      ? <img className="logo" src={s.logo_url} alt={`Logo ${s.name}`} />
                      : <div className="logo">{initials(s.name)}</div>
                    }
                    <div>
                      <div className="name">{s.name||''}</div>
                      <div className="city">{s.city||''}</div>
                    </div>
                  </div>
                  <div className="desc">{s.description||''}</div>
                  <div className="btnrow">
                    {wa   && <a className="btn wa" target="_blank" rel="noopener" href={wa}>WhatsApp</a>}
                    {site && <a className="btn" target="_blank" rel="noopener" href={site}>Site</a>}
                    {tel  && <a className="btn" href={tel}>Ligar</a>}
                    {ig   && <a className="btn" target="_blank" rel="noopener" href={ig}>Instagram</a>}
                  </div>
                </article>
              )
          }) : <div className="small">Nenhum fornecedor encontrado.</div>}
        </section>
      </main>
      
      <footer className="bg-accent text-accent-foreground py-4 mt-16">
        <div className="container mx-auto text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Rosarium Portal. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}
