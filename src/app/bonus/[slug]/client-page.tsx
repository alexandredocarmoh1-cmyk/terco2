

'use client';

import { useEffect, useRef } from 'react';
import type { Bonus } from '@/lib/course-data';
import Link from 'next/link';
import { AlertTriangle, Sparkles, CheckSquare, ClipboardCopy, MessageSquare, ArrowRight, Info, Sheet } from 'lucide-react';

export default function BonusClientPage({ bonus }: { bonus: Bonus }) {
  const isVipModule = bonus.link.endsWith('grupo-vip-de-alunas');
  const vipLockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const lessons = (bonus?.videos || []).map((video, index) => {
        const url = typeof video === 'string' ? video : video.url;
        const title = (typeof video === 'string' ? `Aula ${index + 1}` : video.title) || `Aula ${index + 1}`;
        const description = typeof video === 'string' ? '' : video.description;
        const duration_min = typeof video === 'string' ? 0 : video.duration_min;
        const materials = typeof video === 'string' ? undefined : video.materials;
        return {
          id: `${bonus.link}-${index}`,
          video_url: url.replace("?si=", "&").replace(/&rel=0&showinfo=0&controls=0/g, ""),
          title: title,
          description: description,
          duration_min: duration_min || 0, 
          materials: materials,
          order: index
        }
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

      // VIP Lock logic
      if (isVipModule && vipLockRef.current) {
        const vipSection = vipLockRef.current;

        const copyButtons = vipSection.querySelectorAll<HTMLButtonElement>('[data-copy]');
        copyButtons.forEach(btn => {
            const originalText = btn.innerHTML;
            const handleClick = () => {
                const selector = btn.getAttribute('data-copy');
                const sel = vipSection.querySelector<HTMLInputElement>(selector!);
                if (sel) {
                    sel.select();
                    navigator.clipboard.writeText(sel.value || "");
                    btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4"><path d="M20 6 9 17l-5-5"/></svg>';
                    setTimeout(() => { btn.innerHTML = originalText; }, 1500);
                }
            };
            btn.addEventListener('click', handleClick);
        });

        const waButton = vipSection.querySelector<HTMLAnchorElement>('#vip-wa');
        if (waButton) {
            const whatsInput = vipSection.querySelector<HTMLInputElement>('#whats-input');
            const phone = (whatsInput?.value || "").replace(/\D/g, '');
            const msg = encodeURIComponent(
                "Olá! Aqui está o meu comprovante do PIX de R$ 10,00. Pode liberar meu acesso ao Grupo Vip de Alunas?"
            );
            waButton.href = `https://wa.me/55${phone}?text=${msg}`;
            waButton.target = "_blank";
            waButton.rel = "noopener";
        }
      }
    }
  }, [bonus, isVipModule]);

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

        #vip-lock {
          max-width: 720px;
          margin: 2rem auto;
          background-color: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 1rem;
          padding: 2.5rem;
          box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.05), 0 4px 6px -4px rgb(0 0 0 / 0.05);
        }
        .vip-card { margin-bottom: 1.5rem; }
        .vip-card:last-child { margin-bottom: 0; }
        .vip-warn {
          background-color: #fffbeb;
          border: 1px solid #fde68a;
          border-radius: 0.75rem;
          padding: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .vip-warn .icon-wrap {
            background: #fef3c7;
            border-radius: 999px;
            padding: 0.75rem;
            flex-shrink: 0;
        }
        .vip-warn .title {
          font-size: 1.125rem;
          font-weight: 700;
          color: #92400e;
        }
        .vip-warn p {
          margin-top: 0.25rem;
          color: #92400e;
          font-size: 0.875rem;
        }
        .vip-warn p .price {
          font-weight: 700;
          color: #15803d;
        }

        .vip-card h3 {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.125rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }
        .vip-pix-section h3 { color: #4338ca; }
        .vip-field {
          background-color: #f9fafb;
          border: 1px solid #e5e7eb;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          margin-bottom: 0.75rem;
        }
        .vip-field-copy {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .vip-field label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: #4b5563;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }
        .vip-field input {
          background: transparent;
          border: none;
          outline: none;
          font-size: 1rem;
          font-weight: 500;
          color: #111827;
          width: 100%;
        }
        .vip-field-copy button {
          background: #e5e7eb;
          border: none;
          border-radius: 0.5rem;
          padding: 0.5rem;
          cursor: pointer;
          color: #4b5563;
        }
        .vip-field-copy button:hover { background: #d1d5db; }
        .vip-whatsapp-section { background-color: #f0fdf4; border: 1px solid #bbf7d0; padding: 1.5rem; border-radius: 0.75rem; }
        .vip-whatsapp-section h3 { color: #166534; }
        #vip-wa {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          width: 100%;
          background-color: #22c55e;
          color: white;
          font-weight: 700;
          padding: 1rem;
          border-radius: 0.75rem;
          text-decoration: none;
          margin-top: 1rem;
        }
        #vip-wa:hover { background-color: #16a34a; }
        .vip-note { background-color: #eff6ff; border: 1px solid #bfdbfe; padding: 1rem; border-radius: 0.75rem; font-size: 0.875rem; color: #1e40af; }
        .vip-note p { margin: 0; }
        .vip-note strong { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;}
        
        @media (max-width:900px){
          .mod-hero h1{font-size:24px}
          #vip-lock { padding: 1.5rem; }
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
        {!isVipModule ? (
          <div>
            <h2 className="mod-section">Aulas do Módulo</h2>
            <section id="lessonsList" className="mod-stack">
              {/* Aulas renderizadas via JS */}
            </section>
          </div>
        ) : (
          <div ref={vipLockRef} id="vip-lock">
             <div className="vip-card vip-warn">
              <div className="icon-wrap">
                <AlertTriangle className="h-6 w-6 text-amber-500" />
              </div>
              <div>
                <h2 className="title">Acesso Bloqueado!</h2>
                <p>
                  Esse bônus será liberado após o PIX de <span className="price">R$10.</span>
                </p>
              </div>
            </div>

            <div className="vip-card vip-pix-section">
              <h3><Sparkles className="h-5 w-5" /> Faça o Pix agora:</h3>
              
              <div className="vip-field vip-field-copy">
                <div>
                  <label><CheckSquare className="h-4 w-4 text-green-600" /> Chave Pix (CELULAR):</label>
                  <input id="pix-input" value="(22) 99957-6954" readOnly />
                </div>
                <button data-copy="#pix-input" aria-label="Copiar Chave Pix">
                  <ClipboardCopy className="h-4 w-4" />
                </button>
              </div>

              <div className="vip-field">
                <label><CheckSquare className="h-4 w-4 text-green-600" /> Nome:</label>
                <input value="PATRICK MOURA DE JESUS (Meu filho advogado)" readOnly />
              </div>
              <div className="vip-field">
                <label><CheckSquare className="h-4 w-4 text-green-600" /> Banco:</label>
                <input value="Inter S.A" readOnly />
              </div>
              <div className="vip-field">
                <label><CheckSquare className="h-4 w-4 text-green-600" /> Valor:</label>
                <input value="R$ 10,00" readOnly />
              </div>
            </div>

            <div className="vip-card vip-whatsapp-section">
              <h3><MessageSquare className="h-5 w-5" /> Envie o comprovante no WhatsApp do suporte:</h3>
              <div className="vip-field vip-field-copy">
                 <div>
                  <input id="whats-input" value="(22) 99957-6954" readOnly />
                </div>
                <button data-copy="#whats-input" aria-label="Copiar WhatsApp">
                   <ClipboardCopy className="h-4 w-4" />
                </button>
              </div>
              <a id="vip-wa" href="#" className="vip-btn">
                <MessageSquare className="h-5 w-5" />
                CLIQUE AQUI PARA ENVIAR O COMPROVANTE
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>

            <div className="vip-card vip-note">
              <p>
                <strong><Info className="h-5 w-5" /> Já pagou e ainda tá bloqueado?</strong>
                Sem problema! É só mandar o comprovante no número do suporte que a gente te coloca no grupo VIP de alunas. ❤️
              </p>
            </div>
          </div>
        )}
      </main>

      {!isVipModule && (
        <aside className="mod-progress">
            <div>
            <strong>Parabéns pelo progresso! 🎉</strong>
            <p className="text-sm text-muted-foreground mt-1">Continue sua jornada explorando outros módulos disponíveis.</p>
            </div>
            <Link href="/" className="btn-primary">Ver Todos os Módulos</Link>
        </aside>
      )}
    </>
  );
}
