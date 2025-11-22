import { Project, ServicePackage, Testimonial } from './types';
import { Camera, Video, Music, Heart, Users, Calendar } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Início', path: '/' },
  { name: 'Portfólio', path: '/portfolio' },
  { name: 'Serviços', path: '/servicos' },
  { name: 'Sobre', path: '/sobre' },
  { name: 'Contato', path: '/contato' },
];

export const PORTFOLIO_ITEMS: Project[] = [
  {
    id: 1,
    title: "Casamento Ana & João",
    categoryKey: "wedding",
    categoryLabel: "Casamento",
    imageUrl: "https://picsum.photos/id/1059/800/600",
    description: "Uma cerimônia emocionante ao pôr do sol."
  },
  {
    id: 2,
    title: "Roda de Capoeira Angola",
    categoryKey: "capoeira",
    categoryLabel: "Capoeira",
    imageUrl: "https://picsum.photos/id/1015/800/600", // Nature/motion vibe
    description: "A energia ancestral capturada em movimento."
  },
  {
    id: 3,
    title: "Aniversário de 15 Anos",
    categoryKey: "social",
    categoryLabel: "Eventos Sociais",
    imageUrl: "https://picsum.photos/id/349/800/600",
    description: "Festa vibrante com muita luz e cor."
  },
  {
    id: 4,
    title: "Eventos de Capoeira",
    categoryKey: "capoeira",
    categoryLabel: "Capoeira",
    imageUrl: "https://picsum.photos/id/433/800/600", // High contrast motion
    description: "Graduação e celebração da cultura."
  },
  {
    id: 5,
    title: "Bodas de Ouro - Silva",
    categoryKey: "social",
    categoryLabel: "Eventos Sociais",
    imageUrl: "https://picsum.photos/id/250/800/600",
    description: "50 anos de uma linda história."
  },
  {
    id: 6,
    title: "Ensaio Pré-Wedding",
    categoryKey: "portrait",
    categoryLabel: "Ensaios",
    imageUrl: "https://picsum.photos/id/338/800/600",
    description: "Amor capturado em cada detalhe."
  },
  {
    id: 7,
    title: "Evento Corporativo Tech",
    categoryKey: "social",
    categoryLabel: "Eventos Sociais",
    imageUrl: "https://picsum.photos/id/4/800/600",
    description: "Cobertura profissional para empresas."
  },
  {
    id: 8,
    title: "Cerimônia na Praia",
    categoryKey: "wedding",
    categoryLabel: "Casamento",
    imageUrl: "https://picsum.photos/id/364/800/600",
    description: "Leveza e sofisticação à beira mar."
  }
];

export const SERVICES: ServicePackage[] = [
  {
    id: 'weddings',
    title: 'Casamentos',
    description: 'Cobertura completa do dia mais importante da sua vida, do making of à festa.',
    features: ['2 Fotógrafos', 'Filme em 4K', 'Drone incluso', 'Álbum Premium'],
    icon: Heart
  },
  {
    id: 'social',
    title: 'Eventos Sociais',
    description: 'Aniversários, bodas e confraternizações registrados com espontaneidade.',
    features: ['Cobertura ilimitada', 'Entrega rápida', 'Galeria Online', 'Teaser para Reels'],
    icon: Users
  },
  {
    id: 'capoeira',
    title: 'Eventos de Capoeira',
    description: 'Olhar especializado para capturar a ginga, a música e a tradição.',
    features: ['Fotografia de Ação', 'Áudio de alta fidelidade', 'Documentário do evento', 'Foco na cultura'],
    icon: Music
  },
  {
    id: 'corporate',
    title: 'Corporativo',
    description: 'Imagem profissional para fortalecer a marca da sua empresa.',
    features: ['Fotos para LinkedIn', 'Cobertura de palestras', 'Vídeo institucional', 'Material publicitário'],
    icon: Calendar
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Mariana Souza",
    role: "Noiva",
    content: "As fotos ficaram incríveis! Ele conseguiu capturar cada emoção sem ser invasivo. O vídeo do casamento nos faz chorar toda vez que assistimos.",
    avatarUrl: "https://picsum.photos/id/64/100/100"
  },
  {
    id: 2,
    name: "Mestre Carlos",
    role: "Grupo Cordão de Ouro",
    content: "Poucos fotógrafos entendem o tempo da capoeira. O trabalho ficou sensacional, respeitando nossa tradição e mostrando a força do movimento.",
    avatarUrl: "https://picsum.photos/id/91/100/100"
  },
  {
    id: 3,
    name: "Fernanda & Paulo",
    role: "Bodas de Prata",
    content: "Profissionalismo nota 10. A entrega foi rápida e a qualidade do álbum impresso superou nossas expectativas.",
    avatarUrl: "https://picsum.photos/id/65/100/100"
  }
];

export const CONTACT_INFO = {
  whatsapp: "4915755463985",
  email: "ssclaudio317@gmail.com",
  instagram: "@bk__imagensaerea"
};