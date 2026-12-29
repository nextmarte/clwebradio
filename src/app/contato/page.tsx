import Link from 'next/link';

export default function ContatoPage() {
  return (
    <section className="front-section">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Navegação">
          <Link href="/">Capa</Link>
          <span>/</span>
          <span>Contato</span>
        </nav>

        <div className="page-hero">
          <div className="kicker pine">Redação &amp; Apoio</div>
          <h1>Fale com a Censura Livre</h1>
          <p>
            Envie pautas, denúncias do seu bairro, pedidos musicais, recados
            para o programa ao vivo ou consulte espaços de apoio e anúncio.
          </p>
        </div>

        <div className="contact-grid">
          <div className="support-card">
            <h3>WhatsApp da Redação</h3>
            <p>Canal mais rápido para mandar notícias, áudios, fotos ou pedir sua música na programação ao vivo.</p>
            <a
              className="btn-pine"
              href="https://wa.me/5521998336490"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp: (21) 99833-6490
            </a>
          </div>

          <div className="support-card" style={{ borderTopColor: 'var(--red)' }}>
            <h3>Anuncie &amp; Apoie a Rádio</h3>
            <p>Fortaleça a comunicação popular independente divulgando seu comércio, sindicato, evento ou iniciativa cultural.</p>
            <a
              className="btn-ink"
              href="https://wa.me/5521998336490?text=Ol%C3%A1!%20Quero%20saber%20como%20anunciar%20ou%20apoiar%20a%20Web%20R%C3%A1dio%20Censura%20Livre."
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar sobre apoio / anúncio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
