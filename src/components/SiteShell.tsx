'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { CATEGORIES } from '@/lib/posts';
import { useRadio } from './RadioProvider';

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [search, setSearch] = useState('');
  const { playing, playLabel, volume, track, logoVariant, logoSrc, togglePlay, setVolume, setLogoVariant } = useRadio();

  const isHome = pathname === '/' || pathname === '';

  return (
    <>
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

      <header className="masthead">
        <div className="wrap">
          <div className="masthead-top">
            <span>Terça-feira, 29 de dezembro de 2026</span>
            <span className="loc">São Gonçalo · Rio de Janeiro · Brasil</span>
          </div>

          <div className="masthead-main">
            <Link href="/" className="brand-lockup">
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
            </Link>

            <form
              className="search-box"
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                const q = search.trim();
                router.push(q ? `/busca?q=${encodeURIComponent(q)}` : '/');
              }}
            >
              <input
                type="search"
                placeholder="Buscar nas notícias…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Buscar notícias"
              />
              <button type="submit">Buscar</button>
            </form>
          </div>

          <nav className="nav-bar" aria-label="Editorias e páginas">
            <Link href="/" className={isHome ? 'active' : ''}>
              Capa
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/editoria/${c.slug}`}
                className={pathname.startsWith(`/editoria/${c.slug}`) ? 'active' : ''}
              >
                {c.label}
              </Link>
            ))}
            <Link
              href="/programacao"
              className={pathname.startsWith('/programacao') ? 'active' : ''}
            >
              Programação
            </Link>
            <Link
              href="/sobre"
              className={pathname.startsWith('/sobre') ? 'active' : ''}
            >
              Sobre
            </Link>
            <Link
              href="/contato"
              className={pathname.startsWith('/contato') ? 'active' : ''}
            >
              Contato
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap foot-inner">
        <div>
          <strong>Web Rádio Censura Livre</strong> · clwebradio.com ·
          Jornalismo popular independente desde 2018.
        </div>
        <div className="foot-links">
          <Link href="/programacao">Programação</Link>
          <Link href="/sobre">Sobre</Link>
          <Link href="/contato">Contato</Link>
        </div>
      </div>
    </footer>
  );
}
