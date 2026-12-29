'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import postsData from '@/data/posts.json';

interface Post {
  id: number;
  date: string;
  title: string;
  excerpt: string;
  cat: string;
  cat_color: string;
  image: string;
  img_pos?: string;
  link: string;
  paragraphs: string[];
}

const POSTS = postsData as Post[];
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
const CATEGORIES = [
  { key: 'ALL', label: 'Capa' },
  { key: 'Política Nacional', label: 'Política' },
  { key: 'Saúde Pública', label: 'Saúde Pública' },
  { key: 'Rio & São Gonçalo', label: 'Rio & São Gonçalo' },
  { key: 'Direitos & Memória', label: 'Direitos & Memória' },
  { key: 'Cultura & Memória', label: 'Cultura' },
];

const SHOWS = [
  {
    cls: 'c1',
    time: 'Seg–Sex · Ao Vivo',
    art: ['Boletim', 'Censura Livre'],
    name: 'Boletim Censura Livre',
    desc: 'Noticiário diário independente, foco em serviços públicos, sindicatos e Brasil real.',
  },
  {
    cls: 'c2',
    time: 'Série Especial',
    art: ['Economia', 'é Fácil'],
    name: 'Economia é Fácil',
    desc: 'Análise acessível sobre orçamento, trabalho, inflação e reformas no Congresso.',
  },
  {
    cls: 'c3',
    time: 'Cultura & Memória',
    art: ['Vozes de', 'São Gonçalo'],
    name: 'Vozes de São Gonçalo',
    desc: 'História local, literatura popular e conversas com trabalhadores da região.',
  },
  {
    cls: 'c4',
    time: '24h no AutoDJ',
    art: ['Acervo', 'Musical Livre'],
    name: 'Acervo Musical Livre',
    desc: 'Curadoria contínua de música brasileira, protesto e cultura independente.',
  },
];

function fmtDate(iso: string) {
  const [y, m, d] = iso.split('-');
  const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
  return `${d} ${months[parseInt(m, 10) - 1]} ${y}`;
}

function kickerClass(color: string) {
  if (color === 'pine') return 'kicker pine';
  if (color === 'ochre') return 'kicker ochre';
  return 'kicker';
}

