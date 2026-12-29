import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BASE, CATEGORIES, POSTS, fmtDate, kickerClass } from '@/lib/posts';

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export default async function EditoriaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const info = CATEGORIES.find((c) => c.slug === slug);
  if (!info) notFound();

  const items = POSTS.filter((p) => p.cat_slug === slug);

  return (
    <section className="front-section">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Navegação">
          <Link href="/">Capa</Link>
          <span>/</span>
          <span>{info.cat}</span>
        </nav>

        <div className="page-hero">
          <div className="kicker">Editoria</div>
          <h1>{info.cat}</h1>
          <p>{info.desc}</p>
        </div>

        <div className="sec-head">
          <h2>Publicações Recentes</h2>
          <span>{items.length} matéria(s) nesta POC</span>
        </div>

        <div className="news-grid">
          {items.map((p) => (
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
          ))}
        </div>
      </div>
    </section>
  );
}
