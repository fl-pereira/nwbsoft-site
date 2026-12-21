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
  href: string;
  title: string;
  description: string;
}

export interface WhatWeDoContent {
  title: string;
  pillars: readonly WhatWeDoPillar[];
}

export interface PortfolioProduct {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface PortfolioContent {
  title: string;
  subtitle: string;
  products: readonly PortfolioProduct[];
  availabilityNotice: string;
}

export interface ServiceArea {
  id: string;
  title: string;
  description: string;
}

export interface ServicesContent {
  title: string;
  subtitle: string;
  areas: readonly ServiceArea[];
  cta: NavLinkItem;
}

export interface AboutPillar {
  id: string;
  title: string;
  description: string;
}

export interface AboutContent {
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
  subtitle: 'Desenvolvemos sistemas e cuidamos da TI de pequenas empresas.',
  ctaLabel: 'Conheça nossas soluções',
  ctaHref: '#solucoes',
  glassCard: {
    eyebrow: 'NWBSOFT',
    title: 'OTIMIZE',
    description: 'Do primeiro orçamento ao contrato assinado.',
  },
} as const;

export const whatWeDoContent: WhatWeDoContent = {
  title: 'Soluções de software e serviços de TI',
  pillars: [
    {
      id: 'desenvolvimento-software',
      title: 'Desenvolvimento de software',
      href: '#familia-izi',
      description:
        'Conheça a família izi, com sistemas para organizar propostas, contratos, vendas e outras rotinas da empresa.',
    },
    {
      id: 'servicos-ti-resumo',
      title: 'Serviços de TI',
      href: '#servicos',
      description:
        'A NWBTech ajuda com computadores, redes e sistemas em Londrina e região, à distância ou no local.',
    },
  ],
} as const;

export const portfolioContent: PortfolioContent = {
  title: 'Família izi',
  subtitle:
    'Projetamos cada sistema para funcionar de forma independente. Escolha uma rotina para conhecer o produto.',
  products: [
    {
      id: 'izirp',
      name: 'iziRP',
      category: 'Gestão de ponto eletrônico',
      description: 'Confira a jornada prevista e as marcações do relógio de ponto.',
    },
    {
      id: 'izihelp',
      name: 'iziHelp',
      category: 'Gestão de chamados',
      description: 'Acompanhe o atendimento desde o pedido de ajuda até a solução.',
    },
    {
      id: 'izicontract',
      name: 'iziContract',
      category: 'Gestão de contratos digitais',
      description: 'Reúna os dados do cliente, revise o contrato e acompanhe a assinatura.',
    },
    {
      id: 'izibook',
      name: 'iziBook',
      category: 'Gestão do conhecimento',
      description: 'Organize artigos e procedimentos para sua equipe e seus clientes.',
    },
    {
      id: 'izisales',
      name: 'iziSales',
      category: 'Gestão de propostas',
      description: 'Apresente valores, envie propostas e acompanhe os pedidos de alteração.',
    },
    {
      id: 'izistore',
      name: 'iziStore',
      category: 'Gestão de vendas e estoque',
      description: 'Registre as vendas e acompanhe o estoque da loja, mesmo sem internet.',
    },
  ],
  availabilityNotice:
    'As soluções da família izi estão em diferentes etapas de desenvolvimento e planejamento. Sua disponibilidade comercial será comunicada futuramente.',
} as const;

export const servicesContent: ServicesContent = {
  title: 'NWBTech',
  subtitle:
    'Nossa divisão de serviços de TI atende pequenos negócios em Londrina e região. Você explica o problema e aprova o orçamento antes do serviço.',
  areas: [
    {
      id: 'suporte-tecnico',
      title: 'Suporte técnico',
      description:
        'Auxílio na resolução de problemas em computadores, periféricos, sistemas, aplicativos e ferramentas de trabalho.',
    },
    {
      id: 'manutencao-preventiva',
      title: 'Manutenção preventiva',
      description:
        'Verificações periódicas das estações de trabalho para acompanhar atualizações, armazenamento e saúde do ambiente.',
    },
    {
      id: 'infraestrutura-ti',
      title: 'Infraestrutura de TI',
      description:
        'Apoio relacionado a redes, conectividade, equipamentos e organização do ambiente tecnológico.',
    },
    {
      id: 'seguranca-backups',
      title: 'Segurança e backups',
      description:
        'Orientação e apoio na adoção de boas práticas de segurança digital, proteção de dados e rotinas de backup.',
    },
    {
      id: 'apoio-tecnologico',
      title: 'Apoio tecnológico empresarial',
      description:
        'Orientação sobre ferramentas, organização de recursos e intermediação técnica com fornecedores.',
    },
    {
      id: 'gestao-sistemas-empresariais',
      title: 'Gestão de sistemas empresariais',
      description:
        'Ajudamos a identificar falhas nos programas de trabalho e a tratar problemas com o fornecedor do sistema.',
    },
  ],
  cta: { label: 'Conheça a NWBTech', href: 'https://tech.nwbsoft.com.br/' },
} as const;

export const aboutContent: AboutContent = {
  title: 'Sobre a NWBSOFT',
  intro:
    'A NWBSOFT nasceu da experiência do fundador com suporte técnico e sustentação de sistemas. É desse contato com quem usa a tecnologia no trabalho que vêm as ideias para os nossos produtos.',
  pillarsHeading: 'Como trabalhamos',
  pillars: [
    {
      id: 'ambientes-criticos',
      title: 'Investigação de falhas',
      description:
        'Quando um sistema para, investigamos o que mudou no programa, no computador ou na rede.',
    },
    {
      id: 'atuacao-ponta-a-ponta',
      title: 'Desenvolvimento e implantação',
      description:
        'Antes de escrever código, entendemos como a equipe trabalha. Na implantação, explicamos como usar o sistema na rotina.',
    },
    {
      id: 'gestao-previsibilidade',
      title: 'Histórico de atendimento',
      description:
        'Registramos o problema, os testes e a solução para que a equipe tenha por onde começar se a falha voltar.',
    },
  ],
} as const;

export const contactCtaContent: ContactCtaContent = {
  title: 'Vamos conversar?',
  description: 'Qual tarefa toma mais tempo na sua empresa? Conte pra gente pelo WhatsApp.',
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
