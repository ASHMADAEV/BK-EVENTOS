import { Camera, Video, Music, Heart, Users, Calendar } from 'lucide-react';
import { Project, ServicePackage, Testimonial, NavLink, CategoryKey, Language } from './types';

// Dicionário de Traduções
export const TRANSLATIONS = {
  pt: {
    nav: {
      home: 'Início',
      portfolio: 'Portfólio',
      services: 'Serviços',
      about: 'Sobre',
      contact: 'Contato',
    },
    hero: {
      title: 'Eternizando',
      titleHighlight: 'Momentos',
      titleEnd: 'Únicos',
      subtitle: 'Fotografia e filmagem especializada para casamentos, eventos sociais e culturais.',
      ctaMain: 'Solicitar Orçamento',
      ctaSec: 'Ver Portfólio',
    },
    home: {
      servicesTitle: 'Nossos Serviços',
      servicesSubtitle: 'O que fazemos',
      readMore: 'Saiba mais',
      galleryTitle: 'Destaques Recentes',
      gallerySubtitle: 'Galeria',
      viewFullGallery: 'Ver galeria completa',
      stats: {
        events: 'Eventos Cobertos',
        weddings: 'Casamentos',
        clients: 'Clientes Satisfeitos',
        quality: 'Qualidade Ultra HD',
      }
    },
    portfolio: {
      title: 'Nosso Portfólio',
      subtitle: 'Momentos capturados',
      ctaTitle: 'Gostou do que viu?',
      ctaDesc: 'Cada evento tem uma história única. Vamos conversar sobre como podemos contar a sua através das nossas lentes.',
      ctaButton: 'Falar no WhatsApp',
      viewDetails: 'Ver Detalhes',
      categories: {
        all: 'Todos',
        wedding: 'Casamento',
        capoeira: 'Capoeira',
        social: 'Eventos Sociais',
        portrait: 'Ensaios'
      }
    },
    services: {
      title: 'Nossos Serviços',
      subtitle: 'Qualidade e Profissionalismo',
      ctaButton: 'Solicitar Orçamento Personalizado',
      processTitle: 'Como Trabalhamos',
      processSubtitle: 'Fluxo de trabalho',
      steps: {
        1: { title: 'Reunião', desc: 'Entendemos suas expectativas e estilo.' },
        2: { title: 'Planejamento', desc: 'Roteiro, cronograma e detalhes técnicos.' },
        3: { title: 'O Evento', desc: 'Captura discreta e atenta aos detalhes.' },
        4: { title: 'Entrega', desc: 'Edição premium e entrega digital em alta resolução.' },
      }
    },
    about: {
      tag: 'Sobre Nós',
      title: 'Mais que imagens, contamos histórias.',
      p1: 'A BK FILMAGENS E EVENTOS nasceu da paixão por eternizar frações de segundo que carregam uma vida inteira de sentimentos. Fundada por fotógrafos apaixonados por arte e tecnologia, nossa missão é entregar um registro autêntico e sofisticado.',
      p2: 'Especialistas em ambientes dinâmicos como rodas de capoeira e festas badaladas, bem como na sutileza e emoção de casamentos intimistas. Nossa abordagem é documental: interferimos o mínimo possível para capturar a verdade do momento.',
      team: 'Carlos & Equipe',
      values: {
        vision: { title: 'Visão Artística', desc: 'Buscamos o ângulo inusitado, a luz perfeita e a composição que transforma uma foto em uma obra de arte.' },
        sensitivity: { title: 'Sensibilidade', desc: 'Entendemos que lidamos com sonhos. Tratamos cada cliente e cada evento com o máximo de respeito e empatia.' },
        excellence: { title: 'Excelência', desc: 'Compromisso com a qualidade técnica, desde os equipamentos de última geração até a pós-produção minuciosa.' },
      }
    },
    contact: {
      title: 'Fale Conosco',
      subtitle: 'Solicite seu orçamento',
      introTitle: 'Vamos conversar sobre seu evento?',
      introDesc: 'Preencha o formulário ao lado ou entre em contato diretamente pelos nossos canais. Teremos o maior prazer em entender sua necessidade e apresentar uma proposta personalizada.',
      address: 'Beauvais, França - Atendimento em toda Europa',
      labels: {
        whatsapp: 'WhatsApp / Telefone',
        email: 'E-mail',
        location: 'Localização',
        name: 'Nome Completo',
        phone: 'Telefone/WhatsApp',
        eventType: 'Tipo de Evento',
        date: 'Data do Evento (Estimada)',
        message: 'Mensagem / Detalhes',
        submit: 'Enviar Solicitação',
        select: 'Selecione...'
      },
      eventTypes: {
        wedding: 'Casamento',
        capoeira: 'Evento de Capoeira',
        social: 'Evento Social / Festa',
        corporate: 'Corporativo',
        other: 'Outro'
      },
      placeholders: {
        name: 'Seu nome',
        phone: '(00) 00000-0000',
        email: 'seu@email.com',
        message: 'Conte um pouco mais sobre o evento...'
      },
      alert: 'Obrigado! Recebemos sua solicitação.'
    },
    footer: {
      desc: 'Capturando a essência dos seus momentos mais preciosos com elegância, técnica e sensibilidade artística.',
      linksTitle: 'Links Rápidos',
      contactTitle: 'Contato',
      rights: 'Todos os direitos reservados.'
    }
  },
  en: {
    nav: {
      home: 'Home',
      portfolio: 'Portfolio',
      services: 'Services',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      title: 'Immortalizing',
      titleHighlight: 'Unique',
      titleEnd: 'Moments',
      subtitle: 'Specialized photography and filming for weddings, social and cultural events.',
      ctaMain: 'Get a Quote',
      ctaSec: 'View Portfolio',
    },
    home: {
      servicesTitle: 'Our Services',
      servicesSubtitle: 'What we do',
      readMore: 'Learn more',
      galleryTitle: 'Recent Highlights',
      gallerySubtitle: 'Gallery',
      viewFullGallery: 'View full gallery',
      stats: {
        events: 'Events Covered',
        weddings: 'Weddings',
        clients: 'Happy Clients',
        quality: 'Ultra HD Quality',
      }
    },
    portfolio: {
      title: 'Our Portfolio',
      subtitle: 'Captured moments',
      ctaTitle: 'Like what you see?',
      ctaDesc: 'Every event has a unique story. Let\'s talk about how we can tell yours through our lenses.',
      ctaButton: 'Chat on WhatsApp',
      viewDetails: 'View Details',
      categories: {
        all: 'All',
        wedding: 'Wedding',
        capoeira: 'Capoeira',
        social: 'Social Events',
        portrait: 'Portraits'
      }
    },
    services: {
      title: 'Our Services',
      subtitle: 'Quality and Professionalism',
      ctaButton: 'Request Custom Quote',
      processTitle: 'How We Work',
      processSubtitle: 'Workflow',
      steps: {
        1: { title: 'Meeting', desc: 'We understand your expectations and style.' },
        2: { title: 'Planning', desc: 'Script, schedule, and technical details.' },
        3: { title: 'The Event', desc: 'Discreet capture attentive to details.' },
        4: { title: 'Delivery', desc: 'Premium editing and digital delivery in high resolution.' },
      }
    },
    about: {
      tag: 'About Us',
      title: 'More than images, we tell stories.',
      p1: 'BK FILMAGENS E EVENTOS was born from the passion to immortalize fractions of a second that carry a lifetime of feelings. Founded by photographers passionate about art and technology, our mission is to deliver an authentic and sophisticated record.',
      p2: 'Specialists in dynamic environments like Capoeira circles and lively parties, as well as the subtlety and emotion of intimate weddings. Our approach is documentary: we interfere as little as possible to capture the truth of the moment.',
      team: 'Carlos & Team',
      values: {
        vision: { title: 'Artistic Vision', desc: 'We seek the unusual angle, the perfect light, and the composition that transforms a photo into a work of art.' },
        sensitivity: { title: 'Sensitivity', desc: 'We understand we are dealing with dreams. We treat every client and event with the utmost respect and empathy.' },
        excellence: { title: 'Excellence', desc: 'Commitment to technical quality, from state-of-the-art equipment to meticulous post-production.' },
      }
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Request your quote',
      introTitle: 'Let\'s talk about your event?',
      introDesc: 'Fill out the form or contact us directly through our channels. We would be delighted to understand your needs and present a personalized proposal.',
      address: 'Beauvais, France - Service throughout Europe',
      labels: {
        whatsapp: 'WhatsApp / Phone',
        email: 'E-mail',
        location: 'Location',
        name: 'Full Name',
        phone: 'Phone/WhatsApp',
        eventType: 'Event Type',
        date: 'Event Date (Estimated)',
        message: 'Message / Details',
        submit: 'Send Request',
        select: 'Select...'
      },
      eventTypes: {
        wedding: 'Wedding',
        capoeira: 'Capoeira Event',
        social: 'Social Event / Party',
        corporate: 'Corporate',
        other: 'Other'
      },
      placeholders: {
        name: 'Your name',
        phone: '+1 (555) 000-0000',
        email: 'you@email.com',
        message: 'Tell us a bit more about the event...'
      },
      alert: 'Thank you! We received your request.'
    },
    footer: {
      desc: 'Capturing the essence of your most precious moments with elegance, technique, and artistic sensitivity.',
      linksTitle: 'Quick Links',
      contactTitle: 'Contact',
      rights: 'All rights reserved.'
    }
  },
  fr: {
    nav: {
      home: 'Accueil',
      portfolio: 'Portfolio',
      services: 'Services',
      about: 'À propos',
      contact: 'Contact',
    },
    hero: {
      title: 'Éterniser des',
      titleHighlight: 'Moments',
      titleEnd: 'Uniques',
      subtitle: 'Photographie et vidéo spécialisées pour mariages, événements sociaux et culturels.',
      ctaMain: 'Demander un devis',
      ctaSec: 'Voir le Portfolio',
    },
    home: {
      servicesTitle: 'Nos Services',
      servicesSubtitle: 'Ce que nous faisons',
      readMore: 'En savoir plus',
      galleryTitle: 'Faits Saillants Récents',
      gallerySubtitle: 'Galerie',
      viewFullGallery: 'Voir toute la galerie',
      stats: {
        events: 'Événements Couverts',
        weddings: 'Mariages',
        clients: 'Clients Heureux',
        quality: 'Qualité Ultra HD',
      }
    },
    portfolio: {
      title: 'Notre Portfolio',
      subtitle: 'Moments capturés',
      ctaTitle: 'Vous aimez ce que vous voyez ?',
      ctaDesc: 'Chaque événement a une histoire unique. Discutons de la façon dont nous pouvons raconter la vôtre.',
      ctaButton: 'Discuter sur WhatsApp',
      viewDetails: 'Voir les Détails',
      categories: {
        all: 'Tous',
        wedding: 'Mariage',
        capoeira: 'Capoeira',
        social: 'Événements Sociaux',
        portrait: 'Portraits'
      }
    },
    services: {
      title: 'Nos Services',
      subtitle: 'Qualité et Professionnalisme',
      ctaButton: 'Demander un Devis Personnalisé',
      processTitle: 'Notre Méthode',
      processSubtitle: 'Flux de travail',
      steps: {
        1: { title: 'Réunion', desc: 'Nous comprenons vos attentes et votre style.' },
        2: { title: 'Planification', desc: 'Scénario, calendrier et détails techniques.' },
        3: { title: 'L\'Événement', desc: 'Capture discrète et attentive aux détails.' },
        4: { title: 'Livraison', desc: 'Montage premium et livraison numérique en haute résolution.' },
      }
    },
    about: {
      tag: 'À Propos de Nous',
      title: 'Plus que des images, des histoires.',
      p1: 'BK FILMAGENS E EVENTOS est né de la passion d\'éterniser des fractions de seconde qui portent toute une vie de sentiments.',
      p2: 'Spécialistes des environnements dynamiques comme la Capoeira et les fêtes, ainsi que l\'émotion des mariages intimes.',
      team: 'Carlos & Équipe',
      values: {
        vision: { title: 'Vision Artistique', desc: 'Nous recherchons l\'angle inhabituel et la lumière parfaite.' },
        sensitivity: { title: 'Sensibilité', desc: 'Nous traitons chaque client avec le plus grand respect.' },
        excellence: { title: 'Excellence', desc: 'Engagement envers la qualité technique.' },
      }
    },
    contact: {
      title: 'Contactez-nous',
      subtitle: 'Demandez votre devis',
      introTitle: 'Parlons de votre événement ?',
      introDesc: 'Remplissez le formulaire ou contactez-nous directement.',
      address: 'Beauvais, France - Service dans toute l\'Europe',
      labels: {
        whatsapp: 'WhatsApp / Téléphone',
        email: 'E-mail',
        location: 'Emplacement',
        name: 'Nom Complet',
        phone: 'Téléphone',
        eventType: 'Type d\'événement',
        date: 'Date de l\'événement',
        message: 'Message / Détails',
        submit: 'Envoyer la demande',
        select: 'Sélectionner...'
      },
      eventTypes: {
        wedding: 'Mariage',
        capoeira: 'Événement Capoeira',
        social: 'Événement Social',
        corporate: 'Entreprise',
        other: 'Autre'
      },
      placeholders: {
        name: 'Votre nom',
        phone: '06 00 00 00 00',
        email: 'votre@email.com',
        message: 'Dites-nous en plus...'
      },
      alert: 'Merci ! Nous avons reçu votre demande.'
    },
    footer: {
      desc: 'Capturer l\'essence de vos moments les plus précieux.',
      linksTitle: 'Liens Rapides',
      contactTitle: 'Contact',
      rights: 'Tous droits réservés.'
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      portfolio: 'Portafolio',
      services: 'Servicios',
      about: 'Sobre Nosotros',
      contact: 'Contacto',
    },
    hero: {
      title: 'Eternizando',
      titleHighlight: 'Momentos',
      titleEnd: 'Únicos',
      subtitle: 'Fotografía y video especializado para bodas, eventos sociales y culturales.',
      ctaMain: 'Solicitar Presupuesto',
      ctaSec: 'Ver Portafolio',
    },
    home: {
      servicesTitle: 'Nuestros Servicios',
      servicesSubtitle: 'Qué hacemos',
      readMore: 'Saber más',
      galleryTitle: 'Destacados Recientes',
      gallerySubtitle: 'Galería',
      viewFullGallery: 'Ver galería completa',
      stats: {
        events: 'Eventos Cubiertos',
        weddings: 'Bodas',
        clients: 'Clientes Felices',
        quality: 'Calidad Ultra HD',
      }
    },
    portfolio: {
      title: 'Nuestro Portafolio',
      subtitle: 'Momentos capturados',
      ctaTitle: '¿Te gustó lo que viste?',
      ctaDesc: 'Cada evento tiene una historia única. Hablemos de cómo podemos contar la tuya.',
      ctaButton: 'Hablar por WhatsApp',
      viewDetails: 'Ver Detalles',
      categories: {
        all: 'Todos',
        wedding: 'Boda',
        capoeira: 'Capoeira',
        social: 'Eventos Sociales',
        portrait: 'Sesiones'
      }
    },
    services: {
      title: 'Nuestros Servicios',
      subtitle: 'Calidad y Profesionalismo',
      ctaButton: 'Solicitar Presupuesto Personalizado',
      processTitle: 'Cómo Trabajamos',
      processSubtitle: 'Flujo de trabajo',
      steps: {
        1: { title: 'Reunión', desc: 'Entendemos sus expectativas y estilo.' },
        2: { title: 'Planificación', desc: 'Guion, cronograma y detalles técnicos.' },
        3: { title: 'El Evento', desc: 'Captura discreta y atenta a los detalles.' },
        4: { title: 'Entrega', desc: 'Edición premium y entrega digital en alta resolución.' },
      }
    },
    about: {
      tag: 'Sobre Nosotros',
      title: 'Más que imágenes, contamos historias.',
      p1: 'BK FILMAGENS E EVENTOS nació de la pasión por eternizar fracciones de segundo que llevan una vida entera de sentimientos.',
      p2: 'Especialistas en ambientes dinámicos como la Capoeira y fiestas, así como en la emoción de bodas íntimas.',
      team: 'Carlos y Equipo',
      values: {
        vision: { title: 'Visión Artística', desc: 'Buscamos el ángulo inusual y la luz perfecta.' },
        sensitivity: { title: 'Sensibilidad', desc: 'Tratamos cada cliente con el máximo respeto.' },
        excellence: { title: 'Excelencia', desc: 'Compromiso con la calidad técnica.' },
      }
    },
    contact: {
      title: 'Contáctenos',
      subtitle: 'Solicite su presupuesto',
      introTitle: '¿Hablamos de su evento?',
      introDesc: 'Complete el formulario o contáctenos directamente.',
      address: 'Beauvais, Francia - Servicio en toda Europa',
      labels: {
        whatsapp: 'WhatsApp / Teléfono',
        email: 'E-mail',
        location: 'Ubicación',
        name: 'Nombre Completo',
        phone: 'Teléfono',
        eventType: 'Tipo de Evento',
        date: 'Fecha del Evento',
        message: 'Mensaje / Detalles',
        submit: 'Enviar Solicitud',
        select: 'Seleccione...'
      },
      eventTypes: {
        wedding: 'Boda',
        capoeira: 'Evento de Capoeira',
        social: 'Evento Social',
        corporate: 'Corporativo',
        other: 'Otro'
      },
      placeholders: {
        name: 'Su nombre',
        phone: '+34 000 000 000',
        email: 'su@email.com',
        message: 'Cuéntenos más...'
      },
      alert: '¡Gracias! Hemos recibido su solicitud.'
    },
    footer: {
      desc: 'Capturando la esencia de sus momentos más preciados.',
      linksTitle: 'Enlaces Rápidos',
      contactTitle: 'Contacto',
      rights: 'Todos los derechos reservados.'
    }
  },
  de: {
    nav: {
      home: 'Startseite',
      portfolio: 'Portfolio',
      services: 'Dienstleistungen',
      about: 'Über Uns',
      contact: 'Kontakt',
    },
    hero: {
      title: 'Einzigartige',
      titleHighlight: 'Momente',
      titleEnd: 'Verewigen',
      subtitle: 'Spezialisierte Fotografie und Filmaufnahmen für Hochzeiten, soziale und kulturelle Veranstaltungen.',
      ctaMain: 'Angebot anfordern',
      ctaSec: 'Portfolio ansehen',
    },
    home: {
      servicesTitle: 'Unsere Leistungen',
      servicesSubtitle: 'Was wir tun',
      readMore: 'Mehr erfahren',
      galleryTitle: 'Aktuelle Highlights',
      gallerySubtitle: 'Galerie',
      viewFullGallery: 'Vollständige Galerie',
      stats: {
        events: 'Abgedeckte Events',
        weddings: 'Hochzeiten',
        clients: 'Zufriedene Kunden',
        quality: 'Ultra HD Qualität',
      }
    },
    portfolio: {
      title: 'Unser Portfolio',
      subtitle: 'Eingefangene Momente',
      ctaTitle: 'Gefällt Ihnen, was Sie sehen?',
      ctaDesc: 'Jedes Event hat eine einzigartige Geschichte. Lassen Sie uns darüber sprechen.',
      ctaButton: 'WhatsApp Chat',
      viewDetails: 'Details ansehen',
      categories: {
        all: 'Alle',
        wedding: 'Hochzeit',
        capoeira: 'Capoeira',
        social: 'Soziale Events',
        portrait: 'Porträts'
      }
    },
    services: {
      title: 'Unsere Leistungen',
      subtitle: 'Qualität und Professionalität',
      ctaButton: 'Individuelles Angebot anfordern',
      processTitle: 'Wie wir arbeiten',
      processSubtitle: 'Arbeitsablauf',
      steps: {
        1: { title: 'Treffen', desc: 'Wir verstehen Ihre Erwartungen und Ihren Stil.' },
        2: { title: 'Planung', desc: 'Skript, Zeitplan und technische Details.' },
        3: { title: 'Das Event', desc: 'Diskret und detailgenau.' },
        4: { title: 'Lieferung', desc: 'Premium-Bearbeitung und digitale Lieferung.' },
      }
    },
    about: {
      tag: 'Über Uns',
      title: 'Mehr als Bilder, wir erzählen Geschichten.',
      p1: 'BK FILMAGENS E EVENTOS wurde aus der Leidenschaft geboren, Bruchteile von Sekunden zu verewigen.',
      p2: 'Spezialisten für dynamische Umgebungen wie Capoeira und Partys sowie Hochzeiten.',
      team: 'Carlos & Team',
      values: {
        vision: { title: 'Künstlerische Vision', desc: 'Wir suchen den ungewöhnlichen Winkel.' },
        sensitivity: { title: 'Sensibilität', desc: 'Wir behandeln jeden Kunden mit Respekt.' },
        excellence: { title: 'Exzellenz', desc: 'Engagement für technische Qualität.' },
      }
    },
    contact: {
      title: 'Kontaktieren Sie uns',
      subtitle: 'Fordern Sie Ihr Angebot an',
      introTitle: 'Lassen Sie uns sprechen?',
      introDesc: 'Füllen Sie das Formular aus oder kontaktieren Sie uns direkt.',
      address: 'Beauvais, Frankreich - Service in ganz Europa',
      labels: {
        whatsapp: 'WhatsApp / Telefon',
        email: 'E-Mail',
        location: 'Standort',
        name: 'Vollständiger Name',
        phone: 'Telefon',
        eventType: 'Art der Veranstaltung',
        date: 'Datum',
        message: 'Nachricht / Details',
        submit: 'Anfrage senden',
        select: 'Auswählen...'
      },
      eventTypes: {
        wedding: 'Hochzeit',
        capoeira: 'Capoeira Event',
        social: 'Soziales Event',
        corporate: 'Firmenveranstaltung',
        other: 'Andere'
      },
      placeholders: {
        name: 'Ihr Name',
        phone: '+49 000 00000',
        email: 'ihre@email.com',
        message: 'Erzählen Sie uns mehr...'
      },
      alert: 'Danke! Wir haben Ihre Anfrage erhalten.'
    },
    footer: {
      desc: 'Wir fangen die Essenz Ihrer kostbarsten Momente ein.',
      linksTitle: 'Schnelllinks',
      contactTitle: 'Kontakt',
      rights: 'Alle Rechte vorbehalten.'
    }
  }
};

