export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeaderActionItem {
  id: 'suporte' | 'area-cliente' | 'contato';
  label: string;
  variant: 'outline' | 'primary';
  available: boolean;
  href?: string;
  statusMessage: string;
}

export interface HeroContent {
  headlineLines: readonly [string, string];
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  glassCard: {
    eyebrow: string;
    title: string;
    description: string;
  };
}

export interface WhatWeDoPillar {
  id: string;
  icon: 'monitor' | 'layers';
  title: string;
  description: string;
}

export interface WhatWeDoContent {
  title: string;
  pillars: readonly WhatWeDoPillar[];
}

export interface PortfolioProduct {
  id: string;
  icon: 'clock' | 'file-text' | 'headphones' | 'book-open' | 'bar-chart';
  name: string;
  description: string;
}

export interface PortfolioContent {
  title: string;
  products: readonly PortfolioProduct[];
  availabilityNotice: string;
}

export interface ContactCtaContent {
  title: string;
  description: string;
  ctaLabel: string;
  statusMessage: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly NavLinkItem[];
}

export interface FooterContent {
  tagline: string;
  columns: readonly FooterColumn[];
  rightsText: string;
  statusNote: string;
}

export const siteBrand = {
  name: 'NWBSOFT',
  homeHref: '#inicio',
} as const;

export const navLinks: readonly NavLinkItem[] = [
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
] as const;

export const headerActions: readonly HeaderActionItem[] = [
  {
    id: 'suporte',
    label: 'Suporte',
    variant: 'outline',
    available: false,
    statusMessage: 'Canal de suporte em estruturação.',
  },
  {
    id: 'area-cliente',
    label: 'Área do Cliente',
    variant: 'outline',
    available: false,
    statusMessage: 'Área do Cliente em planejamento.',
  },
  {
    id: 'contato',
    label: 'Contato',
    variant: 'primary',
    available: true,
    href: '#contato',
    statusMessage: 'Ir para a seção de contato.',
  },
] as const;

export const heroContent: HeroContent = {
  headlineLines: ['DESCOMPLIQUE', 'SUA ROTINA'],
  subtitle: 'Soluções de software e serviços de TI para maior eficiência de seu negócio.',
  ctaLabel: 'Conheça nossas soluções',
  ctaHref: '#solucoes',
  glassCard: {
    eyebrow: 'NWBSOFT',
    title: 'OTIMIZE',
    description: 'Tecnologia pensada para simplificar processos.',
  },
} as const;

export const whatWeDoContent: WhatWeDoContent = {
  title: 'Soluções de software e serviços de TI',
  pillars: [
    {
      id: 'desenvolvimento-software',
      icon: 'monitor',
      title: 'DESENVOLVIMENTO DE SOFTWARE',
      description:
        'Transformamos processos manuais em sistemas eficientes. Criamos soluções digitais que reduzem retrabalho, conectam dados e acompanham o crescimento do seu negócio.',
    },
    {
      id: 'servicos',
      icon: 'layers',
      title: 'SERVIÇOS DE TI',
      description:
        'Suporte técnico, atendimento por chamados e apoio tecnológico para manter a operação da sua empresa estável e segura no dia a dia.',
    },
  ],
} as const;

export const portfolioContent: PortfolioContent = {
  title: 'Conheça os projetos do ecossistema NWBSOFT',
  products: [
    {
      id: 'ptrp',
      icon: 'clock',
      name: 'PTRP',
      description: 'Gestão de ponto eletrônico.',
    },
    {
      id: 'contratohub',
      icon: 'file-text',
      name: 'ContratoHub',
      description: 'Gestão de contratos digitais.',
    },
    {
      id: 'centraldesk',
      icon: 'headphones',
      name: 'CentralDesk',
      description: 'Atendimento por chamados.',
    },
    {
      id: 'base-conhecimento',
      icon: 'book-open',
      name: 'Base de Conhecimento',
      description: 'Gestão de conhecimento e procedimentos.',
    },
    {
      id: 'propostas',
      icon: 'bar-chart',
      name: 'Propostas',
      description: 'Elaboração e gestão de propostas comerciais.',
    },
  ],
  availabilityNotice:
    'As soluções apresentadas estão em diferentes etapas de desenvolvimento e planejamento. Sua disponibilidade comercial será comunicada futuramente.',
} as const;

export const contactCtaContent: ContactCtaContent = {
  title: 'Vamos conversar?',
  description: 'Conte sua necessidade e veja como a NWBSOFT pode ajudar.',
  ctaLabel: 'Fale com a NWBSOFT',
  statusMessage: 'Canal comercial oficial em definição.',
} as const;

export const footerContent: FooterContent = {
  tagline: 'Soluções de software e serviços de TI.',
  columns: [
    {
      heading: 'Soluções',
      links: [
        { label: 'Projetos do Ecossistema', href: '#solucoes' },
        { label: 'Desenvolvimento de software', href: '#desenvolvimento-software' },
      ],
    },
    {
      heading: 'Serviços',
      links: [{ label: 'Serviços de TI', href: '#servicos' }],
    },
    {
      heading: 'Sobre',
      links: [
        { label: 'A NWBSOFT', href: '#sobre' },
        { label: 'Contato', href: '#contato' },
      ],
    },
  ],
  rightsText: 'NWBSOFT. Todos os direitos reservados.',
  statusNote: 'Site institucional em desenvolvimento — versão Alpha.',
} as const;
