// Calculadoras grátis, Brazilian Portuguese. Voice ("você") and terms follow the
// app's TRANSLATION_GLOSSARY.md; tracker words (rastreador, valor da meta, data
// limite) match the app. Search terms: calculadora de economia, quanto guardar
// por mês, método bola de neve, método avalanche, desafio de leitura, quanta água
// beber por dia, peso ideal.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Calculadoras grátis: economia, dívida, leitura e mais | Progresso',
      description: 'Calculadoras grátis para suas metas: quanto guardar, quando você vai quitar as dívidas, páginas por dia, quilômetros por semana, água e peso.',
    },
    name: 'Calculadoras',
    h1: 'Calculadoras grátis para suas metas',
    intro: 'Transforme uma meta em um plano. Cada calculadora mostra o que é preciso por mês, por semana ou por dia, e como acompanhar tudo no Progresso.',
    resolutionsTitle: 'Planejando suas metas de Ano Novo?',
    resolutionsBody: 'Cada calculadora combina com um modelo de meta de Ano Novo, com os valores para colocar no Progresso e dicas para não desistir.',
    resolutionsLink: 'Ver os modelos de metas',
    ctaTitle: 'Alcance suas metas com o Progresso',
    ctaBody: 'Progresso para iPhone, iPad e Mac.',
  },

  fromResolutions: {
    title: 'Faça as suas próprias contas',
    body: 'Calculadoras grátis para economizar, quitar dívidas, ler, correr, beber água e chegar ao seu peso ideal.',
  },

  savings: {
    meta: {
      title: 'Calculadora de economia: quanto guardar por mês | Progresso',
      description: 'Calcule quanto guardar por mês, por semana e por dia para alcançar sua meta de economia até uma data, com ou sem juros. Depois, acompanhe no Progresso.',
    },
    name: 'Calculadora de economia',
    card: 'Quanto guardar por mês para chegar à meta a tempo',
    h1: 'Calculadora de economia: quanto preciso guardar?',
    intro: 'Informe quanto você quer guardar e até quando. Veja o que é preciso por mês, por semana e por dia, e crie um rastreador para chegar lá.',
    templateCta: 'Calcule seu próprio plano de economia',
    trackBody: 'Adicione um rastreador com esses valores. O Progresso mostra quanto separar por dia, atualiza o valor a cada depósito registrado e diz se você está no ritmo certo.',
    howTitle: 'Como a calculadora funciona',
    how: [
      'Ela pega o que falta guardar, a sua meta menos o que você já guardou, e divide pelo tempo até a data da meta. Guardar {money:5000} de {date:01-01} a {date:12-31} dá cerca de {money:417} por mês, {money:96} por semana ou {money:14} por dia.',
      'Se você incluir uma taxa de juros, a calculadora considera que os juros rendem todo mês e ficam na conta, então você precisa depositar um pouco menos. Os valores são arredondados para cima, para você terminar no prazo.',
    ],
    faq: [
      { q: 'Quanto devo guardar por mês?', a: 'Tire da sua meta o que você já guardou e divida o resto pelos meses que faltam. A calculadora faz isso por você e mostra também os valores por semana e por dia, que costumam parecer mais fáceis.' },
      { q: 'Como guardar {money:5000} em um ano?', a: 'Separe cerca de {money:417} por mês, {money:96} por semana ou {money:14} por dia. Uma transferência automática no dia do pagamento transforma a economia em hábito, e um rastreador no Progresso mostra se você está adiantado ou atrasado.' },
      { q: 'E se eu começar depois ou pular um mês?', a: 'Mude a data de início e a calculadora refaz a conta com o tempo que sobra. No Progresso, o ritmo diário é atualizado a cada registro, então você sempre sabe o que precisa para recuperar o atraso.' },
    ],
    fields: {
      goal: 'Meta de economia',
      saved: 'Já guardado',
      rate: 'Taxa de juros',
      rateHint: 'A taxa anual da sua poupança ou investimento.',
    },
    out: {
      label: 'Guarde por mês',
      sentence: 'Guarde {month} por mês a partir de {start} para chegar a {goal} em {due}.',
      interest: 'Juros ganhos',
      done: 'Você já guardou {goal}. Que tal uma meta maior?',
    },
  },

  debt: {
    meta: {
      title: 'Calculadora de dívidas: bola de neve ou avalanche | Progresso',
      description: 'Compare o método bola de neve e o método avalanche: veja quando você vai quitar tudo, quanto vai pagar de juros e qual dívida quitar primeiro.',
    },
    name: 'Calculadora de dívidas',
    card: 'Bola de neve ou avalanche: quando você fica livre das dívidas',
    h1: 'Calculadora de dívidas: bola de neve ou avalanche',
    intro: 'Liste suas dívidas e quanto você pode pagar por mês. Veja quando fica livre das dívidas com cada método, quanto vai pagar de juros e qual dívida atacar primeiro.',
    templateCta: 'Compare bola de neve e avalanche na calculadora de dívidas',
    trackBody: 'Adicione um rastreador com esses valores e registre cada pagamento assim que fizer. O Progresso mostra quanto você já avançou e se está no ritmo para a data em que fica livre das dívidas. Prefere acompanhar cada dívida separadamente? Adicione um rastreador por dívida e agrupe todos em uma categoria.',
    howTitle: 'Bola de neve ou avalanche?',
    how: [
      'Os dois métodos pagam o mínimo de cada dívida e colocam o resto do seu orçamento mensal em uma dívida de cada vez. Quando ela é quitada, o pagamento dela passa para a próxima, então você paga o mesmo valor todo mês até ficar livre das dívidas.',
      'O método bola de neve quita primeiro o menor saldo. Você se livra da primeira dívida mais cedo, e essas vitórias rápidas ajudam muita gente a continuar. O método avalanche quita primeiro a maior taxa de juros, então você paga menos juros no total.',
      'A calculadora soma os juros de cada dívida todo mês e considera que você não vai pegar mais dinheiro emprestado. Os números exatos do seu banco podem variar um pouco.',
    ],
    faq: [
      { q: 'O que é o método bola de neve?', a: 'Você paga o mínimo de cada dívida e coloca todo dinheiro extra no menor saldo. Quando ele é quitado, o pagamento passa para o próximo menor, e seus pagamentos crescem como uma bola de neve.' },
      { q: 'O que é o método avalanche?', a: 'Você paga o mínimo de cada dívida e coloca todo dinheiro extra na dívida com a maior taxa de juros. É o método que custa menos juros, porque a dívida mais cara vai embora primeiro.' },
      { q: 'Qual método é melhor?', a: 'O método avalanche custa o mesmo ou menos em juros. O método bola de neve traz vitórias mais rápidas. O melhor método é aquele que você vai manter: se a diferença de juros for pequena, as primeiras vitórias podem valer a pena.' },
    ],
    fields: {
      debts: 'Suas dívidas',
      name: 'Nome',
      balance: 'Saldo',
      rate: 'Taxa de juros',
      minimum: 'Pagamento mínimo',
      samples: ['Cartão de crédito', 'Financiamento do carro', 'Empréstimo pessoal'],
      newName: 'Dívida {n}',
      add: 'Adicionar dívida',
      remove: 'Remover {name}',
      extra: 'Pagamento extra por mês',
      extraHint: 'Além dos pagamentos mínimos.',
    },
    out: {
      budget: 'Você paga {amount} por mês no total.',
      snowball: 'Bola de neve',
      snowballHint: 'Menor saldo primeiro',
      avalanche: 'Avalanche',
      avalancheHint: 'Maior taxa de juros primeiro',
      debtFree: 'Livre das dívidas',
      time: 'Tempo',
      interest: 'Juros no total',
      first: 'Primeira dívida quitada',
      order: 'Ordem',
      saves: 'O método avalanche economiza {amount} em juros.',
      sooner: 'O método bola de neve quita sua primeira dívida {time} antes.',
      same: 'Os dois métodos quitam essas dívidas na mesma ordem, então o resultado é igual.',
      never: 'Esses pagamentos não cobrem os juros, então a dívida continua crescendo. Aumente o pagamento extra ou os pagamentos mínimos.',
      tooLong: 'Com esses pagamentos, levaria mais de 50 anos. Tente um pagamento extra maior.',
      incomplete: 'Informe o saldo, a taxa de juros e o pagamento mínimo de cada dívida.',
    },
  },

  reading: {
    meta: {
      title: 'Meta de leitura: quantas páginas por dia? | Progresso',
      description: 'Descubra quantas páginas por dia você precisa ler para cumprir sua meta de leitura, seja de 12, 24 ou 52 livros no ano, e quanto tempo isso leva.',
    },
    name: 'Calculadora de leitura',
    card: 'Páginas por dia para sua meta de livros',
    h1: 'Calculadora de meta de leitura',
    intro: 'Informe quantos livros você quer ler e até quando. Veja quantas páginas por dia são necessárias, quanto tempo isso leva e a cada quantos dias você termina um livro.',
    templateCta: 'Calcule suas páginas por dia na calculadora de leitura',
    trackBody: 'Adicione um rastreador com esses valores e toque na ação rápida sempre que terminar um livro. O Progresso mostra se você está à frente da sua meta de leitura ou se precisa acelerar.',
    howTitle: 'Como a calculadora funciona',
    how: [
      'Ela multiplica os livros que faltam pelo número médio de páginas e divide pelos dias até a data da meta. Ler 24 livros de 300 páginas em um ano são {n:7200} páginas, cerca de 20 páginas por dia.',
      'O tempo de leitura vem da sua velocidade. 40 páginas por hora é um ritmo tranquilo para um romance comum; cronometre dez minutos de leitura para descobrir o seu.',
    ],
    faq: [
      { q: 'Quantas páginas por dia para ler 52 livros no ano?', a: 'Cerca de 43 páginas por dia, se seus livros tiverem 300 páginas em média. A 40 páginas por hora, é um pouco mais de uma hora por dia.' },
      { q: 'Quantos livros consigo ler em um ano?', a: 'Ler 20 páginas por dia dá cerca de 24 livros de 300 páginas por ano. Dez páginas por dia dão cerca de 12 livros.' },
      { q: 'Audiolivros contam?', a: 'A meta é sua, então você decide. Muitos leitores contam. Registre no mesmo rastreador ou crie outro só para os que você ouve.' },
    ],
    fields: {
      books: 'Livros para ler',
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
      done: 'Você já leu {books}. Que tal uma meta maior?',
    },
  },

  running: {
    meta: {
      title: 'Calculadora de corrida: quilômetros por semana | Progresso',
      description: 'Transforme uma meta anual de corrida, como {distance:1000}, em distância por semana e por treino, com um plano para aumentar o volume com segurança.',
    },
    name: 'Calculadora de corrida',
    card: 'Distância por semana para sua meta anual',
    h1: 'Calculadora de meta de corrida',
    intro: 'Informe sua meta de distância e quantas vezes você corre. Veja quanto correr por semana e por treino, e como chegar a esse volume.',
    templateCta: 'Planeje sua distância por semana na calculadora de corrida',
    trackBody: 'Adicione um rastreador com esses valores e registre cada corrida com uma ação rápida. O Progresso mostra seu ritmo e se você vai terminar no prazo.',
    howTitle: 'Como a calculadora funciona',
    how: [
      'Ela divide a distância que falta pelas semanas até a data da meta e depois pelos seus treinos por semana. Correr {distance:1000} em um ano dá cerca de {distance:19.2} por semana, ou {distance:6.4} por treino com três treinos por semana.',
      'Corre menos que isso hoje? Informe sua distância semanal atual para ganhar um plano de evolução. Muitos treinadores recomendam aumentar no máximo cerca de 10% por semana, então o plano sobe nesse ritmo e depois mantém uma distância semanal que ainda leva você à meta no prazo.',
    ],
    faq: [
      { q: 'Quanto por semana são {distance:1000} por ano?', a: 'Cerca de {distance:19.2} por semana, ou {distance:2.7} por dia. Três treinos por semana de cerca de {distance:6.4} cada levam você até lá.' },
      { q: 'Quanto devo aumentar minha distância semanal?', a: 'Uma regra comum é aumentar no máximo cerca de 10% por semana, com uma semana mais leve a cada poucas semanas. Evolua devagar e respeite seu corpo.' },
      { q: 'Caminhadas contam para a meta de corrida?', a: 'A meta é sua, então você decide. Caminhadas, trilhas e esteira podem contar. Defina desde o início o que entra e registre tudo no mesmo rastreador.' },
    ],
    fields: {
      goal: 'Meta de distância',
      done: 'Já corrido',
      runs: 'Treinos por semana',
      now: 'Quanto você corre por semana hoje',
      nowHint: 'Para um plano que leva você aos poucos até a meta.',
    },
    out: {
      label: 'Corra por semana',
      sentence: 'Corra {week} por semana para completar {goal} até {due}.',
      perRun: 'Por treino',
      ramp: 'Corre {now} por semana hoje? Aumente cerca de 10% por semana e você chega a {target} por semana em {date}. Mantenha esse volume e você termina no prazo.',
      rampTooShort: 'Aumentando 10% por semana a partir de {now}, você não chega lá até {due}. Tente uma data mais distante ou uma distância menor.',
      already: 'Com {now} por semana, você já corre o suficiente para terminar no prazo.',
      done: 'Você já correu {goal}. Que tal uma meta maior?',
    },
    tracker: { mile: 'Milhas corridas', kilometer: 'Quilômetros corridos' },
  },

  water: {
    meta: {
      title: 'Calculadora de água: quanta água beber por dia | Progresso',
      description: 'Calcule quanta água beber por dia de acordo com seu peso e quanto você se exercita, e quantos copos isso dá. Depois, acompanhe no Progresso.',
    },
    name: 'Calculadora de água',
    card: 'Quanta água beber por dia',
    h1: 'Quanta água devo beber por dia?',
    intro: 'Informe seu peso e quanto você se exercita. Veja mais ou menos quanta água beber por dia e quantos copos isso dá.',
    templateCta: 'Descubra sua meta diária na calculadora de água',
    trackBody: 'Adicione um rastreador com esses valores. Ele recomeça toda manhã, e uma ação rápida ou um widget registra cada copo com um toque.',
    howTitle: 'Como a calculadora funciona',
    how: [
      'Ela parte de uma regra prática comum: cerca de 33 ml de água por quilo de peso. Depois soma {volume:12|350} a cada 30 minutos de exercício e {volume:17|500} se estiver calor ou você suar muito.',
      'Para comparar, as [National Academies dos EUA](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) estimam a necessidade total de água em cerca de {volume:91|2700} por dia para mulheres e {volume:125|3700} para homens, cerca de 80% vindos das bebidas e o resto da comida.',
      'É uma estimativa para adultos saudáveis, não um conselho médico. Para a maioria das pessoas, a sede é um bom guia. Se você tem algum problema cardíaco ou renal, ou está grávida ou amamentando, pergunte ao seu médico quanto é o certo para você.',
    ],
    faq: [
      { q: 'Quanta água devo beber por dia?', a: 'Depende do seu tamanho, de quanto você se mexe e do clima. Uma estimativa comum é cerca de 33 ml por quilo de peso: uns {volume:80|2300} para quem pesa {weight:160|70}, e mais quando você se exercita.' },
      { q: 'Café e chá contam?', a: 'Sim. Água, leite, chá e café contam para o líquido de que você precisa, assim como a água dos alimentos, como frutas, verduras e sopas.' },
      { q: 'Como beber mais água?', a: 'Deixe uma garrafa à vista, tome um copo em cada refeição e registre cada um no Progresso. Ver quantos copos faltam no dia incentiva você a tomar o próximo.' },
    ],
    fields: {
      weight: 'Seu peso',
      exercise: 'Exercício por dia',
      exerciseHint: 'Em minutos.',
      hot: 'Onde eu moro faz calor, ou eu suo muito',
      glass: 'Tamanho do copo',
    },
    out: {
      label: 'Beba por dia',
      sentence: 'Tente beber cerca de {total} por dia: {glasses} de {size}.',
      base: 'Pelo seu peso',
      exercise: 'Pelo exercício',
      hot: 'Pelo calor',
      glasses: 'Copos por dia',
      note: 'Uma estimativa para adultos saudáveis. A comida também tem água, e a sede é um bom guia.',
    },
  },

  weight: {
    meta: {
      title: 'Calculadora de peso ideal: quando vou chegar lá? | Progresso',
      description: 'Descubra a data em que você chega ao seu peso ideal num ritmo constante. Informe seu peso, sua meta e um ritmo por semana, e acompanhe no Progresso.',
    },
    name: 'Calculadora de meta de peso',
    card: 'A data em que você chega ao seu peso ideal',
    h1: 'Quando vou chegar ao meu peso ideal?',
    intro: 'Informe seu peso atual, sua meta e um ritmo por semana. Veja a data em que você chega lá e crie um rastreador para acompanhar seu avanço.',
    templateCta: 'Descubra sua data na calculadora de meta de peso',
    trackBody: 'Adicione um rastreador com esses valores e registre seu peso uma vez por semana. O Progresso mostra quanto você já avançou e se está no ritmo para a sua data.',
    howTitle: 'Como a calculadora funciona',
    how: [
      'Ela divide o peso que você quer perder pelo seu ritmo semanal para chegar ao número de semanas e conta essas semanas a partir da data de início. Perder {weight:20|10} a {weight:1|0.5} por semana leva 20 semanas, cerca de quatro meses e meio.',
      'O avanço real não é uma linha reta. O peso sobe e desce de um dia para o outro, então pese-se uma vez por semana, no mesmo horário, e observe a tendência.',
      'Serviços de saúde como o NHS britânico e o CDC americano recomendam perder cerca de 0,5 a 1 kg por semana. Esta calculadora não é um conselho médico; converse com seu médico sobre uma meta e um ritmo adequados para você.',
    ],
    faq: [
      { q: 'Quanto tempo leva para perder {weight:20|10}?', a: 'A {weight:1|0.5} por semana, cerca de 20 semanas, ou quatro meses e meio. A {weight:2|1} por semana, cerca de 10 semanas.' },
      { q: 'Dá para usar para ganhar peso?', a: 'Sim. Informe uma meta acima do seu peso atual, e a calculadora mostra quando você chega lá no seu ritmo semanal.' },
      { q: 'Por que meu peso não cai toda semana?', a: 'Variações diárias de água, sal e comida podem esconder seu avanço por uma ou duas semanas. Observe a tendência ao longo de um mês; o gráfico do Progresso mostra para onde você está indo.' },
    ],
    fields: {
      current: 'Peso atual',
      goal: 'Peso ideal',
      pace: 'Ritmo',
      perWeek: '{amount} por semana',
    },
    out: {
      label: 'Você chega à sua meta em',
      sentence: 'A {pace} por semana, você chega a {goal} em {date}.',
      lose: 'A perder',
      gain: 'A ganhar',
      note: 'O NHS e o CDC recomendam cerca de 0,5 a 1 kg por semana. Converse com seu médico sobre uma meta adequada para você.',
      same: 'Você já está no seu peso ideal.',
    },
  },

  labels: {
    kicker: 'Calculadora grátis',
    start: 'Data de início',
    due: 'Data da meta',
    unit: 'Unidade',
    optional: '(opcional)',
    resultTitle: 'Seu plano',
    trackTitle: 'Acompanhe no Progresso',
    templateLink: 'Modelo de meta de Ano Novo: {name}',
    moreTitle: 'Mais calculadoras grátis',
    faqTitle: 'Perguntas',
    noscript: 'Esta calculadora precisa de JavaScript. Ative no seu navegador para ver o seu plano.',
    per: { month: 'Por mês', week: 'Por semana', day: 'Por dia' },
    timeLeft: 'Tempo restante',
    dateOrder: 'Escolha uma data da meta depois da data de início.',
    number: 'Digite um número maior que zero.',
    counts: {
      pages: { one: '{n} página', other: '{n} páginas' },
      books: { one: '{n} livro', other: '{n} livros' },
      glasses: { one: '{n} copo', other: '{n} copos' },
    },
  },
};

export default content;
