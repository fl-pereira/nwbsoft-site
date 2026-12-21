import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

describe('NWBSOFT Institucional Alpha — Comunicação e Seções Completas', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renderiza estrutura semântica com header, main, footer e um único h1', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('DESCOMPLIQUE');
    expect(headings[0]).toHaveTextContent('SUA ROTINA');
  });

  it('exibe marca, âncoras distintas e oculta ações sem destino real no Header', () => {
    render(<App />);

    const header = screen.getByRole('banner');
    const brandLink = within(header).getByRole('link', { name: 'NWBSOFT' });
    expect(brandLink).toHaveAttribute('href', '#inicio');

    const nav = within(header).getByRole('navigation', { name: 'Navegação principal' });
    expect(within(nav).getByRole('link', { name: 'Soluções' })).toHaveAttribute(
      'href',
      '#solucoes',
    );
    expect(within(nav).getByRole('link', { name: 'Serviços' })).toHaveAttribute(
      'href',
      '#servicos',
    );
    expect(within(nav).getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', '#sobre');

    expect(within(header).queryByText('Suporte')).not.toBeInTheDocument();
    expect(within(header).queryByText('Área do Cliente')).not.toBeInTheDocument();

    const contactLink = within(header).getByRole('link', { name: 'Contato' });
    expect(contactLink).toHaveAttribute('href', '#contato');
  });

  it('exibe conteúdo do Hero e cartão de vidro com OTIMIZE', () => {
    render(<App />);

    const main = screen.getByRole('main');
    expect(
      within(main).getByText('Desenvolvemos sistemas e cuidamos da TI de pequenas empresas.'),
    ).toBeInTheDocument();

    const cta = within(main).getByRole('link', { name: 'Conheça nossas soluções' });
    expect(cta).toHaveAttribute('href', '#solucoes');

    expect(within(main).getByRole('img', { name: 'NWBSOFT' })).toBeInTheDocument();
    expect(within(main).getByText('OTIMIZE')).toBeInTheDocument();
    expect(
      within(main).getByText('Do primeiro orçamento ao contrato assinado.'),
    ).toBeInTheDocument();
  });

  it('renderiza WhatWeDo (#solucoes) em composição aberta com as duas frentes atualizadas', () => {
    render(<App />);

    const whatWeDoHeading = screen.getByRole('heading', {
      level: 2,
      name: 'Soluções de software e serviços de TI',
    });
    expect(whatWeDoHeading.closest('section')).toHaveAttribute('id', 'solucoes');
    expect(
      screen.getByRole('heading', { level: 3, name: 'Desenvolvimento de software' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Conheça a família izi, com sistemas para organizar propostas, contratos, vendas e outras rotinas da empresa.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Serviços de TI' })).toBeInTheDocument();
    expect(
      screen.getByText(
        'A NWBTech ajuda com computadores, redes e sistemas em Londrina e região, à distância ou no local.',
      ),
    ).toBeInTheDocument();
  });

  it('renderiza Portfolio (#familia-izi) com os 6 produtos da família izi e respeita restrições comerciais', () => {
    render(<App />);

    const portfolioHeading = screen.getByRole('heading', {
      level: 2,
      name: 'Família izi',
    });
    const section = portfolioHeading.closest('section');
    expect(section).toHaveAttribute('id', 'familia-izi');

    const cards = within(section!).getAllByRole('article');
    expect(cards).toHaveLength(6);

    for (const [name, category, description] of [
      [
        'iziRP',
        'Gestão de ponto eletrônico',
        'Confira a jornada prevista e as marcações do relógio de ponto.',
      ],
      [
        'iziHelp',
        'Gestão de chamados',
        'Acompanhe o atendimento desde o pedido de ajuda até a solução.',
      ],
      [
        'iziContract',
        'Gestão de contratos digitais',
        'Reúna os dados do cliente, revise o contrato e acompanhe a assinatura.',
      ],
      [
        'iziBook',
        'Gestão do conhecimento',
        'Organize artigos e procedimentos para sua equipe e seus clientes.',
      ],
      [
        'iziSales',
        'Gestão de propostas',
        'Apresente valores, envie propostas e acompanhe os pedidos de alteração.',
      ],
      [
        'iziStore',
        'Gestão de vendas e estoque',
        'Registre as vendas e acompanhe o estoque da loja, mesmo sem internet.',
      ],
    ]) {
      expect(within(section!).getByRole('heading', { level: 3, name })).toBeInTheDocument();
      expect(within(section!).getByText(category)).toBeInTheDocument();
      expect(within(section!).getByText(description)).toBeInTheDocument();
    }

    expect(
      within(section!).getByText(
        'As soluções da família izi estão em diferentes etapas de desenvolvimento e planejamento. Sua disponibilidade comercial será comunicada futuramente.',
      ),
    ).toBeInTheDocument();

    expect(screen.queryByText(/iziSign/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/NWB Core/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/NWBSOFT AI/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Suporte Remoto/i })).not.toBeInTheDocument();
  });

  it('renderiza seção Services (#servicos) dedicada à NWBTech com as 6 áreas e o link para o site de serviços', () => {
    render(<App />);

    const heading = screen.getByRole('heading', { level: 2, name: 'NWBTech' });
    const section = heading.closest('section');
    expect(section).toHaveAttribute('id', 'servicos');

    const cards = within(section!).getAllByRole('article');
    expect(cards).toHaveLength(6);

    for (const areaTitle of [
      'Suporte técnico',
      'Manutenção preventiva',
      'Infraestrutura de TI',
      'Segurança e backups',
      'Apoio tecnológico empresarial',
      'Gestão de sistemas empresariais',
    ]) {
      expect(
        within(section!).getByRole('heading', { level: 3, name: areaTitle }),
      ).toBeInTheDocument();
    }

    expect(
      within(section!).getByText(
        'Ajudamos a identificar falhas nos programas de trabalho e a tratar problemas com o fornecedor do sistema.',
      ),
    ).toBeInTheDocument();

    expect(within(section!).getByRole('link', { name: 'Conheça a NWBTech' })).toHaveAttribute(
      'href',
      'https://tech.nwbsoft.com.br/',
    );
    expect(section).not.toHaveTextContent(/atendimento recorrente em estruturação/i);
  });

  it('renderiza seção About (#sobre) com o texto institucional e os 3 pilares de entrega', () => {
    render(<App />);

    const heading = screen.getByRole('heading', { level: 2, name: 'Sobre a NWBSOFT' });
    const section = heading.closest('section');
    expect(section).toHaveAttribute('id', 'sobre');

    expect(
      within(section!).getByText(/A NWBSOFT nasceu da experiência do fundador/),
    ).toBeInTheDocument();
    expect(
      within(section!).getByRole('heading', { level: 3, name: 'Como trabalhamos' }),
    ).toBeInTheDocument();

    for (const pillarTitle of [
      'Investigação de falhas',
      'Desenvolvimento e implantação',
      'Histórico de atendimento',
    ]) {
      expect(
        within(section!).getByRole('heading', { level: 4, name: pillarTitle }),
      ).toBeInTheDocument();
    }
  });

  it('renderiza ContactCTA direcionado ao WhatsApp oficial da NWBSOFT', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 2, name: 'Vamos conversar?' })).toBeInTheDocument();
    expect(
      screen.getByText(
        'Qual tarefa toma mais tempo na sua empresa? Conte pra gente pelo WhatsApp.',
      ),
    ).toBeInTheDocument();

    const ctaLink = screen.getByRole('link', { name: /Fale com a NWBSOFT/i });
    expect(ctaLink).toHaveAttribute('href', expect.stringContaining('https://wa.me/5543999514283'));
    expect(ctaLink).toHaveAttribute('target', '_blank');
    expect(ctaLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renderiza Footer minimalista com ano dinâmico e sem links ou políticas fictícias', () => {
    render(<App />);

    const footer = screen.getByRole('contentinfo');
    const currentYear = new Date().getFullYear();

    expect(within(footer).getByRole('link', { name: 'NWBSOFT' })).toHaveAttribute(
      'href',
      '#inicio',
    );
    expect(within(footer).getByRole('link', { name: 'NWBTech' })).toHaveAttribute(
      'href',
      '#servicos',
    );
    expect(footer).toHaveTextContent(`© ${currentYear} NWBSOFT`);
    expect(within(footer).getByRole('link', { name: 'Privacidade e cookies' })).toHaveAttribute(
      'href',
      '/privacidade/',
    );
    expect(within(footer).queryByText(/Termos de Uso/i)).not.toBeInTheDocument();
    expect(
      within(footer).queryByText(/Site institucional em desenvolvimento/i),
    ).not.toBeInTheDocument();
    expect(within(footer).queryByText(/versão Alpha/i)).not.toBeInTheDocument();
  });

  it('garante que todas as âncoras internas (#...) apontam para IDs únicos e reais no DOM', () => {
    render(<App />);

    const links = Array.from(document.querySelectorAll('a[href^="#"]'));
    expect(links.length).toBeGreaterThan(0);

    for (const link of links) {
      const targetId = link.getAttribute('href')?.slice(1);
      expect(targetId).toBeTruthy();
      expect(document.querySelectorAll(`[id="${targetId}"]`)).toHaveLength(1);
    }

    const sectionTargets = ['#solucoes', '#servicos', '#sobre'];
    const resolvedSections = sectionTargets.map((href) => document.getElementById(href.slice(1)));
    expect(new Set(resolvedSections).size).toBe(3);
  });

  it('abre e fecha o menu mobile de forma acessível inclusive com Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggleButton = screen.getByRole('button', { name: 'Abrir menu' });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Navegação mobile' })).not.toBeInTheDocument();

    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    expect(toggleButton).toHaveAccessibleName('Fechar menu');
    expect(screen.getByRole('navigation', { name: 'Navegação mobile' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Navegação mobile' })).not.toBeInTheDocument();
  });

  it('mantém as seções visíveis sem animações de entrada', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation((query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    );

    const { container } = render(<App />);
    const pendingNodes = container.querySelectorAll('[data-reveal="pending"]');
    expect(pendingNodes).toHaveLength(0);
    expect(container.querySelectorAll('main > section')).toHaveLength(6);
    vi.unstubAllGlobals();
  });
});

describe('Páginas da família izi', () => {
  it.each(['iziRP', 'iziHelp', 'iziContract', 'iziBook', 'iziSales', 'iziStore'])(
    'abre %s com exemplo e caminho para voltar à família',
    (name) => {
      const path = `/produtos/${name.toLowerCase()}/`;
      const { rerender } = render(<App />);
      const link = screen.getByRole('heading', { name, level: 3 }).closest('a');
      expect(link).toHaveAttribute('href', path);
      rerender(<App path={path} />);
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(name);
      const main = within(screen.getByRole('main'));
      expect(main.getByText(/Exemplo ilustrativo/)).toBeInTheDocument();
      expect(main.getByText(/disponibilidade comercial/)).toBeInTheDocument();
      expect(main.getByRole('link', { name: 'Família izi' })).toHaveAttribute(
        'href',
        '/#familia-izi',
      );
      expect(main.getAllByRole('listitem')).toHaveLength(3);
      expect(screen.getByRole('link', { name: 'Privacidade e cookies' })).toHaveAttribute(
        'href',
        '/privacidade/',
      );
    },
  );
});
