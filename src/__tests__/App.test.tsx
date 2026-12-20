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
    expect(within(nav).getByRole('link', { name: 'Soluções' })).toHaveAttribute('href', '#solucoes');
    expect(within(nav).getByRole('link', { name: 'Serviços' })).toHaveAttribute('href', '#servicos');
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
      within(main).getByText(
        'Soluções de software e serviços de TI para maior eficiência de seu negócio.',
      ),
    ).toBeInTheDocument();

    const cta = within(main).getByRole('link', { name: 'Conheça nossas soluções' });
    expect(cta).toHaveAttribute('href', '#solucoes');

    expect(within(main).getByRole('img', { name: 'NWBSOFT' })).toBeInTheDocument();
    expect(within(main).getByText('OTIMIZE')).toBeInTheDocument();
    expect(
      within(main).getByText('Tecnologia pensada para simplificar processos.'),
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
      screen.getByRole('heading', { level: 3, name: 'DESENVOLVIMENTO DE SOFTWARE' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Transformamos processos manuais em sistemas eficientes. Criamos soluções digitais que reduzem retrabalho, conectam dados e acompanham o crescimento do seu negócio.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'SERVIÇOS DE TI' })).toBeInTheDocument();
    expect(
      screen.getByText(
        'Suporte técnico, atendimento por chamados e apoio tecnológico para manter a operação da sua empresa estável e segura no dia a dia.',
      ),
    ).toBeInTheDocument();
  });

  it('renderiza Portfolio (#familia-izi) com os 6 produtos da família izi e respeita restrições comerciais', () => {
    render(<App />);

    const portfolioHeading = screen.getByRole('heading', {
      level: 2,
      name: 'Conheça as soluções da família izi',
    });
    const section = portfolioHeading.closest('section');
    expect(section).toHaveAttribute('id', 'familia-izi');

    const cards = within(section!).getAllByRole('article');
    expect(cards).toHaveLength(6);

    for (const [name, category, description] of [
      [
        'iziRP',
        'Gestão de ponto eletrônico',
        'Registro, tratamento, apuração e acompanhamento da jornada de trabalho.',
      ],
      [
        'iziHelp',
        'Gestão de chamados',
        'Abertura, organização, acompanhamento e histórico de atendimentos.',
      ],
      [
        'iziContract',
        'Gestão de contratos digitais',
        'Criação, controle, formalização e assinatura de contratos digitais.',
      ],
      [
        'iziBook',
        'Gestão do conhecimento',
        'Organização e compartilhamento de artigos, procedimentos e orientações.',
      ],
      [
        'iziSales',
        'Gestão de propostas',
        'Criação, envio, apresentação e acompanhamento de propostas comerciais.',
      ],
      [
        'iziStore',
        'Gestão de vendas e estoque',
        'Registro de vendas e controle de estoque para pequenas lojas, mesmo sem internet.',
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
        'Acompanhamento contínuo dos sistemas que sustentam a operação da empresa, garantindo estabilidade, integrações e uso adequado no dia a dia.',
      ),
    ).toBeInTheDocument();

    expect(
      within(section!).getByRole('link', { name: 'Conheça a NWBTech' }),
    ).toHaveAttribute('href', 'https://tech.nwbsoft.com.br/');
    expect(section).not.toHaveTextContent(/atendimento recorrente em estruturação/i);
  });

  it('renderiza seção About (#sobre) com o texto institucional e os 3 pilares de entrega', () => {
    render(<App />);

    const heading = screen.getByRole('heading', { level: 2, name: 'Sobre a NWBSOFT' });
    const section = heading.closest('section');
    expect(section).toHaveAttribute('id', 'sobre');

    expect(
      within(section!).getByText(/A NWBSOFT desenvolve softwares e oferece apoio tecnológico/),
    ).toBeInTheDocument();
    expect(
      within(section!).getByRole('heading', { level: 3, name: 'O que sustenta a nossa entrega:' }),
    ).toBeInTheDocument();

    for (const pillarTitle of [
      'Vivência em ambientes críticos',
      'Atuação ponta a ponta',
      'Gestão e previsibilidade',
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
      screen.getByText('Conte sua necessidade e veja como a NWBSOFT pode ajudar.'),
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

    expect(within(footer).getByRole('link', { name: 'NWBSOFT' })).toHaveAttribute('href', '#inicio');
    expect(within(footer).getByRole('link', { name: 'NWBTech' })).toHaveAttribute('href', '#servicos');
    expect(footer).toHaveTextContent(`© ${currentYear} NWBSOFT`);
    expect(within(footer).getByRole('link', { name: 'Privacidade e cookies' })).toHaveAttribute(
      'href',
      '/privacidade/',
    );
    expect(within(footer).queryByText(/Termos de Uso/i)).not.toBeInTheDocument();
    expect(within(footer).queryByText(/Site institucional em desenvolvimento/i)).not.toBeInTheDocument();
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
    const resolvedSections = sectionTargets.map(
      (href) => document.getElementById(href.slice(1)),
    );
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

  it('respeita prefers-reduced-motion mantendo seções visíveis', () => {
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
  });
});
