import postsData from '@/data/posts.json';

export interface Post {
  id: number;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  cat: string;
  cat_slug: string;
  cat_color: string;
  image: string;
  img_pos?: string;
  link: string;
  paragraphs: string[];
}

export const POSTS = postsData as Post[];
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const CATEGORIES = [
  { slug: 'politica', label: 'Política', cat: 'Política Nacional', desc: 'Cobertura crítica de Brasília, Congresso, economia e poder público.' },
  { slug: 'saude', label: 'Saúde Pública', cat: 'Saúde Pública', desc: 'SUS, hospitais públicos, trabalhadores terceirizados e denúncias.' },
  { slug: 'rio-e-sao-goncalo', label: 'Rio & São Gonçalo', cat: 'Rio & São Gonçalo', desc: 'A cidade real, serviços urbanos, água, transporte e comunidade.' },
  { slug: 'direitos-e-memoria', label: 'Direitos & Memória', cat: 'Direitos & Memória', desc: 'Povos originários, consciência negra, desigualdades e luta popular.' },
  { slug: 'cultura', label: 'Cultura', cat: 'Cultura & Memória', desc: 'Literatura popular, memória histórica, cinema e música brasileira.' },
];

export const SHOWS = [
  {
    cls: 'c1',
    time: 'Seg–Sex · 08h às 10h',
    art: ['Boletim', 'Censura Livre'],
    name: 'Boletim Censura Livre',
    desc: 'Noticiário diário independente com foco em serviços públicos, sindicatos e o Brasil real.',
  },
  {
    cls: 'c2',
    time: 'Ter & Qui · 19h',
    art: ['Economia', 'é Fácil'],
    name: 'Economia é Fácil',
    desc: 'Análise acessível sobre orçamento, trabalho, inflação e reformas no Congresso.',
  },
  {
    cls: 'c3',
    time: 'Sábados · 14h',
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

export function fmtDate(iso: string) {
  const [y, m, d] = iso.split('-');
  const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
  return `${d} ${months[parseInt(m, 10) - 1]} ${y}`;
}

export function kickerClass(color: string) {
  if (color === 'pine') return 'kicker pine';
  if (color === 'ochre') return 'kicker ochre';
  return 'kicker';
}
