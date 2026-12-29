'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { BASE, POSTS, fmtDate, kickerClass } from '@/lib/posts';

function SearchResults() {
  const params = useSearchParams();
  const q = (params.get('q') || '').trim();
  const ql = q.toLowerCase();
  const list = ql
    ? POSTS.filter((p) =>
        `${p.title} ${p.excerpt} ${p.cat}`.toLowerCase().includes(ql)
      )
    : POSTS;

  return (
    <section className="front-section">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Navegação">
          <Link href="/">Capa</Link>
          <span>/</span>
          <span>Busca</span>
        </nav>

        <div className="page-hero">
          <div className="kicker">Acervo</div>
          <h1>{q ? `Resultados para “${q}”` : 'Todas as Notícias'}</h1>
          <p>{list.length} matéria(s) encontrada(s) nesta POC.</p>
        </div>

        <div className="news-grid">
          {list.length === 0 ? (
            <div className="empty-msg">
              Nenhuma notícia encontrada para esta busca.
            </div>
          ) : (
            list.map((p) => (
              <article key={p.id} className="news-card">
                <Link href={`/noticias/${p.slug}`} className="card-link">
                  <div className="card-photo">
                    <img
                      src={`${BASE}${p.image}`}
                      alt={p.title}
                      style={{ objectPosition: p.img_pos || 'center center' }}
                    />
                  </div>
                  <div className={kickerClass(p.cat_color)}>{p.cat}</div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <div className="card-date">{fmtDate(p.date)}</div>
                </Link>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default function BuscaPage() {
  return (
    <Suspense fallback={<div className="wrap" style={{ padding: '40px 24px' }}>Carregando busca…</div>}>
      <SearchResults />
    </Suspense>
  );
}