export default function PortalClient() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [playLabel, setPlayLabel] = useState('Ouvir Ao Vivo');
  const [volume, setVolume] = useState(0.85);
  const [track, setTrack] = useState('Web Rádio Censura Livre — Transmissão 24h');
  const [logoVariant, setLogoVariant] = useState<'A' | 'B'>('A');
  const [category, setCategory] = useState('ALL');
  const [query, setQuery] = useState('');
  const [draftQuery, setDraftQuery] = useState('');
  const [activePost, setActivePost] = useState<Post | null>(null);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    let mounted = true;
    async function loadNowPlaying() {
      try {
        const res = await fetch('https://cast.hoost.com.br/api/nowplaying/clwebrad');
        const data = await res.json();
        const song =
          data?.now_playing?.song?.text ||
          data?.song?.text ||
          data?.current_track?.title;
        if (mounted && song) setTrack(song);
      } catch {
        // Keep fallback title gracefully
      }
    }
    loadNowPlaying();
    const id = setInterval(loadNowPlaying, 25000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activePost ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activePost]);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!playing) {
      try {
        await audio.play();
        setPlaying(true);
        setPlayLabel('Pausar');
      } catch {
        setPlayLabel('Tentar de novo');
      }
    } else {
      audio.pause();
      setPlaying(false);
      setPlayLabel('Ouvir Ao Vivo');
    }
  }

  const isDefaultView = category === 'ALL' && !query.trim();
  const lead = POSTS[0];
  const rail = POSTS.slice(1, 5);

  const gridPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = isDefaultView ? POSTS.slice(5) : POSTS.slice();
    if (category !== 'ALL') list = list.filter((p) => p.cat === category);
    if (q) {
      list = list.filter((p) =>
        `${p.title} ${p.excerpt} ${p.cat}`.toLowerCase().includes(q)
      );
    }
    return list;
  }, [category, query, isDefaultView]);

  const logoSrc =
    logoVariant === 'A'
      ? `${BASE}/assets/brand/v5-mark.svg`
      : `${BASE}/assets/brand/v5-mark-signal.svg`;

  return (
    <>
      <audio
        ref={audioRef}
        preload="none"
        src="https://cast.hoost.com.br:20064/stream"
      />

      {/* Barra persistente de rádio ao vivo */}
      <div className="radio-bar" role="region" aria-label="Transmissão ao vivo">
        <div className="radio-inner">
          <button
            type="button"
            className={`radio-play ${playing ? 'playing' : ''}`}
            onClick={togglePlay}
          >
            <span className="radio-dot" />
            <span>{playLabel}</span>
          </button>
          <div className={`eq ${playing ? 'active' : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="radio-now">
            <span className="radio-kicker">No Ar</span>
            <span className="radio-track">{track}</span>
          </div>
          <div className="vol-wrap">
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
            />
          </div>
          <span className="radio-meta">MP3 · 128 KBPS</span>
          <a
            className="radio-cta"
            href="https://wa.me/5521998336490"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedir Música
          </a>
        </div>
      </div>

      {/* Faixa de validação POC + comparador de logo */}
      <div className="poc-strip">
        <div className="poc-strip-inner">
          <span>POC DE VALIDAÇÃO · DADOS REAIS DO SITE ATUAL (DEZ/2026)</span>
          <div className="logo-switch">
            <span>Testar logo:</span>
            <button
              type="button"
              className={logoVariant === 'A' ? 'active' : ''}
              onClick={() => setLogoVariant('A')}
            >
              A · Monograma CL
            </button>
            <button
              type="button"
              className={logoVariant === 'B' ? 'active' : ''}
              onClick={() => setLogoVariant('B')}
            >
              B · Sinal Vermelho
            </button>
          </div>
        </div>
      </div>

      {/* Masthead editorial */}
      <header className="masthead">
        <div className="wrap">
          <div className="masthead-top">
            <span>Terça-feira, 29 de dezembro de 2026</span>
            <span className="loc">São Gonçalo · Rio de Janeiro · Brasil</span>
          </div>

          <div className="masthead-main">
            <div className="brand-lockup">
              <div className="brand-mark">
                <img src={logoSrc} alt="Web Rádio Censura Livre" />
              </div>
              <div>
                <div className="brand-wordmark">
                  Censura <span>Livre</span>
                </div>
                <div className="brand-rule">
                  <span className="solid" />
                  <span className="dash" />
                </div>
                <div className="brand-sub">
                  Web Rádio · Jornalismo Popular Independente · Desde 2018
                </div>
              </div>
            </div>

            <form
              className="search-box"
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                setCategory('ALL');
                setQuery(draftQuery);
              }}
            >
              <input
                type="search"
                placeholder="Buscar nas notícias…"
                value={draftQuery}
                onChange={(e) => setDraftQuery(e.target.value)}
                aria-label="Buscar notícias"
              />
              <button type="submit">Buscar</button>
            </form>
          </div>

          <nav className="nav-bar" aria-label="Editorias">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                className={category === c.key && !query ? 'active' : ''}
                onClick={() => {
                  setCategory(c.key);
                  setQuery('');
                  setDraftQuery('');
                }}
              >
                {c.label}
              </button>
            ))}
            <a href="#programacao">Programação</a>
            <a href="#manifesto">Sobre</a>
          </nav>
        </div>
      </header>

      <main>
        {isDefaultView && (
          <section className="front-section">
            <div className="wrap">
              <div className="editorial-grid">
                <article
                  className="lead-article"
                  onClick={() => setActivePost(lead)}
                >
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
                </article>

                <div className="v-divider" aria-hidden="true" />

                <aside>
                  <div className="rail-head">Últimas Notícias</div>
                  {rail.map((p) => (
                    <article
                      key={p.id}
                      className="rail-item"
                      onClick={() => setActivePost(p)}
                    >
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
                    </article>
                  ))}
                </aside>
              </div>
            </div>
          </section>
        )}

        <section className="front-section">
          <div className="wrap">
            <div className="sec-head">
              <h2>
                {query
                  ? `Busca: “${query}”`
                  : category === 'ALL'
                    ? 'Mais Recentes do Acervo'
                    : category}
              </h2>
              <span>{gridPosts.length} matéria(s) · Clique para ler</span>
            </div>
            <div className="news-grid">
              {gridPosts.length === 0 ? (
                <div className="empty-msg">
                  Nenhuma notícia encontrada para este filtro.
                </div>
              ) : (
                gridPosts.map((p) => (
                  <article
                    key={p.id}
                    className="news-card"
                    onClick={() => setActivePost(p)}
                  >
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
                  </article>
                ))
              )}
            </div>
          </div>
        </section>

        <section id="programacao" className="front-section">
          <div className="wrap">
            <div className="sec-head">
              <h2>Programação &amp; Séries</h2>
              <span>Transmissão 24h · AutoDJ + Ao Vivo</span>
            </div>
            <div className="shows-grid">
              {SHOWS.map((s) => (
                <div className="show-card" key={s.name}>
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
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="manifesto" className="manifesto">
          <div className="wrap">
            <div className="manifesto-grid">
              <blockquote>
                “A Web Rádio Censura Livre nasceu para levar à população uma
                fonte alternativa de notícias — dando voz a quem os grandes
                meios insistem em silenciar.”
              </blockquote>
              <div className="support-card">
                <h3>Fale com a redação ou anuncie</h3>
                <p>
                  Envie pautas, denúncias, recados ou pedidos musicais
                  diretamente pelo nosso WhatsApp.
                </p>
                <a
                  className="btn-pine"
                  href="https://wa.me/5521998336490"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: (21) 99833-6490
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot-inner">
          <div>
            <strong>Web Rádio Censura Livre</strong> · clwebradio.com ·
            Jornalismo popular independente desde 2018.
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
            POC v1 · Next.js + Streaming 24h
          </div>
        </div>
      </footer>

      {activePost && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePost(null);
          }}
        >
          <article className="modal-article">
            <button
              className="modal-close"
              type="button"
              onClick={() => setActivePost(null)}
            >
              Fechar ×
            </button>
            <div className={kickerClass(activePost.cat_color)}>
              {activePost.cat}
            </div>
            <h2>{activePost.title}</h2>
            <div className="byline">
              {fmtDate(activePost.date)} · REDAÇÃO CENSURA LIVRE
            </div>
            <img
              src={`${BASE}${activePost.image}`}
              alt={activePost.title}
              style={{ objectPosition: activePost.img_pos || 'center center' }}
            />
            <div className="modal-body">
              {(activePost.paragraphs.length
                ? activePost.paragraphs
                : [activePost.excerpt]
              ).map((t, idx) => (
                <p key={idx}>{t}</p>
              ))}
            </div>
            <div className="modal-foot">
              <span>Acervo Web Rádio Censura Livre</span>
              <a
                href={activePost.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir publicação original ↗
              </a>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
