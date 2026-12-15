// Calculadoras gratuitas, European Portuguese. Formal address without "você",
// as on the rest of the pt-PT site; the app's name and tracker words («a app
// Progresso», contador) follow its pt-PT glossary, as in the other pt-PT files.
// Savings rates are quoted as TANB, as Portuguese banks do. Search terms:
// calculadora de poupança, quanto poupar por mês, método bola de neve, método
// avalanche, objetivo de leitura, quanta água beber por dia, peso ideal.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Calculadoras gratuitas: poupança, dívidas e mais | Progresso',
      description: 'Calculadoras gratuitas para os seus objetivos: quanto poupar, quando fica sem dívidas, páginas por dia, quilómetros por semana, água por dia e peso ideal.',
    },
    name: 'Calculadoras',
    h1: 'Calculadoras gratuitas para os seus objetivos',
    intro: 'Transforme um objetivo num plano. Cada calculadora mostra o que é preciso por mês, semana ou dia, e como acompanhar tudo na app Progresso.',
    resolutionsTitle: 'A planear as resoluções de Ano Novo?',
    resolutionsBody: 'Cada calculadora tem um modelo de resolução correspondente, com os valores a introduzir na app Progresso e dicas para não desistir.',
    resolutionsLink: 'Ver os modelos de resoluções',
    ctaTitle: 'Atinja os seus objetivos com a app Progresso',
    ctaBody: 'A app Progresso para iPhone, iPad e Mac.',
  },

  fromResolutions: {
    title: 'Faça as suas próprias contas',
    body: 'Calculadoras gratuitas para poupar, pagar dívidas, ler, correr, beber água e chegar ao peso ideal.',
  },

  savings: {
    meta: {
      title: 'Calculadora de poupança: quanto poupar por mês | Progresso',
      description: 'Calcule quanto poupar por mês, semana e dia para atingir o seu objetivo de poupança até uma data, com ou sem juros. Depois, acompanhe-o na app Progresso.',
    },
    name: 'Calculadora de poupança',
    card: 'Quanto poupar por mês para atingir um objetivo até uma data',
    h1: 'Calculadora de poupança',
    intro: 'Introduza quanto quer poupar e quando precisa do dinheiro. Veja o que é preciso por mês, semana e dia, e crie um contador para lá chegar.',
    templateCta: 'Calcule o seu próprio plano de poupança com a calculadora',
    trackBody: 'Adicione um contador com estes valores. A app Progresso mostra quanto pôr de parte por dia, atualiza esse valor sempre que regista um depósito e diz-lhe se está no bom caminho.',
    howTitle: 'Como funciona a calculadora',
    how: [
      'Pega no que falta poupar, ou seja, o seu objetivo menos o que já poupou, e distribui-o pelo tempo que falta até à data do objetivo. Poupar {money:5000} de {date:01-01} a {date:12-31} dá cerca de {money:417} por mês, {money:96} por semana ou {money:14} por dia.',
      'Se indicar uma taxa de juro, a calculadora assume que os juros são pagos todos os meses e ficam na conta, por isso precisa de pôr de parte um pouco menos. Os valores são arredondados para cima, para terminar a tempo.',
    ],
    faq: [
      { q: 'Quanto devo poupar por mês?', a: 'Pegue no seu objetivo, subtraia o que já poupou e divida pelos meses que faltam. A calculadora faz isto por si e mostra também os valores por semana e por dia, que podem parecer mais fáceis de gerir.' },
      { q: 'Como poupar {money:5000} num ano?', a: 'Ponha de parte cerca de {money:417} por mês, {money:96} por semana ou {money:14} por dia. Uma transferência automática no dia do ordenado faz da poupança um hábito, e um contador na app Progresso mostra se está adiantado ou atrasado.' },
      { q: 'E se começar mais tarde ou falhar um mês?', a: 'Altere a data de início e a calculadora calcula o novo valor a partir do tempo que falta. Na app Progresso, o ritmo diário atualiza-se sempre que regista, por isso sabe sempre o que é preciso para recuperar.' },
    ],
    fields: {
      goal: 'Objetivo de poupança',
      saved: 'Já poupado',
      rate: 'Taxa de juro',
      rateHint: 'A taxa anual (TANB) da sua conta poupança ou depósito.',
    },
    out: {
      label: 'Poupe por mês',
      sentence: 'Poupe {month} por mês, a partir de {start}, para chegar a {goal} até {due}.',
      interest: 'Juros ganhos',
      done: 'Já poupou {goal}. Que tal um objetivo maior?',
    },
  },

  debt: {
    meta: {
      title: 'Calculadora de dívidas: bola de neve ou avalanche | Progresso',
      description: 'Compare os métodos bola de neve e avalanche: veja quando fica sem dívidas, quanto vai pagar de juros e que dívida deve pagar primeiro.',
    },
    name: 'Calculadora de dívidas',
    card: 'Bola de neve ou avalanche: quando fica sem dívidas',
    h1: 'Calculadora de dívidas: bola de neve ou avalanche',
    intro: 'Indique as suas dívidas e quanto pode pagar por mês. Veja quando fica sem dívidas com cada método, quanto vai pagar de juros e que dívida atacar primeiro.',
    templateCta: 'Compare a bola de neve e a avalanche na calculadora de dívidas',
    trackBody: 'Adicione um contador com estes valores e registe cada pagamento quando o fizer. A app Progresso mostra quanto já avançou e se está no bom caminho para a data em que fica sem dívidas. Prefere acompanhar cada dívida em separado? Adicione um contador por dívida e agrupe-os numa categoria.',
    howTitle: 'Bola de neve ou avalanche?',
    how: [
      'Os dois métodos pagam o mínimo de cada dívida e põem o resto do seu orçamento mensal numa dívida de cada vez. Quando essa dívida fica paga, a prestação dela passa para a seguinte, por isso paga o mesmo valor todos os meses até ficar sem dívidas.',
      'O método bola de neve paga primeiro o saldo mais pequeno. Livra-se mais cedo da primeira dívida, e essas vitórias rápidas ajudam muita gente a continuar. O método avalanche paga primeiro a taxa de juro mais alta, por isso paga menos juros no total.',
      'A calculadora soma os juros de cada dívida todos os meses e parte do princípio de que não pede mais dinheiro emprestado. Os valores exatos do seu banco podem ser ligeiramente diferentes.',
    ],
    faq: [
      { q: 'O que é o método bola de neve?', a: 'Paga o mínimo de cada dívida e põe todo o dinheiro extra no saldo mais pequeno. Quando esse fica pago, a prestação passa para o seguinte mais pequeno, e os seus pagamentos crescem como uma bola de neve.' },
      { q: 'O que é o método avalanche?', a: 'Paga o mínimo de cada dívida e põe todo o dinheiro extra na dívida com a taxa de juro mais alta. É o método que custa menos em juros, porque a dívida mais cara é paga primeiro.' },
      { q: 'Qual é o melhor método?', a: 'O método avalanche custa o mesmo ou menos em juros. O método bola de neve dá vitórias mais rápidas. O melhor método é aquele que vai conseguir manter: se a diferença nos juros for pequena, as primeiras vitórias podem compensar.' },
    ],
    fields: {
      debts: 'As suas dívidas',
      name: 'Nome',
      balance: 'Saldo',
      rate: 'Taxa de juro',
      minimum: 'Pagamento mínimo',
      samples: ['Cartão de crédito', 'Crédito automóvel', 'Crédito pessoal'],
      newName: 'Dívida {n}',
      add: 'Adicionar dívida',
      remove: 'Remover {name}',
      extra: 'Pagamento extra por mês',
      extraHint: 'Além dos pagamentos mínimos.',
    },
    out: {
      budget: 'Paga {amount} por mês no total.',
      snowball: 'Bola de neve',
      snowballHint: 'Saldo mais pequeno primeiro',
      avalanche: 'Avalanche',
      avalancheHint: 'Taxa de juro mais alta primeiro',
      debtFree: 'Sem dívidas',
      time: 'Tempo',
      interest: 'Total de juros',
      first: 'Primeira dívida paga',
      order: 'Ordem',
      saves: 'O método avalanche poupa-lhe {amount} em juros.',
      sooner: 'O método bola de neve paga a primeira dívida {time} mais cedo.',
      same: 'Os dois métodos pagam estas dívidas pela mesma ordem, por isso o resultado é igual.',
      never: 'Estes pagamentos não cobrem os juros, por isso o saldo continua a crescer. Aumente o pagamento extra ou os pagamentos mínimos.',
      tooLong: 'Com estes pagamentos, demoraria mais de 50 anos. Experimente um pagamento extra maior.',
      incomplete: 'Introduza um saldo, uma taxa de juro e um pagamento mínimo para cada dívida.',
    },
  },

  reading: {
    meta: {
      title: 'Objetivo de leitura: quantas páginas por dia? | Progresso',
      description: 'Descubra quantas páginas por dia precisa de ler para atingir o seu objetivo de leitura, seja de 12, 24 ou 52 livros este ano, e quanto tempo isso leva.',
    },
    name: 'Calculadora de leitura',
    card: 'Páginas por dia para atingir o seu objetivo de livros',
    h1: 'Calculadora de objetivo de leitura',
    intro: 'Introduza quantos livros quer ler e até quando. Veja quantas páginas por dia são precisas, quanto tempo isso leva e de quanto em quanto tempo termina um livro.',
    templateCta: 'Calcule as suas páginas por dia com a calculadora de leitura',
    trackBody: 'Adicione um contador com estes valores e toque na ação rápida sempre que terminar um livro. A app Progresso mostra se está adiantado no seu objetivo de leitura ou se precisa de acelerar.',
    howTitle: 'Como funciona a calculadora',
    how: [
      'Multiplica os livros que faltam pela sua extensão média e divide as páginas pelos dias até à data do objetivo. Ler 24 livros de 300 páginas num ano são {n:7200} páginas, ou cerca de 20 páginas por dia.',
      'O tempo de leitura vem da sua velocidade de leitura. 40 páginas por hora é um ritmo descontraído para um romance comum; cronometre dez minutos de leitura para descobrir o seu.',
    ],
    faq: [
      { q: 'Quantas páginas por dia para ler 52 livros por ano?', a: 'Cerca de 43 páginas por dia, se os seus livros tiverem 300 páginas em média. A 40 páginas por hora, é pouco mais de uma hora por dia.' },
      { q: 'Quantos livros consigo ler num ano?', a: 'Ler 20 páginas por dia dá cerca de 24 livros de 300 páginas por ano. Dez páginas por dia dão cerca de 12 livros.' },
      { q: 'Os audiolivros contam?', a: 'O objetivo é seu, por isso a decisão também é sua. Muitos leitores contam-nos. Registe-os no mesmo contador ou adicione um segundo para os livros que ouve.' },
    ],
    fields: {
      books: 'Livros a ler',
      pages: 'Páginas por livro',
      read: 'Livros já lidos',
      speed: 'Velocidade de leitura',
      speedHint: 'Páginas por hora.',
    },
    out: {
      label: 'Leia por dia',
      sentence: 'Leia {pages} por dia para terminar {books} até {due}.',
      minutes: 'Tempo de leitura por dia',
      month: 'Livros por mês',
      everyBook: 'Um livro a cada',
      done: 'Já leu {books}. Que tal um objetivo maior?',
    },
  },

  running: {
    meta: {
      title: 'Calculadora de corrida: quilómetros por semana | Progresso',
      description: 'Transforme um objetivo anual de corrida, como {distance:1000}, numa distância por semana e por corrida, com um plano para lá chegar em segurança.',
    },
    name: 'Calculadora de corrida',
    card: 'Distância por semana para um objetivo anual de corrida',
    h1: 'Calculadora de objetivo de corrida',
    intro: 'Introduza o seu objetivo de distância e quantas vezes corre. Veja quanto correr por semana e por corrida, e como aumentar até lá.',
    templateCta: 'Planeie a sua distância semanal com a calculadora de corrida',
    trackBody: 'Adicione um contador com estes valores e registe cada corrida com uma ação rápida. A app Progresso mostra o seu ritmo e se está no bom caminho para terminar a tempo.',
    howTitle: 'Como funciona a calculadora',
    how: [
      'Divide a distância que falta pelas semanas até à data do objetivo e depois pelas corridas que faz por semana. Correr {distance:1000} num ano são cerca de {distance:19.2} por semana, ou {distance:6.4} por corrida com três corridas por semana.',
      'Corre menos do que isso neste momento? Introduza a sua distância semanal atual para ter um plano de progressão. Muitos treinadores aconselham a não aumentar mais de cerca de 10% por semana, por isso o plano sobe a esse ritmo e depois mantém uma distância semanal estável que ainda permite chegar ao objetivo a tempo.',
    ],
    faq: [
      { q: 'Quanto é preciso correr por semana para fazer {distance:1000} por ano?', a: 'Cerca de {distance:19.2} por semana, ou {distance:2.7} por dia. Três corridas por semana de cerca de {distance:6.4} cada chegam.' },
      { q: 'A que ritmo devo aumentar a distância semanal?', a: 'Uma regra comum é não aumentar mais de cerca de 10% por semana, com uma semana mais leve de tantas em tantas semanas. Aumente devagar e ouça o seu corpo.' },
      { q: 'As caminhadas contam para um objetivo de corrida?', a: 'O objetivo é seu, por isso a decisão também é sua. Caminhadas, trilhos e corridas na passadeira podem contar. Decida à partida o que vai incluir e registe tudo no mesmo contador.' },
    ],
    fields: {
      goal: 'Objetivo de distância',
      done: 'Já corrido',
      runs: 'Corridas por semana',
      now: 'Quanto corre por semana atualmente',
      nowHint: 'Para um plano que aumenta aos poucos até ao seu objetivo.',
    },
    out: {
      label: 'Corra por semana',
      sentence: 'Corra {week} por semana para fazer {goal} até {due}.',
      perRun: 'Por corrida',
      ramp: 'Corre {now} por semana neste momento? Aumente cerca de 10% por semana e chega a {target} por semana a {date}. Mantenha esse valor e termina a tempo.',
      rampTooShort: 'Se aumentar 10% por semana a partir de {now}, não chega lá até {due}. Experimente uma data mais tardia ou uma distância mais curta.',
      already: 'Com {now} por semana, já corre o suficiente para terminar a tempo.',
      done: 'Já correu {goal}. Que tal um objetivo maior?',
    },
    tracker: { mile: 'Milhas corridas', kilometer: 'Quilómetros corridos' },
  },

  water: {
    meta: {
      title: 'Calculadora de água: quanta água beber por dia | Progresso',
      description: 'Calcule quanta água beber por dia de acordo com o seu peso e o exercício que faz, e quantos copos isso dá. Depois, acompanhe tudo na app Progresso.',
    },
    name: 'Calculadora de água',
    card: 'Quanta água beber por dia',
    h1: 'Quanta água devo beber por dia?',
    intro: 'Introduza o seu peso e quanto exercício faz. Veja aproximadamente quanta água deve beber por dia e quantos copos isso dá.',
    templateCta: 'Descubra a sua meta diária com a calculadora de água',
    trackBody: 'Adicione um contador com estes valores. Recomeça do zero todas as manhãs, e uma ação rápida ou um widget regista cada copo com um toque.',
    howTitle: 'Como funciona a calculadora',
    how: [
      'Parte de uma regra prática comum: cerca de 33 ml de água por cada quilo de peso. Soma {volume:12|350} por cada 30 minutos de exercício e {volume:17|500} se estiver calor ou se transpirar muito.',
      'Para comparação, as [Academias Nacionais dos EUA](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) estimam as necessidades totais de água em cerca de {volume:91|2700} por dia para as mulheres e {volume:125|3700} para os homens, das quais cerca de 80% vêm de bebidas e o resto dos alimentos.',
      'É uma estimativa para adultos saudáveis, não um conselho médico. Para a maioria das pessoas, a sede é um bom guia. Se tem uma doença cardíaca ou renal, ou está grávida ou a amamentar, pergunte ao seu médico qual é a quantidade certa para si.',
    ],
    faq: [
      { q: 'Quanta água devo beber por dia?', a: 'Depende do seu tamanho, do seu nível de atividade e do tempo que faz. Uma estimativa comum é cerca de 33 ml por quilo de peso: cerca de {volume:80|2300} para quem pesa {weight:160|70}, e mais quando faz exercício.' },
      { q: 'O café e o chá contam?', a: 'Sim. Água, leite, chá e café contam para os líquidos de que precisa, tal como a água dos alimentos, como a fruta, os legumes e a sopa.' },
      { q: 'Como posso beber mais água?', a: 'Tenha uma garrafa à vista, beba um copo a cada refeição e registe cada um na app Progresso. Ver quantos copos faltam no dia é um incentivo para beber o seguinte.' },
    ],
    fields: {
      weight: 'O seu peso',
      exercise: 'Exercício por dia',
      exerciseHint: 'Em minutos.',
      hot: 'Vivo num sítio quente ou transpiro muito',
      glass: 'Tamanho do copo',
    },
    out: {
      label: 'Beba por dia',
      sentence: 'Procure beber cerca de {total} por dia: {glasses} de {size}.',
      base: 'Pelo seu peso',
      exercise: 'Pelo exercício',
      hot: 'Pelo calor',
      glasses: 'Copos por dia',
      note: 'Uma estimativa para adultos saudáveis. Os alimentos também dão água, e a sede é um bom guia.',
    },
  },

  weight: {
    meta: {
      title: 'Calculadora de peso ideal: quando vou lá chegar? | Progresso',
      description: 'Descubra a data em que atinge o seu peso ideal a um ritmo constante. Introduza o seu peso, o objetivo e um ritmo semanal, e acompanhe tudo na app Progresso.',
    },
    name: 'Calculadora de peso ideal',
    card: 'A data em que atinge o seu peso ideal',
    h1: 'Quando vou atingir o meu peso ideal?',
    intro: 'Introduza o seu peso atual, o seu objetivo e um ritmo semanal. Veja a data em que lá chega e crie um contador para acompanhar o seu progresso.',
    templateCta: 'Descubra a sua data com a calculadora de peso ideal',
    trackBody: 'Adicione um contador com estes valores e registe o seu peso uma vez por semana. A app Progresso mostra quanto já avançou e se está no bom caminho para a data do seu objetivo.',
    howTitle: 'Como funciona a calculadora',
    how: [
      'Divide o peso que quer perder pelo seu ritmo semanal para obter o número de semanas e conta-as a partir da data de início. Perder {weight:20|10} a {weight:1|0.5} por semana demora 20 semanas, cerca de quatro meses e meio.',
      'O progresso real não é uma linha reta. O peso sobe e desce de um dia para o outro, por isso pese-se uma vez por semana, à mesma hora do dia, e observe a tendência.',
      'Serviços de saúde como o NHS britânico e o CDC norte-americano recomendam perder cerca de 0,5 a 1 kg por semana. Esta calculadora não é um conselho médico; fale com o seu médico sobre um objetivo e um ritmo adequados para si.',
    ],
    faq: [
      { q: 'Quanto tempo demora a perder {weight:20|10}?', a: 'A {weight:1|0.5} por semana, cerca de 20 semanas, ou quatro meses e meio. A {weight:2|1} por semana, cerca de 10 semanas.' },
      { q: 'Posso usá-la para ganhar peso?', a: 'Sim. Introduza um objetivo acima do seu peso atual e a calculadora mostra quando lá chega ao seu ritmo semanal.' },
      { q: 'Porque é que o meu peso não desce todas as semanas?', a: 'As variações diárias de água, sal e comida podem esconder o seu progresso durante uma ou duas semanas. Olhe para a tendência ao longo de um mês; o gráfico da app Progresso mostra a direção que está a seguir.' },
    ],
    fields: {
      current: 'Peso atual',
      goal: 'Peso ideal',
      pace: 'Ritmo',
      perWeek: '{amount} por semana',
    },
    out: {
      label: 'Vai atingir o seu objetivo a',
      sentence: 'A {pace} por semana, chega a {goal} a {date}.',
      lose: 'A perder',
      gain: 'A ganhar',
      note: 'O NHS e o CDC recomendam cerca de 0,5 a 1 kg por semana. Fale com o seu médico sobre um objetivo adequado para si.',
      same: 'Já está no seu peso ideal.',
    },
  },

  labels: {
    kicker: 'Calculadora gratuita',
    start: 'Data de início',
    due: 'Data do objetivo',
    unit: 'Unidade',
    optional: '(opcional)',
    resultTitle: 'O seu plano',
    trackTitle: 'Acompanhe na app Progresso',
    templateLink: 'Modelo de resolução: {name}',
    moreTitle: 'Mais calculadoras gratuitas',
    faqTitle: 'Perguntas',
    noscript: 'Esta calculadora precisa de JavaScript. Ative-o no seu navegador para ver o seu plano.',
    per: { month: 'Por mês', week: 'Por semana', day: 'Por dia' },
    timeLeft: 'Tempo restante',
    dateOrder: 'Escolha uma data do objetivo posterior à data de início.',
    number: 'Introduza um número superior a zero.',
    counts: {
      pages: { one: '{n} página', many: '{n} de páginas', other: '{n} páginas' },
      books: { one: '{n} livro', many: '{n} de livros', other: '{n} livros' },
      glasses: { one: '{n} copo', many: '{n} de copos', other: '{n} copos' },
    },
  },
};

export default content;
