// Metas de Ano Novo, Brazilian Portuguese. Voice ("você") and terms follow the
// app's TRANSLATION_GLOSSARY.md; the Add Tracker words are the app's own strings.
// "Avanço" stands in for generic progress so it never reads as the app's name.
// Search terms: metas de Ano Novo, metas para {year}, como cumprir metas, desafio
// 52 semanas, juntar dinheiro, desafio de leitura, perder peso, hábitos.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Metas de Ano Novo {year}: acompanhe e cumpra | Progresso',
      description: 'Transforme suas metas para {year} em objetivos que você enxerga: um valor, uma data limite e o ritmo para chegar lá. Modelos para economizar, ler, correr e mais.',
    },
    name: 'Metas de Ano Novo',
    h1: 'Metas de Ano Novo que duram o ano inteiro',
    intro: 'Dê a cada meta um número e uma data. O Progresso mostra quanto você já avançou, quanto falta fazer por dia e se você está no ritmo para terminar até {date:12-31}.',
    whyTitle: 'Por que as metas perdem o fôlego, e como acompanhar ajuda',
    whyBody: 'A maioria das metas não termina com uma decisão de desistir. Elas vão perdendo o fôlego, um dia perdido de cada vez, porque nada mostra que você está ficando para trás até parecer tarde demais para recuperar. Acompanhar coloca seu avanço na sua frente todos os dias.',
    benefits: [
      { title: 'Um número, não um desejo', body: '“Ler mais” vira 24 livros até {date:12-31}. Uma meta clara diz exatamente quando você chegou lá.' },
      { title: 'O ritmo de hoje', body: 'O Progresso calcula quanto você precisa por dia para terminar a tempo e atualiza isso a cada registro.' },
      { title: 'Sempre à vista', body: 'Widgets na Tela de Início e na Tela Bloqueada deixam suas metas onde você as vê todos os dias.' },
    ],
    templatesTitle: 'Modelos de metas',
    templatesIntro: 'Comece com uma meta pronta: os valores para colocar no Progresso e o que é preciso a cada mês, semana e dia.',
    stepsTitle: 'Prepare suas metas em três passos',
    steps: [
      { title: 'Escolha de uma a três metas', body: 'Menos metas recebem mais atenção. Comece pelas que mais importam para você neste ano.' },
      { title: 'Adicione um rastreador para cada uma', body: 'Dê a ele um valor da meta e {date:12-31} como data limite, ou uma meta diária ou semanal que recomeça sozinha.' },
      { title: 'Registre no dia a dia', body: 'Toque em uma ação rápida ou em um widget sempre que avançar, e confira seu ritmo uma vez por semana.' },
    ],
    guideKicker: 'Guia',
    guideTitle: 'Como cumprir suas metas de Ano Novo',
    guideBody: 'Oito hábitos, com base em pesquisas, que ajudam suas metas a durar além de janeiro.',
    guideLink: 'Ler o guia',
    faqTitle: 'Perguntas',
    faq: [
      { q: 'Como acompanho minhas metas de Ano Novo?', a: 'Adicione um rastreador no Progresso para cada meta. Dê a ele um valor da meta, como 24 livros ou {money:5000}, e uma data limite no fim do ano. Registre cada avanço, e o Progresso mostra quanto você já fez e quanto falta por dia.' },
      { q: 'O que é uma boa meta de Ano Novo?', a: 'Uma que você consiga medir. Em vez de “economizar mais”, escolha um valor e uma data. Um grande estudo sobre metas de Ano Novo também mostrou que metas de começar algo funcionam melhor do que metas de parar algo. “Caminhar todos os dias” funciona melhor do que “ficar menos tempo sentado”.' },
      { q: 'E se eu ficar para trás?', a: 'Continue. Seu ritmo diário é atualizado a cada registro, então você sempre sabe o que precisa para recuperar. Se a meta não combina mais com o seu ano, mude o valor ou adie a data limite. Uma meta menor cumprida vale mais do que uma grande abandonada.' },
      { q: 'Posso acompanhar uma meta que se repete todo dia ou toda semana?', a: 'Sim. Faça o rastreador reiniciar todo dia, toda semana ou todo mês, como 8 copos de água por dia ou 3 treinos por semana. Ele recomeça sozinho e guarda cada período anterior no histórico.' },
      { q: 'Preciso começar em {date:01-01}?', a: 'Não. Um rastreador pode começar em qualquer dia, e o ritmo é calculado com os dias que faltam. Começar no meio de janeiro, ou em março, funciona do mesmo jeito.' },
    ],
    ctaTitle: 'Comece suas metas para {year}',
    ctaBody: 'Progresso para iPhone, iPad e Mac.',
  },

  guide: {
    meta: {
      title: 'Como cumprir suas metas de Ano Novo em {year} | Progresso',
      description: 'Oito dicas com base em pesquisas para cumprir suas metas de Ano Novo depois de janeiro: torne-as mensuráveis, calcule o ritmo e acompanhe seu avanço.',
    },
    name: 'Como cumprir',
    h1: 'Como cumprir suas metas de Ano Novo',
    intro: 'Em um grande estudo, 55% das pessoas que fizeram metas de Ano Novo disseram tê-las cumprido um ano depois. Estes oito hábitos ajudam você a estar entre elas.',
    sections: [
      {
        title: 'Tenha menos metas',
        body: ['Cada meta disputa o mesmo tempo e a mesma força de vontade. Escolha de uma a três que realmente importam neste ano e dê toda a sua atenção a elas. Você pode adicionar outras quando as primeiras já tiverem virado hábito.'],
      },
      {
        title: 'Comece algo em vez de parar algo',
        body: ['Em um estudo com mais de 1.000 pessoas, quem tinha metas de começar algo teve mais sucesso depois de um ano do que quem tentava parar algo: 59% contra 47% ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). “Caminhar todos os dias” funciona melhor do que “ficar menos tempo sentado”.'],
      },
      {
        title: 'Transforme em um número e uma data',
        body: ['“Entrar em forma” é um desejo. “150 treinos até {date:12-31}” é uma meta que dá para conferir. O número diz quando você chegou lá, e a data diz em que ritmo seguir.'],
      },
      {
        title: 'Calcule o ritmo',
        body: ['Divida a meta pelas semanas ou dias que você tem. Juntar {money:5000} em um ano dá cerca de {money:96} por semana, e ler 24 livros dá cerca de 20 páginas por dia. Um número diário ou semanal é muito mais fácil de cumprir do que um anual. O Progresso faz essa conta para você e a atualiza a cada registro.'],
      },
      {
        title: 'Acompanhe seu avanço',
        body: ['Uma revisão de 138 estudos mostrou que as pessoas que acompanhavam seu avanço tinham mais chances de atingir suas metas, e que o efeito era maior quando elas anotavam ou compartilhavam esse avanço ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Registre cada avanço na hora, enquanto ele está fresco.'],
      },
      {
        title: 'Planeje quando e onde',
        body: ['Decida exatamente quando você vai agir: “Depois do jantar, vou ler por 20 minutos.” Uma revisão de 94 estudos mostrou que esses planos do tipo “se… então” têm um efeito de moderado a grande para atingir metas ([Gollwitzer e Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Um lembrete nesse horário também ajuda.'],
      },
      {
        title: 'Deixe à vista',
        body: ['O que os olhos não veem, a gente esquece. Coloque seus rastreadores em um widget na Tela de Início ou na Tela Bloqueada para ver como está indo toda vez que pegar o celular.'],
      },
      {
        title: 'Conte com deslizes e planeje a volta',
        body: ['Todo mundo perde um dia. O que importa é o que vem depois: tente nunca falhar dois dias seguidos. Se ficar para trás, seu ritmo mostra exatamente o que é preciso para recuperar. E se a meta não combina mais com a sua vida, mude o valor ou a data em vez de desistir.'],
      },
    ],
    templatesTitle: 'Comece com um modelo',
  },

  templates: {
    savings: {
      meta: {
        title: 'Meta de economia: junte {money:5000} em {year} | Progresso',
        description: 'Modelo de meta de economia: junte {money:5000} em {year}, cerca de {money:96} por semana. Veja o plano, configure no Progresso e veja suas economias crescerem.',
      },
      name: 'Economizar dinheiro',
      card: 'Juntar {money:5000} até o fim do ano',
      h1: 'Junte {money:5000} em {year}',
      intro: 'Uma meta de economia é uma das mais fáceis de acompanhar, porque cada depósito é um número. Veja como configurar e o que é preciso a cada mês, semana e dia.',
      setup: 'Adicione um rastreador na sua moeda com {money:5000} como valor da meta e {date:12-31} como data limite. O Progresso mostra quanto você precisa guardar por dia para chegar lá, e duas ações rápidas registram um depósito com um toque.',
      pace: [
        { label: 'Por mês', value: '{money:417}' },
        { label: 'Por semana', value: '{money:96}' },
        { label: 'Por dia', value: '{money:14}' },
      ],
      paceNote: 'Vai começar depois de {date:01-01}? O Progresso calcula o ritmo com os dias que faltam.',
      tips: [
        { title: 'Pague-se primeiro', body: 'Programe uma transferência automática no dia do pagamento e registre no Progresso no mesmo dia.' },
        { title: 'Registre as pequenas vitórias', body: 'O dinheiro que sobrou porque você evitou uma compra por impulso conta. Guarde e registre.' },
        { title: 'Dê o nome do motivo', body: 'Chame o rastreador pelo objetivo, como Reserva de emergência ou Viagem de férias. Uma meta com propósito é mais fácil de manter.' },
      ],
      variant: { title: 'Experimente o desafio das 52 semanas', body: 'Guarde {money:1} na primeira semana, {money:2} na segunda e assim por diante, até {money:52} na semana 52. Defina o valor da meta como o total, {money:1378}, e registre o valor de cada semana ao guardar.' },
    },
    debt: {
      meta: {
        title: 'Controle de dívidas: quite {money:6000} em {year} | Progresso',
        description: 'Modelo de meta para quitar dívidas: pague {money:6000} em {year}, {money:500} por mês. Registre cada pagamento e veja o dia em que você vai ficar livre das dívidas.',
      },
      name: 'Quitar dívidas',
      card: 'Quitar {money:6000} de dívidas em um ano',
      h1: 'Quite {money:6000} de dívidas em {year}',
      intro: 'Ver um saldo diminuir é uma das maiores motivações que existem. Acompanhe o que você já pagou, e cada pagamento faz você avançar.',
      setup: 'Adicione um rastreador que conte de {money:0} até o valor que você quer quitar, com {date:12-31} como data limite, e registre cada pagamento quando fizer. Prefere ver o saldo cair? Defina o valor inicial como o que você deve e o valor da meta como {money:0}.',
      pace: [
        { label: 'Por mês', value: '{money:500}' },
        { label: 'Por semana', value: '{money:115}' },
        { label: 'Por dia', value: '{money:16}' },
      ],
      paceNote: 'Pagando mais do que o mínimo? Registre o extra também e veja a data de término chegar mais perto.',
      tips: [
        { title: 'Escolha um método', body: 'Quite primeiro o menor saldo para ter vitórias rápidas (o método bola de neve), ou a maior taxa de juros para pagar menos no total (o método avalanche).' },
        { title: 'Um rastreador por dívida', body: 'Acompanhe cada cartão ou empréstimo separadamente e agrupe todos em uma categoria para vê-los juntos.' },
        { title: 'Registre os pagamentos no dia do pagamento', body: 'Um lembrete mensal no dia em que você recebe mantém o hábito.' },
      ],
      variant: { title: 'Sem dívidas até uma data', body: 'Tem uma data em mente, como antes de uma mudança ou de um casamento? Use como data limite, e o Progresso mostra quanto você precisa pagar por dia para chegar lá.' },
    },
    reading: {
      meta: {
        title: 'Meta de leitura: leia 24 livros em {year} | Progresso',
        description: 'Modelo de meta de leitura: leia 24 livros em {year}, dois por mês. Registre cada livro, veja seu ritmo e saiba se você está em dia com seu desafio de leitura.',
      },
      name: 'Ler mais livros',
      card: 'Ler 24 livros neste ano',
      h1: 'Leia 24 livros em {year}',
      intro: 'Dois livros por mês somam 24 no fim do ano. Registre cada livro que terminar e veja se você está adiantado na sua meta de leitura ou se precisa acelerar.',
      setup: 'Adicione um rastreador com Livros como unidade, 24 como valor da meta e {date:12-31} como data limite. Toque na ação rápida sempre que terminar um livro. Prefere contar páginas? Escolha Páginas como unidade.',
      pace: [
        { label: 'Por mês', value: '2 livros' },
        { label: 'Por semana', value: 'Cerca de 140 páginas' },
        { label: 'Por dia', value: 'Cerca de 20 páginas' },
      ],
      paceNote: 'As páginas consideram livros de cerca de 300 páginas.',
      tips: [
        { title: 'Leia todo dia no mesmo horário', body: 'Dez páginas com o café da manhã ou antes de dormir somam um livro por mês.' },
        { title: 'Deixe o próximo livro pronto', body: 'Escolha a próxima leitura antes de terminar a atual, para não ficar sem livro entre um e outro.' },
        { title: 'Audiolivros contam', body: 'Ouvir conta. Um livro curto que traz você de volta ao hábito também.' },
      ],
      variant: { title: 'Transforme em hábito diário', body: 'Escolha Páginas como unidade, 20 como valor da meta e faça o rastreador reiniciar todo dia. Ele recomeça toda manhã.' },
    },
    running: {
      meta: {
        title: 'Corra {distance:1000} em {year}: meta de corrida | Progresso',
        description: 'Modelo de meta de corrida: {distance:1000} em {year}, cerca de {distance:19.2} por semana. Registre cada corrida, veja seu ritmo e quando vai chegar lá.',
      },
      name: 'Correr mais',
      card: 'Correr {distance:1000} em um ano',
      h1: 'Corra {distance:1000} em {year}',
      intro: '{distance:1000} em um ano parece muito. Dividido, dá cerca de {distance:19.2} por semana, ou três ou quatro corridas leves. Veja como acompanhar.',
      setup: 'Adicione um rastreador para a sua distância com {distance:1000} como valor da meta e {date:12-31} como data limite. Registre cada corrida com uma ação rápida da sua distância de sempre, ou digite o número exato.',
      pace: [
        { label: 'Por mês', value: '{distance:83.3}' },
        { label: 'Por semana', value: '{distance:19.2}' },
        { label: 'Por dia', value: '{distance:2.7}' },
      ],
      paceNote: 'Quase ninguém corre todo dia, então fique de olho no número da semana e deixe a previsão dizer se você está no ritmo.',
      tips: [
        { title: 'Aumente aos poucos', body: 'Muitos treinadores recomendam não aumentar a distância semanal em mais de cerca de 10% de uma vez.' },
        { title: 'Decida o que conta', body: 'Caminhadas, trilhas e corridas na esteira podem contar para uma meta de distância. Decida desde o início o que vai incluir.' },
        { title: 'Planeje as semanas fracas', body: 'Férias e resfriados acontecem. Um pouco a mais nas semanas boas deixa você adiantado quando precisar de uma pausa.' },
      ],
      variant: { title: 'Conte corridas em vez de distância', body: 'Está começando agora? Conte corridas, não quilômetros: escolha Treinos como unidade e 150 como valor da meta, cerca de três por semana.' },
    },
    water: {
      meta: {
        title: 'Controle de água: beba 8 copos por dia | Progresso',
        description: 'Modelo de meta para beber mais água: 8 copos por dia, com um rastreador que recomeça toda manhã. Registre cada copo com um toque no widget ou no app.',
      },
      name: 'Beber mais água',
      card: '8 copos por dia, todo dia',
      h1: 'Beba 8 copos de água por dia',
      intro: 'Beber mais água é uma meta que você pode cumprir todo santo dia. Um rastreador que reinicia toda manhã dá uma meta nova, e um toque registra cada copo.',
      setup: 'Adicione um rastreador com Copos como unidade e 8 como valor da meta, e faça ele reiniciar todo dia. Com ações rápidas para um e dois copos e um widget na Tela de Início, registrar leva um toque.',
      pace: [
        { label: 'Por dia', value: '8 copos' },
        { label: 'Por semana', value: '56 copos' },
        { label: 'Em um ano', value: '{n:2920} copos' },
      ],
      paceNote: 'Oito copos é uma meta comum, não uma regra. Quanto você precisa depende de você, então escolha o número que funciona para você.',
      tips: [
        { title: 'Deixe uma garrafa à vista', body: 'Uma garrafa cheia na mesa é o lembrete mais fácil que existe.' },
        { title: 'Ligue a hábitos que você já tem', body: 'Um copo ao acordar, um em cada refeição e um ao chegar em casa já levam você quase lá.' },
        { title: 'Crie um lembrete', body: 'Um lembrete à tarde salva os dias em que você esquece.' },
      ],
      variant: { title: 'Conte garrafas em vez de copos', body: 'Bebe na garrafa? Crie sua própria unidade, como Garrafas, e defina o valor da meta como quantas você quer beber por dia.' },
    },
    weight: {
      meta: {
        title: 'Controle de peso: perca {weight:15|7} em seis meses | Progresso',
        description: 'Modelo de meta para perder peso: {weight:15|7} até {date:06-30} em um ritmo constante. Registre seu peso e veja se você está no caminho certo para a sua meta.',
      },
      name: 'Perder peso',
      card: 'Perder {weight:15|7} em seis meses',
      h1: 'Perca {weight:15|7} em seis meses',
      intro: 'Uma meta de peso funciona melhor em um ritmo constante. Registre seu peso uma vez por semana, e o Progresso mostra quanto você já avançou e se vai chegar à sua data.',
      setup: 'Defina o valor inicial como seu peso de hoje e o valor da meta como o peso que você quer atingir. A meta é menor, então o rastreador faz uma contagem regressiva. Use {date:06-30} como data limite e registre cada pesagem com “Atualizar valor”.',
      pace: [
        { label: 'Em seis meses', value: '{weight:15|7}' },
        { label: 'Por mês', value: '{weight:2.5|1.2}' },
        { label: 'Por semana', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Serviços de saúde como o NHS britânico e o CDC americano recomendam um ritmo gradual de cerca de 0,5 a 1 kg por semana. Converse com seu médico sobre a meta certa para você.',
      tips: [
        { title: 'Pese-se no mesmo dia toda semana', body: 'O peso sobe e desce de um dia para o outro. Uma pesagem por semana, no mesmo horário, mostra a tendência real.' },
        { title: 'Olhe a tendência, não o dia', body: 'O gráfico na página do rastreador mostra para onde você está indo, e isso importa mais do que qualquer registro isolado.' },
        { title: 'Acompanhe os hábitos também', body: 'Adicione rastreadores para o que leva você até lá, como treinos por semana ou passos por dia.' },
      ],
      variant: { title: 'Acompanhe o que você faz', body: 'Se a balança não motiva, acompanhe seus hábitos: treinos por semana, passos por dia ou refeições feitas em casa por semana, cada um com seu próprio reinício.' },
    },
    habits: {
      meta: {
        title: 'Contador de hábitos: treine 3 vezes por semana | Progresso',
        description: 'Modelo de meta para criar um hábito: treine três vezes por semana com um rastreador que recomeça toda semana. Funciona para qualquer hábito, de meditação a piano.',
      },
      name: 'Criar um hábito',
      card: 'Treinar três vezes por semana',
      h1: 'Treine três vezes por semana',
      intro: 'Hábitos se constroem semana a semana. Um rastreador que reinicia toda semana dá uma meta pequena e clara, e o histórico mostra cada semana em que você conseguiu.',
      setup: 'Adicione um rastreador com Treinos como unidade e 3 como valor da meta, e faça ele reiniciar toda semana. Com uma ação rápida que adiciona um, registrar um treino leva um toque.',
      pace: [
        { label: 'Por semana', value: '3 treinos' },
        { label: 'Por mês', value: 'Cerca de 13 treinos' },
        { label: 'Em um ano', value: '156 treinos' },
      ],
      paceNote: 'O total de cada semana fica no histórico do rastreador, então você pode rever um ano inteiro de semanas.',
      tips: [
        { title: 'Comece menor do que imagina', body: 'Dois treinos por semana que você nunca perde valem mais do que cinco que você não consegue manter. Aumente a meta quando ficar fácil.' },
        { title: 'Coloque na agenda', body: 'Escolha os dias e o horário, e crie um lembrete para eles.' },
        { title: 'Nunca falhe duas vezes', body: 'Perder um treino é um deslize. Faça o próximo, e o hábito continua no caminho.' },
      ],
      variant: { title: 'Qualquer hábito funciona assim', body: 'Pratique um instrumento 150 minutos por semana, medite 10 minutos por dia ou estude um idioma 5 dias por semana. Escolha a unidade, a meta e de quanto em quanto tempo ela reinicia.' },
    },
  },

  labels: {
    kicker: 'Modelo de meta',
    setupTitle: 'Configure no Progresso',
    paceTitle: 'O que é preciso',
    tipsTitle: 'Dicas para manter',
    moreTitle: 'Mais modelos de metas',
    guideLink: 'Como cumprir suas metas',
  },

  app: {
    addTracker: 'Adicionar rastreador',
    name: 'Nome',
    unit: 'Unidade',
    initialValue: 'Valor inicial',
    targetValue: 'Valor da meta',
    dueDate: 'Data limite',
    start: 'Início',
    resets: 'Reinício',
    daily: 'Diário',
    weekly: 'Semanal',
    quickActions: 'Ações rápidas',
    addAmount: 'Adicionar {amount}',
    units: { books: 'Livros', glasses: 'Copos', workouts: 'Treinos', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Economias', debt: 'Dívida quitada', books: 'Livros lidos', water: 'Água', workouts: 'Treinos' },
  },
};

export default content;
