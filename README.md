# Web Rádio Censura Livre — Novo Portal (POC)

Protótipo funcional do novo portal da **Web Rádio Censura Livre** (`clwebradio.com`), construído em **Next.js (App Router + export estático)**, pronto para publicar tanto no **GitHub Pages** quanto na **Vercel** ou **Cloudflare Pages**.

## Recursos incluídos nesta POC
- Player de áudio ao vivo conectado ao streaming atual (`https://cast.hoost.com.br:20064/stream`) e metadados `nowplaying`
- 9 notícias reais mais recentes do acervo oficial com fotos otimizadas em alta resolução
- Leitor completo de matérias em modal editorial, busca e filtros por editoria
- Grade de Programação & Séries (24h AutoDJ + Ao Vivo)
- Seletor rápido de identidade visual no topo (**A · Tarja Rompida** vs **B · Megafone Livre**)

## Rodar localmente
```bash
npm install
npm run dev
```

## Build estático
- Para **Vercel / Cloudflare Pages** (na raiz do domínio):
  ```bash
  npm run build
  ```
- Para **GitHub Pages** (subpasta `/clwebradio`):
  Já configurado automaticamente em `.github/workflows/deploy-pages.yml` usando `NEXT_PUBLIC_BASE_PATH=/clwebradio`.
