export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeaderActionItem {
  id: 'suporte' | 'area-cliente' | 'contato';
  label: string;
  variant: 'outline' | 'primary';
  visible: boolean;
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
  icon: 'clock' | 'file-text' | 'headphones' | 'book-open' | 'bar-chart' | 'store';
  name: string;
  category: string;
  description: string;
}

export interface PortfolioContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  products: readonly PortfolioProduct[];
  availabilityNotice: string;
}

export interface ServiceArea {
  id: string;
  icon: 'headset' | 'shield-check' | 'network' | 'lock' | 'compass' | 'workflow';
  title: string;
  description: string;
}

export interface ServicesContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  areas: readonly ServiceArea[];
  availabilityNotice: string;
}

export interface AboutPillar {
  id: string;
  icon: 'server' | 'workflow' | 'line-chart';
  title: string;
  description: string;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  intro: string;
  pillarsHeading: string;
  pillars: readonly AboutPillar[];
}

export interface ContactCtaContent {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  externalHint: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly NavLinkItem[];
}

export interface FooterContent {
  tagline: string;
  columns: readonly FooterColumn[];
  rightsText: string;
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
    visible: false,
    available: false,
    statusMessage: 'Canal de suporte em estruturação.',
  },
  {
    id: 'area-cliente',
    label: 'Área do Cliente',
    variant: 'outline',
    visible: false,
    available: false,
    statusMessage: 'Área do Cliente em planejamento.',
  },
  {
    id: 'contato',
    label: 'Contato',
    variant: 'primary',
    visible: true,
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
      id: 'servicos-ti-resumo',
      icon: 'layers',
      title: 'SERVIÇOS DE TI',
      description:
        'Suporte técnico, atendimento por chamados e apoio tecnológico para manter a operação da sua empresa estável e segura no dia a dia.',
    },
  ],
} as const;

export const portfolioContent: PortfolioContent = {
  eyebrow: 'SOFTWARE · FAMÍLIA IZI',
  title: 'Conheça as soluções da família izi',
  subtitle:
    'Sistemas desenvolvidos para funcionar de maneira independente e simplificar os processos do dia a dia, com possibilidade de integração futura.',
  products: [
    {
      id: 'izirp',
      icon: 'clock',
      name: 'iziRP',
      category: 'Gestão de ponto eletrônico',
      description: 'Registro, tratamento, apuração e acompanhamento da jornada de trabalho.',
    },
    {
      id: 'izihelp',
      icon: 'headphones',
      name: 'iziHelp',
      category: 'Gestão de chamados',
      description: 'Abertura, organização, acompanhamento e histórico de atendimentos.',
    },
    {
      id: 'izicontract',
      icon: 'file-text',
      name: 'iziContract',
      category: 'Gestão de contratos digitais',
      description: 'Criação, controle, formalização e assinatura de contratos digitais.',
    },
    {
      id: 'izibook',
      icon: 'book-open',
      name: 'iziBook',
      category: 'Gestão do conhecimento',
      description: 'Organização e compartilhamento de artigos, procedimentos e orientações.',
    },
    {
      id: 'izisales',
      icon: 'bar-chart',
      name: 'iziSales',
      category: 'Gestão de propostas',
      description: 'Criação, envio, apresentação e acompanhamento de propostas comerciais.',
    },
    {
      id: 'izistore',
      icon: 'store',
      name: 'iziStore',
      category: 'Gestão de vendas e estoque',
      description: 'Registro de vendas e controle de estoque para pequenas lojas, mesmo sem internet.',
    },
  ],
  availabilityNotice:
    'As soluções da família izi estão em diferentes etapas de desenvolvimento e planejamento. Sua disponibilidade comercial será comunicada futuramente.',
} as const;

