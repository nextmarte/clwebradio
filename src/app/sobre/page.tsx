import Link from 'next/link';

export default function SobrePage() {
  return (
    <section className="front-section">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Navegação">
          <Link href="/">Capa</Link>
          <span>/</span>
          <span>Sobre</span>
        </nav>

        <div className="article-shell">
          <div className="page-hero">
            <div className="kicker">Nossa História</div>
            <h1>Sobre a Web Rádio Censura Livre</h1>
            <p>
              Comunicação alternativa, independente e comprometida com a
              classe trabalhadora — no ar desde 2018.
            </p>
          </div>

          <div className="article-body">
            <p>
              A <strong>Web Rádio Censura Livre</strong> nasceu da iniciativa de
              levar para a população uma fonte alternativa de notícias,
              diferente dos meios de comunicação tradicionais que não dão voz à
              classe trabalhadora.
            </p>
            <p>
              Direto de <strong>São Gonçalo, no Rio de Janeiro</strong>,
              publicamos reportagens locais e nacionais, coberturas sobre saúde
              pública, educação, moradia, cultura popular, memória histórica e
              direitos humanos — mantendo no ar uma programação de rádio 24
              horas por dia.
            </p>
            <p>
              Nosso compromisso é com a informação acessível, o debate franco e
              o fortalecimento da imprensa popular independente.
            </p>
          </div>

          <div className="article-back-row">
            <Link href="/" className="btn-ghost">
              ← Voltar para a Capa
            </Link>
            <Link href="/contato" className="btn-pine">
              Falar com a Redação →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
