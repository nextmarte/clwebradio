import Link from 'next/link';
import { SHOWS } from '@/lib/posts';

const SCHEDULE = [
  { time: '00:00 – 08:00', show: 'Acervo Musical Livre', type: 'AutoDJ 24h' },
  { time: '08:00 – 10:00', show: 'Boletim Censura Livre', type: 'Seg–Sex · Ao Vivo' },
  { time: '10:00 – 14:00', show: 'Faixa Popular & Notícias de Hora em Hora', type: 'AutoDJ' },
  { time: '14:00 – 16:00', show: 'Vozes de São Gonçalo', type: 'Sábados · Especial' },
  { time: '16:00 – 19:00', show: 'Música Brasileira & Independente', type: 'AutoDJ' },
  { time: '19:00 – 20:00', show: 'Economia é Fácil', type: 'Ter & Qui · Análise' },
  { time: '20:00 – 00:00', show: 'Noite Censura Livre', type: 'AutoDJ / Especiais' },
];

export default function ProgramacaoPage() {
  return (
    <section className="front-section">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Navegação">
          <Link href="/">Capa</Link>
          <span>/</span>
          <span>Programação</span>
        </nav>

        <div className="page-hero">
          <div className="kicker">No Ar 24 Horas</div>
          <h1>Programação &amp; Séries</h1>
          <p>
            Transmissão contínua em MP3 128 kbps com programas jornalísticos ao
            vivo, análises econômicas e curadoria musical independente. Clique
            em <strong>Ouvir Ao Vivo</strong> na barra superior para escutar
            enquanto navega pelo site.
          </p>
        </div>

        <div className="shows-grid" style={{ marginBottom: '44px' }}>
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

        <div className="sec-head">
          <h2>Grade Diária Sugerida</h2>
          <span>Horário de Brasília (BRT)</span>
        </div>

        <div className="schedule-table">
          {SCHEDULE.map((row) => (
            <div className="schedule-row" key={row.time}>
              <div className="sched-time">{row.time}</div>
              <div className="sched-show">{row.show}</div>
              <div className="sched-type">{row.type}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
