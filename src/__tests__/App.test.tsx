import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

describe('NWBSOFT Institucional Alpha — Página Completa', () => {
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

  it('exibe marca, âncoras reais e ações sem destinos fictícios no Header', () => {
    render(<App />);

    const header = screen.getByRole('banner');
    const brandLink = within(header).getByRole('link', { name: 'NWBSOFT' });
    expect(brandLink).toHaveAttribute('href', '#inicio');

    const nav = within(header).getByRole('navigation', { name: 'Navegação principal' });
    expect(within(nav).getByRole('link', { name: 'Soluções' })).toHaveAttribute('href', '#solucoes');
    expect(within(nav).getByRole('link', { name: 'Serviços' })).toHaveAttribute('href', '#servicos');
    expect(within(nav).getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', '#sobre');

    for (const label of ['Suporte', 'Área do Cliente']) {
      const actionButton = within(header).getByRole('button', { name: label });
      expect(actionButton).toHaveAttribute('aria-disabled', 'true');
      expect(actionButton).not.toHaveAttribute('href');
    }

    const contactLink = within(header).getByRole('link', { name: 'Contato' });
    expect(contactLink).toHaveAttribute('href', '#contato');
  });

  it('exibe conteúdo do Hero e cartão de vidro fiel à Alpha', () => {
    render(<App />);

    const main = screen.getByRole('main');
    expect(
      within(main).getByText(
        'Soluções de software e serviços de TI para maior eficiência de seu negócio.',
      ),
    ).toBeInTheDocument();

    const cta = within(main).getByRole('link', { name: 'Conheça nossas soluções' });
    expect(cta).toHaveAttribute('href', '#solucoes');

    expect(within(main).getByText('NWBSOFT')).toBeInTheDocument();
    expect(within(main).getByText('OTIMIZE')).toBeInTheDocument();
    expect(
      within(main).getByText('Tecnologia pensada para simplificar processos.'),
    ).toBeInTheDocument();
  });

  it('renderiza WhatWeDo em composição aberta com as duas frentes e âncoras', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Soluções de software e serviços de TI' }),
    ).toBeInTheDocument();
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

  it('renderiza Portfolio com exatamente os 5 produtos da Alpha, PTRP corrigido e aviso discreto', () => {
    render(<App />);

    const portfolioHeading = screen.getByRole('heading', {
      level: 2,
      name: 'Conheça os projetos do ecossistema NWBSOFT',
    });
    const section = portfolioHeading.closest('section');
    expect(section).not.toBeNull();

    const cards = within(section!).getAllByRole('article');
    expect(cards).toHaveLength(5);

    expect(within(section!).getByRole('heading', { level: 3, name: 'PTRP' })).toBeInTheDocument();
    expect(within(section!).getByText('Gestão de ponto eletrônico.')).toBeInTheDocument();
    expect(
      within(section!).getByRole('heading', { level: 3, name: 'ContratoHub' }),
    ).toBeInTheDocument();
    expect(within(section!).getByText('Gestão de contratos digitais.')).toBeInTheDocument();
    expect(
      within(section!).getByRole('heading', { level: 3, name: 'CentralDesk' }),
    ).toBeInTheDocument();
    expect(within(section!).getByText('Atendimento por chamados.')).toBeInTheDocument();
    expect(
      within(section!).getByRole('heading', { level: 3, name: 'Base de Conhecimento' }),
    ).toBeInTheDocument();
    expect(
      within(section!).getByText('Gestão de conhecimento e procedimentos.'),
    ).toBeInTheDocument();
    expect(
      within(section!).getByRole('heading', { level: 3, name: 'Propostas' }),
    ).toBeInTheDocument();
    expect(
      within(section!).getByText('Elaboração e gestão de propostas comerciais.'),
    ).toBeInTheDocument();

    expect(
      within(section!).getByText(
        'As soluções apresentadas estão em diferentes etapas de desenvolvimento e planejamento. Sua disponibilidade comercial será comunicada futuramente.',
      ),
    ).toBeInTheDocument();

    expect(screen.queryByText(/NWB Core/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/NWBSOFT AI/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Suporte Remoto/i })).not.toBeInTheDocument();
  });

  it('renderiza ContactCTA com botão provisório acessível sem destino fictício', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 2, name: 'Vamos conversar?' })).toBeInTheDocument();
    expect(
      screen.getByText('Conte sua necessidade e veja como a NWBSOFT pode ajudar.'),
    ).toBeInTheDocument();

    const ctaButton = screen.getByRole('button', { name: 'Fale com a NWBSOFT' });
    expect(ctaButton).toHaveAttribute('aria-disabled', 'true');
    expect(ctaButton).not.toHaveAttribute('href');
  });

  it('renderiza Footer minimalista com ano dinâmico e sem links ou políticas fictícias', () => {
    render(<App />);

    const footer = screen.getByRole('contentinfo');
    const currentYear = new Date().getFullYear();

    expect(within(footer).getByText(new RegExp(`© ${currentYear} NWBSOFT`))).toBeInTheDocument();
    expect(within(footer).queryByText(/Política de Privacidade/i)).not.toBeInTheDocument();
    expect(within(footer).queryByText(/Termos de Uso/i)).not.toBeInTheDocument();
  });

  it('garante que todas as âncoras internas (#...) apontam para IDs reais no DOM', () => {
    render(<App />);

    const links = Array.from(document.querySelectorAll('a[href^="#"]'));
    expect(links.length).toBeGreaterThan(0);

    for (const link of links) {
      const targetId = link.getAttribute('href')?.slice(1);
      expect(targetId).toBeTruthy();
      expect(document.getElementById(targetId!)).not.toBeNull();
    }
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
