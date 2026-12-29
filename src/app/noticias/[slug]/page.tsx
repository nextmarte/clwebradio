import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BASE, POSTS, fmtDate, kickerClass } from '@/lib/posts';

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export default async function NoticiaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = POSTS.filter((p) => p.id !== post.id).slice(0, 3);
  const wppShare = `https://wa.me/?text=${encodeURIComponent(
    `${post.title} — Web Rádio Censura Livre ${post.link}`
  )}`;

  return (
    <article className="article-page">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Navegação">
          <Link href="/">Capa</Link>
          <span>/</span>
          <Link href={`/editoria/${post.cat_slug}`}>{post.cat}</Link>
        </nav>

        <div className="article-shell">
          <header className="article-header">
            <div className={kickerClass(post.cat_color)}>{post.cat}</div>
            <h1>{post.title}</h1>
            <p className="article-deck">{post.excerpt}</p>
            <div className="article-meta-row">
              <div className="byline" style={{ margin: 0 }}>
                {fmtDate(post.date)} · REDAÇÃO CENSURA LIVRE
              </div>
              <div className="share-row">
                <a
                  href={wppShare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="share-btn"
                >
                  Compartilhar no WhatsApp
                </a>
                <a
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="share-btn ghost"
                >
                  Publicação original ↗
                </a>
              </div>
            </div>
          </header>

          <figure className="article-hero">
            <img
              src={`${BASE}${post.image}`}
              alt={post.title}
              style={{ objectPosition: post.img_pos || 'center center' }}
            />
          </figure>

          <div className="article-body">
            {(post.paragraphs.length ? post.paragraphs : [post.excerpt]).map(
              (t, idx) => (
                <p key={idx}>{t}</p>
              )
            )}
          </div>

          <div className="article-back-row">
            <Link href="/" className="btn-ghost">
              ← Voltar para a Capa
            </Link>
            <Link href={`/editoria/${post.cat_slug}`} className="btn-ink">
              Mais em {post.cat} →
            </Link>
          </div>
        </div>
      </div>

      <section className="front-section related-band">
        <div className="wrap">
          <div className="sec-head">
            <h2>Leia Também</h2>
            <Link href="/" className="sec-link">
              Ir para a capa →
            </Link>
          </div>
          <div className="news-grid related-grid">
            {related.map((p) => (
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
                  <div className="card-date">{fmtDate(p.date)}</div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