// Data Generators
export const getNavLinks = (lang: Language): NavLink[] => {
  const t = TRANSLATIONS[lang].nav;
  return [
    { name: t.home, path: '/' },
    { name: t.portfolio, path: '/portfolio' },
    { name: t.services, path: '/servicos' },
    { name: t.about, path: '/sobre' },
    { name: t.contact, path: '/contato' },
  ];
};

export const getServices = (lang: Language): ServicePackage[] => {
  const t = TRANSLATIONS[lang].services; // Simplified mapping for demonstration
  // In a real app, we might map specific keys per service ID
  // Here using hardcoded structure but mapped texts where possible or generic
  // For Full translation accuracy we would need deep keys in dictionary for every service item.
  // Simplifying for this context by mapping generic types to static definitions with dynamic descriptions if provided in dict,
  // OR (Better for this size) -> returning fully reconstructed array here based on lang.

  const isPt = lang === 'pt';

  return [
    {
      id: 'weddings',
      title: isPt ? 'Casamentos' : (lang === 'en' ? 'Weddings' : (lang === 'fr' ? 'Mariages' : (lang === 'es' ? 'Bodas' : 'Hochzeiten'))),
      description: isPt ? 'Cobertura completa do dia mais importante da sua vida.' : 'Full coverage of the most important day of your life.',
      features: isPt ? ['2 Fotógrafos', 'Filme em 4K', 'Drone incluso', 'Álbum Premium'] : ['2 Photographers', '4K Film', 'Drone included', 'Premium Album'],
      icon: Heart
    },
    {
      id: 'social',
      title: isPt ? 'Eventos Sociais' : (lang === 'en' ? 'Social Events' : 'Social'),
      description: isPt ? 'Aniversários e bodas registrados com espontaneidade.' : 'Birthdays and anniversaries recorded with spontaneity.',
      features: isPt ? ['Cobertura ilimitada', 'Entrega rápida'] : ['Unlimited coverage', 'Fast delivery'],
      icon: Users
    },
    {
      id: 'capoeira',
      title: 'Capoeira',
      description: isPt ? 'Olhar especializado para capturar a ginga e a tradição.' : 'Specialized eye to capture the ginga and tradition.',
      features: isPt ? ['Fotografia de Ação', 'Áudio Hi-Fi'] : ['Action Photography', 'Hi-Fi Audio'],
      icon: Music
    },
    {
      id: 'corporate',
      title: isPt ? 'Corporativo' : 'Corporate',
      description: isPt ? 'Imagem profissional para fortalecer sua marca.' : 'Professional image to strengthen your brand.',
      features: isPt ? ['Fotos LinkedIn', 'Vídeo Institucional'] : ['LinkedIn Photos', 'Institutional Video'],
      icon: Calendar
    }
  ];
};

