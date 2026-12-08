import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('NWBSOFT Institucional Alpha — Header e Hero', () => {
  it('renderiza estrutura semântica com header, navegação principal, main e um único h1', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('DESCOMPLIQUE');
    expect(headings[0]).toHaveTextContent('SUA ROTINA');
  });

  it('exibe marca, âncoras e ações sem destinos fictícios no Header', () => {
    render(<App />);

    const header = screen.getByRole('banner');
    const brandLink = within(header).getByRole('link', { name: 'NWBSOFT' });
    expect(brandLink).toHaveAttribute('href', '#inicio');

    const nav = within(header).getByRole('navigation', { name: 'Navegação principal' });
    expect(within(nav).getByRole('link', { name: 'Soluções' })).toHaveAttribute('href', '#solucoes');
    expect(within(nav).getByRole('link', { name: 'Serviços' })).toHaveAttribute('href', '#servicos');
    expect(within(nav).getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', '#sobre');

    for (const label of ['Suporte', 'Área do Cliente', 'Contato']) {
      const actionButton = within(header).getByRole('button', { name: label });
      expect(actionButton).toHaveAttribute('aria-disabled', 'true');
      expect(actionButton).not.toHaveAttribute('href');
    }
  });

  it('exibe conteúdo do Hero e cartão de vidro fiel à Alpha', () => {
    render(<App />);

    const main = screen.getByRole('main');
    expect(
      within(main).getByText(
        'Soluções de software e serviços de TI para mais eficiência no seu dia a dia.',
      ),
    ).toBeInTheDocument();

    const cta = within(main).getByRole('link', { name: 'Conheça nossas soluções' });
    expect(cta).toHaveAttribute('href', '#solucoes');

    expect(within(main).getByText('NWBSOFT')).toBeInTheDocument();
    expect(within(main).getByText('Software.')).toBeInTheDocument();
    expect(
      within(main).getByText('Tecnologia pensada para simplificar processos.'),
    ).toBeInTheDocument();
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

  it('não renderiza seções fora do escopo da primeira entrega incremental', () => {
    render(<App />);

    expect(screen.queryByText('Soluções de software e serviços de TI')).not.toBeInTheDocument();
    expect(
      screen.queryByText('Conheça os projetos do ecossistema NWBSOFT'),
    ).not.toBeInTheDocument();
    expect(screen.queryByText('Vamos conversar?')).not.toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });
});
