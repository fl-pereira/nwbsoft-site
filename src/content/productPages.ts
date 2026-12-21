import { portfolioContent } from './siteContent';

export interface ProductPage {
  title: string;
  intro: string;
  steps: [string, string][];
  example: {
    heading: string;
    rows: [string, string][];
    result: [string, string];
  };
  // Substitui o exemplo somente quando uma captura autorizada estiver disponível.
  screenshot?: { src: string; alt: string; width: number; height: number; caption: string };
}

export const productPages: Record<string, ProductPage> = {
  izirp: {
    title: 'Confira a jornada de cada dia.',
    intro:
      'Para quem confere o ponto da equipe, o iziRP aproxima a escala prevista das marcações que vieram do relógio.',
    steps: [
      [
        'Definir os horários',
        'Organize as entradas, saídas e folgas em uma semana ou em um ciclo de trabalho.',
      ],
      [
        'Vincular a escala',
        'Associe a escala de cada pessoa ao período em que ela vale. Uma troca de turno precisa respeitar a data da mudança.',
      ],
      [
        'Conferir a apuração',
        'Compare os períodos trabalhados com o horário previsto e acompanhe como as marcações entraram no cálculo do dia.',
      ],
    ],
    example: {
      heading: 'Jornada de segunda-feira',
      rows: [
        ['Turno previsto', '08h às 17h'],
        ['Manhã', '08h00 – 12h00'],
        ['Tarde', '13h00 – 17h00'],
      ],
      result: ['Tempo trabalhado', '8 horas'],
    },
  },
  izihelp: {
    title: 'Saiba em que pé está cada chamado.',
    intro:
      'O iziHelp reúne o relato de quem pediu ajuda, as respostas do suporte e o trabalho realizado até a solução.',
    steps: [
      [
        'Situar o problema',
        'Registre o cliente, a pessoa que pediu ajuda e o equipamento envolvido. Assim, o técnico sabe por onde começar.',
      ],
      [
        'Acompanhar o atendimento',
        'Quem abriu o chamado pode consultar o histórico e responder às dúvidas do analista. A equipe registra as autorizações e o tempo de trabalho.',
      ],
      [
        'Registrar a solução',
        'Descreva o que resolveu a falha para que o cliente e a equipe possam consultar o atendimento depois.',
      ],
    ],
    example: {
      heading: 'Impressora do balcão',
      rows: [
        ['09h10', 'Chamado aberto'],
        ['09h25', 'Acesso autorizado'],
        ['09h40', 'Fila de impressão liberada'],
      ],
      result: ['Solução', 'Teste de impressão concluído'],
    },
  },
  izicontract: {
    title: 'Dos dados do cliente à assinatura.',
    intro:
      'O iziContract organiza a contratação de um serviço. O cliente informa os dados por um link e a empresa confere o documento antes de enviá-lo para assinatura.',
    steps: [
      [
        'Preparar a contratação',
        'Escolha o modelo e informe o serviço, os valores e as condições que você combinou com o cliente.',
      ],
      [
        'Conferir quem assina',
        'Revise os dados do formulário. Em um contrato com uma empresa, confira também quem vai representá-la.',
      ],
      [
        'Acompanhar a assinatura',
        'Encaminhe o documento para assinatura eletrônica. As etapas da assinatura ficam registradas junto ao contrato.',
      ],
    ],
    example: {
      heading: 'Contrato de prestação de serviços',
      rows: [
        ['Serviço', 'Manutenção de computadores'],
        ['Modalidade', 'Mensal'],
        ['Contratante', 'Pessoa jurídica'],
      ],
      result: ['Próxima etapa', 'Conferir o representante'],
    },
  },
  izibook: {
    title: 'Escreva uma vez. Consulte quando precisar.',
    intro:
      'O iziBook é uma base de conhecimento em planejamento para reunir procedimentos da equipe e orientações para os clientes.',
    steps: [
      [
        'Registrar uma dúvida recorrente',
        'Uma pergunta frequente no atendimento pode virar um artigo curto, com a dúvida no título e a resposta logo no início.',
      ],
      [
        'Descrever o procedimento',
        'Organize as instruções na ordem em que a pessoa deve executá-las e explique como conferir o resultado.',
      ],
      [
        'Compartilhar a orientação',
        'O objetivo é que colegas e clientes possam consultar o material quando a mesma dúvida surgir.',
      ],
    ],
    example: {
      heading: 'Como conferir uma impressão',
      rows: [
        ['Passo 1', 'Verifique o papel'],
        ['Passo 2', 'Selecione a impressora'],
        ['Passo 3', 'Imprima uma página de teste'],
      ],
      result: ['Resultado esperado', 'Página legível'],
    },
  },
  izisales: {
    title: 'Qual versão da proposta o cliente recebeu?',
    intro:
      'O iziSales ajuda quem vende serviços a separar cobranças únicas de mensalidades e acompanhar os ajustes pedidos pelo cliente.',
    steps: [
      [
        'Montar a proposta',
        'Selecione o cliente e os itens do catálogo. Informe quantidades e valores e separe o que será cobrado uma vez do que se repete todo mês.',
      ],
      [
        'Apresentar os valores',
        'Confira os totais separados na prévia e no PDF da revisão. O cliente pode consultar a versão enviada por um link.',
      ],
      [
        'Tratar um pedido de alteração',
        'Veja o ajuste solicitado na própria proposta e prepare uma nova revisão sem perder a referência do que já foi enviado.',
      ],
    ],
    example: {
      heading: 'Proposta de manutenção',
      rows: [
        ['Configuração inicial', 'R$ 350,00'],
        ['Suporte mensal', 'R$ 180,00'],
        ['Visitas mensais', 'R$ 120,00'],
      ],
      result: ['Cobrança mensal', 'R$ 300,00'],
    },
  },
  izistore: {
    title: 'Venda no balcão, mesmo sem internet.',
    intro:
      'Para pequenas lojas que usam um único computador no balcão. O iziStore reúne o registro das vendas e o controle de estoque por produto e variação.',
    steps: [
      [
        'Preparar o estoque',
        'Cadastre os produtos e suas variações. Informe o preço de venda diretamente ou calcule a partir do custo e da margem desejada.',
      ],
      [
        'Atender no balcão',
        'Encontre o item pelo nome ou código, junte produtos na mesma venda e confira as quantidades antes de confirmar.',
      ],
      [
        'Conferir a saída',
        'O pagamento acontece fora do sistema. Ao registrar a venda, o saldo dos produtos é atualizado e a tela fica livre para o próximo cliente.',
      ],
    ],
    example: {
      heading: 'Venda no balcão',
      rows: [
        ['Camiseta azul · M', 'R$ 49,90'],
        ['Boné preto', 'R$ 35,00'],
        ['2 pares de meias', 'R$ 20,00'],
      ],
      result: ['Total da venda', 'R$ 104,90'],
    },
  },
};

export function productPath(id: string) {
  return `/produtos/${id}/`;
}

export function productAt(path: string) {
  return portfolioContent.products.find(({ id }) => productPath(id) === path);
}
