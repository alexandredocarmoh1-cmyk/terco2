
'use client';

import { useEffect } from 'react';
import type { Bonus } from '@/lib/course-data';
import Link from 'next/link';

export default function BonusClientPage({ bonus }: { bonus: Bonus }) {

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const lessons = (bonus?.videos || []).map((video, index) => ({
        id: `${bonus.link}-${index}`,
        video_url: video.replace("?si=", "&").replace(/&rel=0&showinfo=0&controls=0/g, ""),
        title: `Aula ${index + 1}`,
        description: '',
        duration_min: 0, 
        pdf_url: null,
        order: index
      }));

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
      const hasPdf = uniq.some(l => !!l.pdf_url);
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
                  <div class="meta"><span>Aula ${i+1}</span> ${duration > 0 ? `<span>•</span> <span>${duration} min</span>` : ''}</div>
                  <div class="title">${l.title||''}</div>
                  ${l.description ? `<div class="desc">${l.description||''}</div>` : ''}
                  ${l.pdf_url ? `<div class="pdf">📄 <a href="${l.pdf_url}" target="_blank" rel="noopener">Baixar PDF</a></div>` : ``}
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
      
      window.history.scrollRestoration = 'manual';
      requestAnimationFrame(()=> window.scrollTo(0,0));
    }
  }, [bonus]);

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
        @media (min-width: 768px) {
          .mod-main { grid-template-columns: 1fr 300px; }
        }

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
        .meta{display:flex;gap:10px;align-items:center;color:#6b7280;font-size:12px;margin-bottom:6px}
        .title{font-weight:700}
        .desc{font-size:14px;margin-top:4px;color:#374151}
        .pdf{margin-top:8px}
        .pdf a{font-weight:600; color: var(--amber); text-decoration: none;}
        .pdf a:hover { text-decoration: underline; }

        .mod-progress{
          margin-top: 42px; padding:16px;border:1px solid var(--line);border-radius:14px;
          background:#fff;display:flex; flex-direction: column; align-items:flex-start; gap:12px;
          align-self: start;
        }
        .mod-progress strong { font-family: 'Poppins', sans-serif; }
        .btn-primary{display:inline-flex;align-items:center;justify-content:center;padding:10px 14px;border-radius:10px;
          background:linear-gradient(180deg,#f1c76c,#d1a45a);color:#2b210f;text-decoration:none;border:1px solid rgba(0,0,0,.08); font-weight: 600;}
        .btn-primary:hover { background:linear-gradient(180deg,#e9bf61,#c89c52); }
        .back-btn-container { max-width:1050px;margin:16px auto;padding:0 16px; }
        
        @media (max-width:900px){
          .mod-hero h1{font-size:24px}
        }
        @media (max-width: 767px) {
          .mod-main { grid-template-columns: 1fr; }
          .mod-progress { order: -1; margin-top: 10px; }
        }
      `}</style>
      
      <header className="mod-hero">
        <div className="mod-wrap">
          <h1 id="modTitle">{bonus.title}</h1>
          <p className="mod-sub" id="modSub">{bonus.description}</p>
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
        <aside className="mod-progress">
          <div>
            <strong>Parabéns pelo progresso! 🎉</strong>
            <p className="text-sm text-muted-foreground mt-1">Continue sua jornada explorando outros módulos disponíveis.</p>
          </div>
          <Link href="/" className="btn-primary">Ver Todos os Módulos</Link>
        </aside>
      </main>
    </>
  );
}
