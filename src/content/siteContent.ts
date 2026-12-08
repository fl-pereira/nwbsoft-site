export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeaderActionItem {
  id: 'suporte' | 'area-cliente' | 'contato';
  label: string;
  variant: 'outline' | 'primary';
  available: false;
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
    available: false,
    statusMessage: 'Canal comercial oficial em definição.',
  },
] as const;

export const heroContent: HeroContent = {
  headlineLines: ['DESCOMPLIQUE', 'SUA ROTINA'],
  subtitle: 'Soluções de software e serviços de TI para mais eficiência no seu dia a dia.',
  ctaLabel: 'Conheça nossas soluções',
  ctaHref: '#solucoes',
  glassCard: {
    eyebrow: 'NWBSOFT',
    title: 'Software.',
    description: 'Tecnologia pensada para simplificar processos.',
  },
} as const;