export const getPortfolioItems = (lang: Language): Project[] => {
  const t = TRANSLATIONS[lang].portfolio.categories;

  return [
    {
      id: 1,
      title: "Ana & João",
      categoryKey: "wedding",
      categoryLabel: t.wedding,
      imageUrl: "https://picsum.photos/id/1059/800/600",
      description: lang === 'pt' ? "Uma cerimônia emocionante ao pôr do sol." : "An emotional sunset ceremony."
    },
    {
      id: 2,
      title: "Aniversário Infantil",
      categoryKey: "social",
      categoryLabel: t.social,
      imageUrl: "https://picsum.photos/id/1015/800/600",
      description: lang === 'pt' ? "A energia ancestral capturada em movimento." : "Ancestral energy captured in motion."
    },
    {
      id: 3,
      title: "15 Years / Debutante",
      categoryKey: "social",
      categoryLabel: t.social,
      imageUrl: "https://picsum.photos/id/349/800/600",
      description: lang === 'pt' ? "Festa vibrante com muita luz e cor." : "Vibrant party with lots of light and color."
    },
    {
      id: 4,
      title: "Eventos de Capoeira",
      categoryKey: "capoeira",
      categoryLabel: t.capoeira,
      imageUrl: "https://picsum.photos/id/433/800/600",
      description: lang === 'pt' ? "Graduação e celebração da cultura." : "Graduation and celebration of culture."
    },
    {
      id: 5,
      title: "Golden Jubilee",
      categoryKey: "social",
      categoryLabel: t.social,
      imageUrl: "https://picsum.photos/id/250/800/600",
      description: lang === 'pt' ? "50 anos de uma linda história." : "50 years of a beautiful story."
    },
    {
      id: 6,
      title: "Pre-Wedding",
      categoryKey: "portrait",
      categoryLabel: t.portrait,
      imageUrl: "https://picsum.photos/id/338/800/600",
      description: lang === 'pt' ? "Amor capturado em cada detalhe." : "Love captured in every detail."
    },
    {
      id: 7,
      title: "Tech Corp Event",
      categoryKey: "social",
      categoryLabel: t.social,
      imageUrl: "https://picsum.photos/id/4/800/600",
      description: lang === 'pt' ? "Cobertura profissional para empresas." : "Professional coverage for companies."
    },
    {
      id: 8,
      title: "Beach Ceremony",
      categoryKey: "wedding",
      categoryLabel: t.wedding,
      imageUrl: "https://picsum.photos/id/364/800/600",
      description: lang === 'pt' ? "Leveza e sofisticação à beira mar." : "Lightness and sophistication by the sea."
    }
  ];
};
