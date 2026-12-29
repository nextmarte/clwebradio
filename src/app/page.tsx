import Link from 'next/link';
import { BASE, POSTS, SHOWS, fmtDate, kickerClass } from '@/lib/posts';

export default function HomePage() {
  const lead = POSTS[0];
  const rail = POSTS.slice(1, 5);
  const more = POSTS.slice(5);

  return (
    <>
      <section className="front-section">
        <div className="wrap">
          <div className="editorial-grid">
            <article className="lead-article">
              <Link href={`/noticias/${lead.slug}`}>
                <div className={kickerClass(lead.cat_color)}>{lead.cat}</div>
                <h1 className="lead-title">{lead.title}</h1>
                <p className="lead-deck">{lead.excerpt}</p>
                <div className="byline">
                  {fmtDate(lead.date)} · REDAÇÃO CENSURA LIVRE
                </div>
                <div className="lead-photo">
                  <img
                    src={`${BASE}${lead.image}`}
                    alt={lead.title}
                    style={{ objectPosition: lead.img_pos || 'center center' }}
                  />
                </div>
              </Link>
            </article>

            <div className="v-divider" aria-hidden="true" />

            <aside>
              <div className="rail-head">Últimas Notícias</div>
              {rail.map((p) => (
                <article key={p.id} className="rail-item-wrap">
                  <Link href={`/noticias/${p.slug}`} className="rail-item">
                    <div>
                      <div className={kickerClass(p.cat_color)}>{p.cat}</div>
                      <h3>{p.title}</h3>
                      <div className="rail-meta">{fmtDate(p.date)}</div>
                    </div>
                    <div className="rail-thumb">
                      <img
                        src={`${BASE}${p.image}`}
                        alt={p.title}
                        style={{ objectPosition: p.img_pos || 'center center' }}
                      />
                    </div>
                  </Link>
                </article>
              ))}
            </aside>
          </div>
        </div>
      </section>

      <section className="front-section">
        <div className="wrap">
          <div className="sec-head">
            <h2>Mais Recentes do Acervo</h2>
            <span>{more.length} matérias · Clique para abrir a página</span>
          </div>
          <div className="news-grid">
            {more.map((p) => (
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

      <section className="front-section">
        <div className="wrap">
          <div className="sec-head">
            <h2>Programação &amp; Séries</h2>
            <Link href="/programacao" className="sec-link">
              Ver grade completa →
            </Link>
          </div>
          <div className="shows-grid">
            {SHOWS.map((s) => (
              <Link href="/programacao" className="show-card" key={s.name}>
                <div className={`show-cover ${s.cls}`}>
                  <span className="show-time">{s.time}</span>
                  <div className="show-art-title">
                    {s.art[0]}
                    <br />
                    {s.art[1]}
                  </div>
                </div>
                <div className="show-name">{s.name}</div>
                <div className="show-desc">{s.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="manifesto">
        <div className="wrap">
          <div className="manifesto-grid">
            <blockquote>
              “A Web Rádio Censura Livre nasceu para levar à população uma fonte
              alternativa de notícias — dando voz a quem os grandes meios
              insistem em silenciar.”
            </blockquote>
            <div className="support-card">
              <h3>Fale com a redação ou anuncie</h3>
              <p>
                Envie pautas, denúncias, recados ou pedidos musicais diretamente
                pelo nosso WhatsApp.
              </p>
              <Link className="btn-pine" href="/contato">
                Ir para Contato &amp; Redação →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
