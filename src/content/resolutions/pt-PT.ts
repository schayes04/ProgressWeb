// Resoluções de Ano Novo, European Portuguese. Formal address without "você",
// as on the rest of the pt-PT site. The app's name and terms follow its pt-PT
// glossary («a app Progresso», contador, valor-alvo, prazo); the Add Tracker
// card is the app's own pt-PT strings, and the setup text names its units and
// buttons in «» as the app shows them («Livros», «Copos», «Treinos»,
// «Atualizar valor»).
// Search terms: resoluções de Ano Novo, objetivos para {year}, como cumprir as
// resoluções, desafio das 52 semanas, poupar dinheiro, objetivo de leitura,
// perder peso, app de hábitos.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Resoluções de Ano Novo {year}: acompanhe e cumpra | Progresso',
      description: 'Transforme as resoluções para {year} em objetivos que consegue ver: uma meta, um prazo e o ritmo certo. Modelos para poupar, ler, correr e mais.',
    },
    name: 'Resoluções de Ano Novo',
    h1: 'Resoluções de Ano Novo que duram o ano inteiro',
    intro: 'Dê a cada resolução um número e uma data. A app Progresso mostra quanto já avançou, quanto precisa de fazer por dia e se está no ritmo certo para terminar até {date:12-31}.',
    whyTitle: 'Porque é que as resoluções se perdem, e como ajuda acompanhá-las',
    whyBody: 'A maioria das resoluções não acaba com uma decisão de desistir. Vão-se perdendo, alguns dias falhados de cada vez, porque nada mostra que está a ficar para trás até parecer tarde demais para recuperar. Acompanhar o progresso põe-no à sua frente todos os dias.',
    benefits: [
      { title: 'Um número, não um desejo', body: '«Ler mais» passa a ser 24 livros até {date:12-31}. Uma meta clara diz-lhe exatamente quando chegou lá.' },
      { title: 'O ritmo de hoje', body: 'A app Progresso calcula quanto precisa de fazer por dia para terminar a tempo e atualiza esse valor sempre que regista.' },
      { title: 'Sempre à vista', body: 'Os widgets no ecrã principal e no ecrã bloqueado mantêm as suas resoluções onde as vê todos os dias.' },
    ],
    templatesTitle: 'Modelos de resoluções',
    templatesIntro: 'Comece com um objetivo já pronto, com os valores a introduzir na app Progresso e o que é preciso fazer em cada mês, semana e dia.',
    stepsTitle: 'Prepare as suas resoluções em três passos',
    steps: [
      { title: 'Escolha de uma a três resoluções', body: 'Menos objetivos recebem mais atenção. Comece pelos que mais importam este ano.' },
      { title: 'Adicione um contador para cada uma', body: 'Dê-lhe um valor-alvo e um prazo até {date:12-31}, ou uma meta diária ou semanal que recomeça sozinha.' },
      { title: 'Registe à medida que avança', body: 'Toque numa ação rápida ou num widget sempre que avançar e confira o seu ritmo uma vez por semana.' },
    ],
    guideKicker: 'Guia',
    guideTitle: 'Como cumprir as suas resoluções de Ano Novo',
    guideBody: 'Oito hábitos, com base em estudos, que ajudam as resoluções a durar para lá de janeiro.',
    guideLink: 'Ler o guia',
    faqTitle: 'Perguntas',
    faq: [
      { q: 'Como acompanho as minhas resoluções de Ano Novo?', a: 'Adicione um contador na app Progresso para cada resolução. Dê-lhe um valor-alvo, como 24 livros ou {money:5000}, e um prazo até ao fim do ano. Registe o progresso à medida que o faz e a app mostra quanto já avançou e quanto falta fazer por dia.' },
      { q: 'O que faz uma boa resolução de Ano Novo?', a: 'Uma que se possa medir. Em vez de «poupar mais», escolha um valor e uma data. Um grande estudo sobre resoluções concluiu também que os objetivos de começar a fazer algo resultam melhor do que os de deixar de fazer algo: «caminhar todos os dias» ganha a «passar menos tempo sentado».' },
      { q: 'E se ficar para trás?', a: 'Continue. O seu ritmo diário atualiza-se à medida que regista, por isso sabe sempre o que é preciso para recuperar. Se a meta já não se ajustar ao seu ano, altere-a ou alargue o prazo. Um objetivo mais pequeno que cumpre vale mais do que um grande que abandona.' },
      { q: 'Posso acompanhar uma resolução que se repete todos os dias ou todas as semanas?', a: 'Sim. Defina o contador para se reiniciar diária, semanal ou mensalmente, como 8 copos de água por dia ou 3 treinos por semana. Recomeça sozinho e guarda cada período anterior no histórico.' },
      { q: 'Tenho de começar a {date:01-01}?', a: 'Não. Um contador pode começar em qualquer dia, e o ritmo é calculado a partir dos dias que faltam. Começar a meio de janeiro, ou em março, funciona igualmente bem.' },
    ],
    ctaTitle: 'Comece as suas resoluções para {year}',
    ctaBody: 'A app Progresso para iPhone, iPad e Mac.',
  },

  guide: {
    meta: {
      title: 'Como cumprir as resoluções de Ano Novo em {year} | Progresso',
      description: 'Oito dicas, com base em estudos, para cumprir as resoluções de Ano Novo para lá de janeiro: torne-as mensuráveis, planeie o ritmo e registe o progresso.',
    },
    name: 'Como cumpri-las',
    h1: 'Como cumprir as suas resoluções de Ano Novo',
    intro: 'Num grande estudo, 55% das pessoas que fizeram resoluções de Ano Novo disseram tê-las cumprido um ano depois. Estes oito hábitos ajudam a fazer parte desse grupo.',
    sections: [
      {
        title: 'Faça menos resoluções',
        body: ['Cada resolução disputa o mesmo tempo e a mesma força de vontade. Escolha de uma a três que mais importam este ano e dê-lhes toda a sua atenção. Pode acrescentar outras quando as primeiras se tiverem tornado hábitos.'],
      },
      {
        title: 'Comece algo em vez de deixar algo',
        body: ['Num estudo com mais de 1000 pessoas, quem tinha resoluções de começar algo teve mais probabilidade de sucesso ao fim de um ano do que quem tentava deixar algo: 59% contra 47% ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). «Caminhar todos os dias» resulta melhor do que «passar menos tempo sentado».'],
      },
      {
        title: 'Transforme-a num número e numa data',
        body: ['«Ficar em forma» é um desejo. «150 treinos até {date:12-31}» é um objetivo que se pode verificar. A meta diz-lhe quando chegou lá, e a data diz-lhe a que ritmo avançar.'],
      },
      {
        title: 'Calcule o ritmo',
        body: ['Divida a meta pelas semanas ou pelos dias que tem. Poupar {money:5000} num ano dá cerca de {money:96} por semana, e ler 24 livros dá cerca de 20 páginas por dia. Um número diário ou semanal é muito mais fácil de pôr em prática do que um anual. A app Progresso faz estas contas por si e atualiza-as sempre que regista.'],
      },
      {
        title: 'Registe o seu progresso',
        body: ['Uma revisão de 138 estudos concluiu que as pessoas que monitorizavam o seu progresso tinham mais probabilidade de atingir os objetivos, e que o efeito era maior quando o registavam por escrito ou o partilhavam ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Registe o progresso no momento em que o faz, enquanto ainda está fresco.'],
      },
      {
        title: 'Planeie quando e onde',
        body: ['Decida exatamente quando vai agir: «Depois do jantar, leio durante 20 minutos.» Uma revisão de 94 estudos concluiu que estes planos do tipo «se… então» têm um efeito médio a grande no cumprimento de objetivos ([Gollwitzer e Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Um lembrete a essa hora também ajuda.'],
      },
      {
        title: 'Mantenha-as à vista',
        body: ['Longe da vista, longe do coração. Coloque os seus contadores num widget no ecrã principal ou no ecrã bloqueado, para ver como está a correr sempre que pega no telemóvel.'],
      },
      {
        title: 'Conte com falhas e planeie o regresso',
        body: ['Toda a gente falha um dia. O que importa é o que faz a seguir: tente nunca falhar duas vezes seguidas. Se ficar para trás, o seu ritmo mostra exatamente o que é preciso para recuperar. E se o objetivo já não se ajustar à sua vida, mude a meta ou a data em vez de desistir.'],
      },
    ],
    templatesTitle: 'Comece com um modelo',
  },

  templates: {
    savings: {
      meta: {
        title: 'Objetivo de poupança: poupe {money:5000} em {year} | Progresso',
        description: 'Modelo de resolução para poupar {money:5000} em {year}, cerca de {money:96} por semana. Conheça o plano, configure-o na app Progresso e veja as poupanças crescer.',
      },
      name: 'Poupar dinheiro',
      card: 'Poupar {money:5000} até ao fim do ano',
      h1: 'Poupe {money:5000} em {year}',
      intro: 'Um objetivo de poupança é das resoluções mais fáceis de acompanhar, porque cada depósito é um número. Veja como o configurar e o que é preciso em cada mês, semana e dia.',
      setup: 'Adicione um contador na sua moeda com um valor-alvo de {money:5000} e um prazo até {date:12-31}. A app Progresso mostra quanto precisa de pôr de parte por dia para lá chegar, e duas ações rápidas registam um depósito com um toque.',
      pace: [
        { label: 'Por mês', value: '{money:417}' },
        { label: 'Por semana', value: '{money:96}' },
        { label: 'Por dia', value: '{money:14}' },
      ],
      paceNote: 'Vai começar depois de {date:01-01}? A app Progresso calcula o ritmo a partir dos dias que faltam.',
      tips: [
        { title: 'Pague-se a si primeiro', body: 'Programe uma transferência automática para o dia em que recebe o ordenado e registe-a na app Progresso no mesmo dia.' },
        { title: 'Registe as pequenas vitórias', body: 'O dinheiro que poupou ao evitar uma compra por impulso também conta. Passe-o para a poupança e registe-o.' },
        { title: 'Dê-lhe o nome do motivo', body: 'Chame ao contador aquilo para que serve, como Fundo de emergência ou Viagem de verão. Um objetivo com um propósito é mais fácil de manter.' },
      ],
      variant: { title: 'Experimente o desafio das 52 semanas', body: 'Poupe {money:1} na primeira semana, {money:2} na segunda e assim sucessivamente, até {money:52} na semana 52. Defina o valor-alvo como o total, {money:1378}, e registe o valor de cada semana à medida que poupa.' },
    },
    debt: {
      meta: {
        title: 'Pagar dívidas: liquide {money:6000} em {year} | Progresso',
        description: 'Modelo de resolução para pagar dívidas: liquide {money:6000} em {year} com {money:500} por mês. Registe cada pagamento e veja o dia em que fica sem dívidas.',
      },
      name: 'Pagar dívidas',
      card: 'Pagar {money:6000} de dívidas num ano',
      h1: 'Pague {money:6000} de dívidas em {year}',
      intro: 'Ver um saldo a diminuir é das maiores motivações que existem. Acompanhe o que já pagou, e cada pagamento faz avançar o seu progresso.',
      setup: 'Adicione um contador que conte de {money:0} até ao valor que quer pagar, com um prazo até {date:12-31}, e registe cada pagamento quando o fizer. Prefere ver o saldo a descer? Defina o valor inicial como o que deve e o valor-alvo como {money:0}.',
      pace: [
        { label: 'Por mês', value: '{money:500}' },
        { label: 'Por semana', value: '{money:115}' },
        { label: 'Por dia', value: '{money:16}' },
      ],
      paceNote: 'Está a pagar mais do que o mínimo? Registe também o extra e veja a data de conclusão aproximar-se.',
      tips: [
        { title: 'Escolha um método', body: 'Pague primeiro o saldo mais pequeno para ter vitórias rápidas (o método bola de neve), ou a taxa de juro mais alta para pagar menos no total (o método avalanche).' },
        { title: 'Um contador por dívida', body: 'Acompanhe cada cartão ou crédito em separado e agrupe-os numa categoria para os ver todos juntos.' },
        { title: 'Registe os pagamentos no dia do ordenado', body: 'Um lembrete mensal no dia em que recebe mantém o hábito.' },
      ],
      variant: { title: 'Sem dívidas até uma data', body: 'Tem uma data em mente, como antes de uma mudança de casa ou de um casamento? Use-a como prazo e a app Progresso mostra quanto precisa de pagar por dia para lá chegar.' },
    },
    reading: {
      meta: {
        title: 'Objetivo de leitura: leia 24 livros em {year} | Progresso',
        description: 'Modelo de resolução de leitura: leia 24 livros em {year}, dois por mês. Registe cada livro, veja o seu ritmo e saiba se está a cumprir o objetivo de leitura.',
      },
      name: 'Ler mais livros',
      card: 'Ler 24 livros este ano',
      h1: 'Leia 24 livros em {year}',
      intro: 'Dois livros por mês dão 24 no fim do ano. Registe cada livro que terminar e veja se está adiantado no seu objetivo de leitura ou se precisa de acelerar.',
      setup: 'Adicione um contador com «Livros» como unidade, um valor-alvo de 24 e um prazo até {date:12-31}. Toque na ação rápida sempre que terminar um livro. Prefere contar páginas? Escolha antes «Páginas» como unidade.',
      pace: [
        { label: 'Por mês', value: '2 livros' },
        { label: 'Por semana', value: 'Cerca de 140 páginas' },
        { label: 'Por dia', value: 'Cerca de 20 páginas' },
      ],
      paceNote: 'Contas feitas para livros de cerca de 300 páginas.',
      tips: [
        { title: 'Leia todos os dias à mesma hora', body: 'Dez páginas ao pequeno-almoço ou antes de dormir dão um livro por mês.' },
        { title: 'Tenha o próximo livro à mão', body: 'Escolha a próxima leitura antes de acabar a atual, para não haver intervalos entre livros.' },
        { title: 'Os audiolivros contam', body: 'Ouvir também conta. Tal como um livro curto que ajude a retomar o hábito.' },
      ],
      variant: { title: 'Faça disto um hábito diário', body: 'Escolha «Páginas» como unidade, defina um valor-alvo de 20 e faça o contador reiniciar-se diariamente. Recomeça do zero todas as manhãs.' },
    },
    running: {
      meta: {
        title: 'Corra {distance:1000} em {year}: objetivo de corrida | Progresso',
        description: 'Modelo de resolução: corra {distance:1000} em {year}, cerca de {distance:19.2} por semana. Registe cada corrida, veja o seu ritmo e quando vai terminar.',
      },
      name: 'Correr mais',
      card: 'Correr {distance:1000} num ano',
      h1: 'Corra {distance:1000} em {year}',
      intro: '{distance:1000} num ano parece muito. Divididos, são cerca de {distance:19.2} por semana, ou três ou quatro corridas tranquilas. Veja como os acompanhar.',
      setup: 'Adicione um contador para a sua distância com um valor-alvo de {distance:1000} e um prazo até {date:12-31}. Registe cada corrida com uma ação rápida para a sua distância habitual, ou escreva o número exato.',
      pace: [
        { label: 'Por mês', value: '{distance:83.3}' },
        { label: 'Por semana', value: '{distance:19.2}' },
        { label: 'Por dia', value: '{distance:2.7}' },
      ],
      paceNote: 'A maioria das pessoas não corre todos os dias, por isso acompanhe o número semanal e deixe que a previsão lhe diga se está no bom caminho.',
      tips: [
        { title: 'Aumente aos poucos', body: 'Muitos treinadores aconselham a não aumentar a distância semanal mais de cerca de 10% de cada vez.' },
        { title: 'Decida o que conta', body: 'Caminhadas, trilhos e corridas na passadeira podem contar para um objetivo de distância. Decida à partida o que vai incluir.' },
        { title: 'Conte com as semanas fracas', body: 'Férias e constipações acontecem. Um pouco mais nas semanas boas dá-lhe margem para quando precisar de uma pausa.' },
      ],
      variant: { title: 'Conte corridas em vez de distância', body: 'Está a começar agora? Conte corridas, não quilómetros: escolha «Treinos» como unidade e um valor-alvo de 150, cerca de três por semana.' },
    },
    water: {
      meta: {
        title: 'Beber mais água: 8 copos por dia, todos os dias | Progresso',
        description: 'Modelo de resolução para beber mais água: 8 copos por dia, com um contador que recomeça todas as manhãs. Registe cada copo com um toque no widget ou na app.',
      },
      name: 'Beber mais água',
      card: '8 copos por dia, todos os dias',
      h1: 'Beba 8 copos de água por dia',
      intro: 'Beber mais água é uma resolução que se pode cumprir todos os santos dias. Um contador que se reinicia todas as manhãs dá-lhe um objetivo novo, e um toque regista cada copo.',
      setup: 'Adicione um contador com «Copos» como unidade e um valor-alvo de 8, e defina-o para se reiniciar diariamente. Com ações rápidas para um e dois copos e um widget no ecrã principal, registar é um só toque.',
      pace: [
        { label: 'Por dia', value: '8 copos' },
        { label: 'Por semana', value: '56 copos' },
        { label: 'Num ano', value: '{n:2920} copos' },
      ],
      paceNote: 'Oito copos é uma meta comum, não uma regra. A quantidade de que precisa depende de si, por isso escolha um número que lhe sirva.',
      tips: [
        { title: 'Tenha uma garrafa à vista', body: 'Uma garrafa cheia na secretária é o lembrete mais fácil que existe.' },
        { title: 'Associe-a ao que já faz', body: 'Um copo ao acordar, um a cada refeição e outro quando chega a casa já fazem quase todo o caminho.' },
        { title: 'Crie um lembrete', body: 'Um lembrete à tarde salva os dias em que se esquece.' },
      ],
      variant: { title: 'Conte garrafas em vez de copos', body: 'Bebe por uma garrafa? Crie a sua própria unidade, como Garrafas, e defina o valor-alvo como o número de garrafas que quer beber por dia.' },
    },
    weight: {
      meta: {
        title: 'Perder peso: perca {weight:15|7} em seis meses | Progresso',
        description: 'Modelo de resolução para perder peso: {weight:15|7} até {date:06-30} a um ritmo constante. Registe o seu peso e veja se está no bom caminho para o seu objetivo.',
      },
      name: 'Perder peso',
      card: 'Perder {weight:15|7} em seis meses',
      h1: 'Perca {weight:15|7} em seis meses',
      intro: 'Um objetivo de peso resulta melhor a um ritmo constante. Registe o seu peso uma vez por semana e a app Progresso mostra quanto já avançou e se está no bom caminho para a data que definiu.',
      setup: 'Defina o valor inicial como o seu peso de hoje e o valor-alvo como o peso que quer atingir. O valor-alvo é mais baixo, por isso o contador conta para baixo. Dê-lhe um prazo até {date:06-30} e registe cada pesagem com «Atualizar valor».',
      pace: [
        { label: 'Em seis meses', value: '{weight:15|7}' },
        { label: 'Por mês', value: '{weight:2.5|1.2}' },
        { label: 'Por semana', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Serviços de saúde como o NHS britânico e o CDC norte-americano recomendam um ritmo gradual de cerca de 0,5 a 1 kg por semana. Fale com o seu médico sobre o objetivo certo para si.',
      tips: [
        { title: 'Pese-se no mesmo dia todas as semanas', body: 'O peso sobe e desce de um dia para o outro. Uma pesagem por semana, à mesma hora do dia, mostra a tendência real.' },
        { title: 'Olhe para a tendência, não para o dia', body: 'O gráfico na página do contador mostra a direção que está a seguir, e isso importa mais do que qualquer registo isolado.' },
        { title: 'Acompanhe também os hábitos', body: 'Adicione contadores para os hábitos que levam até lá, como treinos por semana ou passos por dia.' },
      ],
      variant: { title: 'Acompanhe antes o que faz', body: 'Se a balança não motiva, acompanhe os seus hábitos: treinos por semana, passos por dia ou refeições feitas em casa por semana, cada um com o seu próprio reinício.' },
    },
    habits: {
      meta: {
        title: 'App de hábitos: treinar 3 vezes por semana em {year} | Progresso',
        description: 'Crie um hábito: treine três vezes por semana com um contador que recomeça a cada semana. Serve para qualquer hábito, da meditação ao piano.',
      },
      name: 'Criar um hábito',
      card: 'Treinar três vezes por semana',
      h1: 'Treine três vezes por semana',
      intro: 'Os hábitos constroem-se semana a semana. Um contador que se reinicia todas as semanas dá-lhe uma meta pequena e clara, e o histórico mostra cada semana em que a cumpriu.',
      setup: 'Adicione um contador com «Treinos» como unidade e um valor-alvo de 3, e defina-o para se reiniciar semanalmente. Com uma ação rápida que soma um, registar um treino é um só toque.',
      pace: [
        { label: 'Por semana', value: '3 treinos' },
        { label: 'Por mês', value: 'Cerca de 13 treinos' },
        { label: 'Num ano', value: '156 treinos' },
      ],
      paceNote: 'O total de cada semana fica no histórico do contador, por isso pode rever um ano inteiro de semanas.',
      tips: [
        { title: 'Comece mais pequeno do que pensa', body: 'Dois treinos por semana que nunca falha valem mais do que cinco que não consegue manter. Suba a meta quando se tornar fácil.' },
        { title: 'Marque-os na agenda', body: 'Escolha os dias e a hora, e crie um lembrete para eles.' },
        { title: 'Nunca falhe duas vezes', body: 'Falhar um treino é só um percalço. Faça o seguinte e o hábito continua no bom caminho.' },
      ],
      variant: { title: 'Qualquer hábito funciona da mesma maneira', body: 'Pratique um instrumento 150 minutos por semana, medite 10 minutos por dia ou estude um idioma 5 dias por semana. Escolha a unidade, a meta e de quanto em quanto tempo se reinicia.' },
    },
  },

  labels: {
    kicker: 'Modelo de resolução',
    setupTitle: 'Configure na app Progresso',
    paceTitle: 'O que é preciso',
    tipsTitle: 'Dicas para não desistir',
    moreTitle: 'Mais modelos de resoluções',
    guideLink: 'Como cumprir as suas resoluções',
  },

  // The app's own pt-PT strings; tracker names as its onboarding writes them.
  app: {
    addTracker: 'Adicionar contador',
    name: 'Nome',
    unit: 'Unidade',
    initialValue: 'Valor inicial',
    targetValue: 'Valor-alvo',
    dueDate: 'Prazo',
    start: 'Início',
    resets: 'Reinício',
    daily: 'Diário',
    weekly: 'Semanal',
    quickActions: 'Ações rápidas',
    addAmount: 'Adicionar {amount}',
    units: { books: 'Livros', glasses: 'Copos', workouts: 'Treinos', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Poupanças', debt: 'Dívida paga', books: 'Livros lidos', water: 'Água', workouts: 'Treinos' },
  },
};

export default content;
