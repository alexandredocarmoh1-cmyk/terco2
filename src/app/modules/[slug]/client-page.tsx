
'use client';

import { useEffect } from 'react';
import type { Module } from '@/lib/course-data';
import Link from 'next/link';

function MaterialsSection() {
  return (
    <>
      <section id="materials-box">
        <div className="mat-card">
          <h3>🧾 Lista de materiais indispensáveis para execução:</h3>
          <div className="pill-grid">
            <span className="pill p-rose">🧷 Tesoura</span>
            <span className="pill p-blue">🔪 Alicate de corte</span>
            <span className="pill p-orange">🔥 Isqueiro</span>
            <span className="pill p-mint">🗜️ Alicate bico redondo</span>
            <span className="pill p-pink">🧪 Canudinho</span>
            <span className="pill p-lilac">📏 Régua ou fita métrica</span>
          </div>
          <div className="tip">💡 <strong>Dica:</strong> Indicamos comprar um kit de alicates de biju; você encontra facilmente na internet kits com 3 alicates.</div>
        </div>

        <div className="mat-card">
          <h3>🧰 Itens para montagem das peças em si:</h3>
          <div className="cols">
            <div>
              <h4>🧵 Fios e fitas</h4>
              <ul>
                <li>Fio encerado de boa qualidade</li>
                <li>Fio de cetim ou rabo de rato</li>
                <li>Fio nylon torcido</li>
              </ul>

              <h4>✝️ Cruzes e entremeios</h4>
              <ul>
                <li>Cruzes de tamanho e cor variadas</li>
                <li>Cruzes para montagem</li>
                <li>Entremeios</li>
              </ul>

              <h4>📿 Contas e pérolas</h4>
              <ul>
                <li>Contas, miçangas e pérolas variadas</li>
                <li>Contas com detalhes especiais (cruz, santo)</li>
                <li>Tamanhos para diferentes fios</li>
              </ul>
            </div>

            <div>
              <h4>🧷 Acessórios da montagem</h4>
              <ul>
                <li>Argolas em metal inox</li>
                <li>Fechos e presilhas</li>
                <li>Fecho lagosta</li>
              </ul>

              <h4>🎁 Embalagens</h4>
              <ul>
                <li>Saquinhos de organza ou veludo</li>
                <li>Caixinhas para presente</li>
                <li>Etiquetas para personalização</li>
              </ul>

              <h4>🛒 Onde comprar?</h4>
              <ul>
                <li>Confira nossa lista de fornecedores</li>
                <li>Links atualizados no módulo</li>
                <li>Dicas de onde encontrar</li>
              </ul>
            </div>
          </div>

          <div className="cta">
            <Link className="btn-primary" href="/modules/meus-fornecedores">Ver Fornecedores</Link>          </div>
        </div>
      </section>
      <style>{`
        .mat-card{background:var(--card,#fff);border:1px solid var(--line,#e5e7eb);border-radius:16px;padding:18px;margin:16px 0}
        .mat-card h3{margin:0 0 12px;font-size:18px}
        .pill-grid{display:grid;grid-template-columns:1fr;gap:10px;margin-bottom:12px}
        .pill{display:flex;align-items:center;gap:8px;padding:12px;border-radius:12px;font-weight:600}
        .p-rose{background:#fde2e4}
        .p-blue{background:#e4f0ff}
        .p-orange{background:#ffe7d1}
        .p-mint{background:#e6faea}
        .p-pink{background:#f7e7f5}
        .p-lilac{background:#efe7ff}
        .tip{margin-top:6px;background:#fff5c2;border:1px solid #f5e197;border-radius:12px;padding:10px 12px;color:#7c6515}
        .cols{display:grid;grid-template-columns:1fr;gap:16px}
        .cols h4{margin:8px 0 6px;font-size:16px}
        .cols ul{margin:0 0 10px 18px;color:var(--muted,#64748b)}
        .cta{display:flex;justify-content:center;margin-top:6px}
        .cta > .btn-primary { font-weight: 700; }
        @media(min-width:900px){
          .pill-grid{grid-template-columns:1fr 1fr}
          .cols{grid-template-columns:1fr 1fr}
        }
      `}</style>
    </>
  );
}