export const servicesContent: ServicesContent = {
  eyebrow: 'SERVIÇOS DE TI',
  title: 'NWBTech',
  subtitle:
    'Divisão dedicada a pequenas empresas que precisam de apoio tecnológico próximo, organizado e preventivo — mesmo sem um departamento próprio de TI.',
  areas: [
    {
      id: 'suporte-tecnico',
      icon: 'headset',
      title: 'Suporte técnico',
      description:
        'Auxílio na resolução de problemas em computadores, periféricos, sistemas, aplicativos e ferramentas de trabalho.',
    },
    {
      id: 'manutencao-preventiva',
      icon: 'shield-check',
      title: 'Manutenção preventiva',
      description:
        'Verificações periódicas das estações de trabalho para acompanhar atualizações, armazenamento e saúde do ambiente.',
    },
    {
      id: 'infraestrutura-ti',
      icon: 'network',
      title: 'Infraestrutura de TI',
      description:
        'Apoio relacionado a redes, conectividade, equipamentos e organização do ambiente tecnológico.',
    },
    {
      id: 'seguranca-backups',
      icon: 'lock',
      title: 'Segurança e backups',
      description:
        'Orientação e apoio na adoção de boas práticas de segurança digital, proteção de dados e rotinas de backup.',
    },
    {
      id: 'apoio-tecnologico',
      icon: 'compass',
      title: 'Apoio tecnológico empresarial',
      description:
        'Orientação sobre ferramentas, organização de recursos e intermediação técnica com fornecedores.',
    },
    {
      id: 'gestao-sistemas-empresariais',
      icon: 'workflow',
      title: 'Gestão de sistemas empresariais',
      description:
        'Acompanhamento contínuo dos sistemas que sustentam a operação da empresa, garantindo estabilidade, integrações e uso adequado no dia a dia.',
    },
  ],
  availabilityNotice:
    'Modelo de atendimento recorrente em estruturação, com chamados, atendimento remoto autorizado e histórico rastreável. Planos, escopo e disponibilidade comercial serão comunicados futuramente.',
} as const;

export const aboutContent: AboutContent = {
  eyebrow: 'SOBRE A NWBSOFT',
  title: 'Sobre a NWBSOFT',
  intro:
    'A NWBSOFT desenvolve softwares e oferece apoio tecnológico para empresas que buscam mais controle, agilidade e estabilidade no dia a dia. Unimos capacidade de desenvolvimento com experiência real em sustentação de sistemas, conectando tecnologia e negócio sem complicação.',
  pillarsHeading: 'O que sustenta a nossa entrega:',
  pillars: [
    {
      id: 'ambientes-criticos',
      icon: 'server',
      title: 'Vivência em ambientes críticos',
      description:
        'Bagagem em suporte avançado, investigação de falhas, redes, bancos de dados e análise de causa raiz em operações corporativas exigentes.',
    },
    {
      id: 'atuacao-ponta-a-ponta',
      icon: 'workflow',
      title: 'Atuação ponta a ponta',
      description:
        'Domínio do ciclo completo — do desenvolvimento e implantação de sistemas até o treinamento de usuários e suporte contínuo.',
    },
    {
      id: 'gestao-previsibilidade',
      icon: 'line-chart',
      title: 'Gestão e previsibilidade',
      description:
        'Trabalho orientado por SLAs, documentação técnica, indicadores de desempenho e melhoria contínua para eliminar problemas recorrentes.',
    },
  ],
} as const;

export const contactCtaContent: ContactCtaContent = {
  title: 'Vamos conversar?',
  description: 'Conte sua necessidade e veja como a NWBSOFT pode ajudar.',
  ctaLabel: 'Fale com a NWBSOFT',
  ctaHref:
    'https://wa.me/5543999514283?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20NWBSOFT%20e%20gostaria%20de%20conversar.',
  externalHint: '(abre o WhatsApp em nova aba)',
} as const;

export const footerContent: FooterContent = {
  tagline: 'Soluções de software e serviços de TI.',
  columns: [
    {
      heading: 'Soluções',
      links: [
        { label: 'Família izi', href: '#familia-izi' },
        { label: 'Desenvolvimento de software', href: '#desenvolvimento-software' },
      ],
    },
    {
      heading: 'Serviços',
      links: [{ label: servicesContent.title, href: '#servicos' }],
    },
    {
      heading: 'Sobre',
      links: [
        { label: 'Sobre a NWBSOFT', href: '#sobre' },
        { label: 'Contato', href: '#contato' },
      ],
    },
  ],
  rightsText: 'NWBSOFT. Todos os direitos reservados.',
} as const;