export default function ModuleClientPage({ module }: { module: Module }) {
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const lessons = (module?.videos || []).map((video, index) => {
        const url = typeof video === 'string' ? video : video.url;
        const title = (typeof video === 'string' ? `Aula ${index + 1}` : video.title) || `Aula ${index + 1}`;
        const description = typeof video === 'string' ? '' : video.description;
        const duration_min = typeof video === 'string' ? 0 : video.duration_min;
        const materials = typeof video === 'string' ? undefined : video.materials;
        return {
          id: `${module.link}-${index}`,
          video_url: url.replace("?si=", "&").replace(/&rel=0&showinfo=0&controls=0/g, ""),
          title: title,
          description: description,
          duration_min: duration_min || 0,
          materials: materials,
          order: index
        };
      });

      // ==== DEDUPLICAÇÃO e ORDENAÇÃO ====
      const seen = new Set();
      const uniq = [];
      for (const l of lessons) {
        const key = (l.id||"") + "|" + (l.video_url||"");
        if (seen.has(key)) continue;
        seen.add(key); uniq.push(l);
      }
      uniq.sort((a,b) => (a.order??0) - (b.order??0));

      // ==== MÉTRICAS DO MÓDULO ====
      const totalMin = uniq.reduce((s,l)=> s + (Number(l.duration_min)||0), 0);
      const hasPdf = uniq.some(l => !!l.materials?.some(m => m.url.includes('pdf')));
      const $met = document.getElementById('modMetrics');
      if ($met) {
        const pill = (txt, icon) => `<span class="pill">${icon} ${txt}</span>`;
        $met.innerHTML = [
            pill(`${uniq.length} aulas`, `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 8 8 4-8 4-8-4 8-4z"/><path d="M12 12v8"/><path d="m8 10 8 4"/><path d="m8 14 8-4"/></svg>`),
            totalMin > 0 ? pill(`${totalMin} min total`, `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`) : '',
            hasPdf ? pill(`PDF incluído`, `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>`) : ''
        ].join("");
      }

      // ==== HELPERS DE VÍDEO ====
      const ytId = (u="") => (u.match(/youtu\.be\/([^?&#]+)/)?.[1]) ||
                             (u.match(/[?&]v=([^&#]+)/)?.[1]) ||
                             (u.match(/embed\/([^?&#]+)/)?.[1]) ||
                             (u.match(/shorts\/([^?&#]+)/)?.[1]) || "";
      const posterFrom = (u) => {
        const id = ytId(u); if(!id) return "";
        return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
      };
      const embedFrom = (u, startAt=0) => {
        const id = ytId(u); if(id) {
          return `https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0&modestbranding=1&start=${startAt||0}&controls=1&showinfo=0`;
        }
        const m = u.match(/drive\.google\.com\/file\/d\/([^/]+)/);
        if (m) return `https://drive.google.com/file/d/${m[1]}/preview?autoplay=1&mute=1&playsinline=1`;
        return u;
      };

      // ==== RENDERIZAÇÃO DAS AULAS ====
      const $list = document.getElementById('lessonsList');
      if ($list) {
          $list.innerHTML = uniq.map((l,i)=> {
            const poster = posterFrom(l.video_url) || '';
            const startAt = Number(l.start_at)||0;
            const duration = l.duration_min || 0;
            
            const materialsHtml = (l.materials || []).map(mat => {
                const isPdf = mat.url.includes('.pdf') || (mat.url.includes('drive.google.com') && !mat.url.includes('spreadsheets'));
                const isSheet = mat.url.includes('spreadsheets');
                let icon = '📄';
                if(isSheet) icon = '📊';

                return `<div class="pdf">${icon} <a href="${mat.url}" target="_blank" rel="noopener">${mat.title}</a></div>`;
            }).join('');

            return `
              <article class="lesson-card">
                <div class="lesson-media" data-url="${encodeURI(l.video_url||'')}" data-start="${startAt}">
                  ${poster ? `<img class="poster" src="${poster}" alt="Capa da aula ${l.title||''}">` : `<div class="poster" style="background:#111"></div>`}
                  <button class="play" aria-label="Assistir Aula">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    Assistir Aula
                  </button>
                </div>
                <div class="lesson-body">
                  <div class="meta"><span class="pill-aula">Aula ${i+1}</span> ${duration > 0 ? `<span>${duration} min</span>` : ''}</div>
                  <div class="title">${l.title||''}</div>
                  ${l.description ? `<div class="desc">${l.description||''}</div>` : ''}
                  ${materialsHtml}
                </div>
              </article>`;
          }).join("");
      }

      // ==== PLAY LIMPO ====
      const playHandler = (e)=>{
        const btn = e.target.closest('.play'); if(!btn) return;
        e.preventDefault();
        const wrap = btn.closest('.lesson-media');
        const url = decodeURI(wrap.dataset.url||""); const start = Number(wrap.dataset.start||0);
        const src = embedFrom(url, start);

        const iframe = document.createElement('iframe');
        iframe.src = src.includes('/embed/') ? src + '&autoplay=1' : src;
        iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        iframe.style.cssText = "width:100%;aspect-ratio:16/9;border:0;display:block";
        wrap.innerHTML = ""; wrap.appendChild(iframe);

        setTimeout(()=>{ wrap.scrollIntoView({behavior:'smooth', block:'center'}); }, 50);
      };

      $list?.removeEventListener('click', playHandler);
      $list?.addEventListener('click', playHandler);
    }
  }, [module]);

  return (
    <>
      <style>{`
        :root{
          --gold:#D2A85C; --cocoa:#4b2f1a; --amber:#935624; --line:#e5e7eb; --ink:#1f2937;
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
        .mod-metrics{display:flex;gap:14px;flex-wrap:wrap;font-size:14px;opacity:.95}
        .mod-metrics .pill{display:inline-flex;gap:6px;align-items:center;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.25);padding:6px 10px;border-radius:999px}

        .mod-main{max-width:1050px;margin:16px auto;padding:0 16px; display: grid; grid-template-columns: 1fr; gap: 24px; }

        .mod-section{font-size:18px;margin:10px 0 12px; font-family: 'Poppins', sans-serif;}
        .mod-stack{display:flex;flex-direction:column;gap:16px}

        .lesson-card{background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}
        .lesson-media{position:relative;background:#000}
        .lesson-media .poster{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;filter:brightness(.92)}
        .lesson-media .play{
          position:absolute;inset:0;margin:auto;width:140px;height:42px;border-radius:999px;border:0;
          display:flex;align-items:center;justify-content:center;gap:8px;
          background:rgba(255,255,255,.92);font-weight:700;cursor:pointer; font-size: 14px;
        }
        .lesson-body{padding:12px 14px}
        .meta{display:flex;gap:10px;align-items:center;color:#6b7280;font-size:13px;margin-bottom:6px}
        .meta .pill-aula { border:1px solid #ccc; padding: 2px 8px; border-radius: 999px; font-size: 12px;}
        .title{font-weight:700}
        .desc{font-size:14px;margin-top:4px;color:#374151}
        .pdf{margin-top:8px}
        .pdf a{font-weight:600; color: var(--amber); text-decoration: none;}
        .pdf a:hover { text-decoration: underline; }

        .mod-progress{
          max-width: 320px;
          margin: 42px auto; 
          padding:16px;border:1px solid var(--line);border-radius:14px;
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
        .back-btn-container { max-width:1050px;margin:16px auto;padding:0 16px; }
        
        @media (max-width:900px){
          .mod-hero h1{font-size:24px}
        }
      `}</style>

      <header className="mod-hero">
        <div className="mod-wrap">
          <h1 id="modTitle">{module.title}</h1>
          <p className="mod-sub" id="modSub">{module.description}</p>
          <div className="mod-metrics" id="modMetrics">
             {/* Métricas preenchidas via JS */}
          </div>
        </div>
      </header>

      <main className="mod-main">
        <div>
          <h2 className="mod-section">Aulas do Módulo</h2>
          <section id="lessonsList" className="mod-stack">
            {/* Aulas renderizadas via JS */}
          </section>
        </div>
        {module.link === '/modules/materiais' && <MaterialsSection />}
      </main>
      
      <aside className="mod-progress">
        <div>
          <strong>Parabéns pelo progresso! 🎉</strong>
          <p className="text-sm text-muted-foreground mt-1">Continue sua jornada explorando outros módulos disponíveis.</p>
        </div>
        <Link href="/" className="btn-primary">Ver Todos os Módulos</Link>
      </aside>
    </>
  );
}
