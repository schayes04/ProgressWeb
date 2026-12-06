// Brazilian Portuguese copy, using "você" and the app's own terms (rastreador,
// previsões de metas, data limite, ação rápida, Atalhos) per
// TRANSLATION_GLOSSARY.md. "Avanço" stands in for generic progress so it never
// reads as the app's name. Search terms follow the Brazilian App Store listing:
// contador de metas, juntar dinheiro, cofrinho, desafio 52 semanas, livros, peso,
// água.

import type { SiteContent } from './types';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progresso: contador de metas e hábitos para iPhone',
      description: 'Junte dinheiro, quite dívidas, leia mais e acompanhe hábitos. Defina uma data limite e o Progresso mostra quanto fazer por dia e quando você vai terminar.',
    },
    heroBefore: 'O app de metas que mostra ',
    heroAccent: 'o dia em que você vai chegar lá',
    heroAfter: '',
    intro: 'Bata as metas que você definiu para este ano. O Progresso acompanha tudo o que dá para contar, de dinheiro guardado e livros lidos a quilômetros e treinos, e mostra num relance o quanto você já avançou.',
    facts: ['Widgets na Tela de Início e na Tela Bloqueada', 'Sincroniza com o iCloud', 'Em 10 idiomas'],
    newKicker: 'Novidade no Progresso 9',
    newTitle: 'Saiba todos os dias se você está no ritmo certo',
    newBody: 'Defina uma data limite para a meta e o Progresso calcula quanto você precisa fazer por dia. Registre conforme avança e veja se está adiantado ou atrasado, e quando vai terminar.',
    newPoints: [
      { title: 'Previsões de metas', body: 'Veja seu ritmo, se está adiantado ou atrasado e o dia em que vai atingir a meta.' },
      { title: 'Data limite e ritmo diário', body: 'Saiba exatamente quanto fazer hoje para terminar no prazo.' },
      { title: 'Uma nova página do rastreador', body: 'Suas tendências e todo o histórico num só lugar, por dia, semana, mês, ano ou todo o período.' },
    ],
    newLink: 'Veja as novidades do Progresso 9',
    trackTitle: 'Acompanhe tudo o que dá para contar',
    trackIntro: 'Dinheiro, tempo, distância, peso, livros, páginas, copos de água, passos ou uma unidade criada por você. Se dá para contar, o Progresso acompanha.',
    trackItems: [
      { title: 'Juntar dinheiro', body: 'Encher o cofrinho, montar uma reserva de emergência ou fazer o desafio das 52 semanas' },
      { title: 'Quitar dívidas', body: 'Quitar o cartão até a data que você escolher' },
      { title: 'Leitura', body: 'Ler 24 livros este ano, ou 20 páginas por dia' },
      { title: 'Corrida e treinos', body: 'Correr 800 quilômetros ou treinar três vezes por semana' },
      { title: 'Água', body: 'Beber 8 copos por dia, começando do zero toda manhã' },
      { title: 'Peso', body: 'Perder 7 quilos num ritmo constante' },
      { title: 'Hábitos e prática', body: 'Praticar violão ou um idioma algumas horas por semana' },
      { title: 'Todo o resto', body: 'Contar pontos, vendas, inscritos ou horas de estudo' },
    ],
    widgetsKicker: 'Widgets e ações rápidas',
    widgetsTitle: 'Registre seus avanços com um toque',
    widgetsBody: 'Coloque seus rastreadores na Tela de Início ou na Tela Bloqueada e atualize direto pelo widget. No app, as ações rápidas somam, subtraem ou concluem com um só toque.',
    widgetsPoints: [
      'Widgets para a Tela de Início, a Tela Bloqueada e a mesa do Mac',
      'Duas ações rápidas em cada rastreador, como +1 livro ou +R$ 100',
      'A Siri e os Atalhos atualizam um rastreador sem abrir o app',
    ],
    moreTitle: 'E tudo o mais que você precisa',
    more: [
      { title: 'Metas que reiniciam', body: 'Metas diárias, semanais, mensais, trimestrais ou anuais que recomeçam sozinhas.' },
      { title: 'Tendências e histórico', body: 'Gráficos de cada registro por dia, semana, mês, ano ou todo o período.' },
      { title: 'Unidades sob medida', body: 'Moedas, tempo, peso, distância, livros, páginas, copos, passos ou as suas.' },
      { title: 'Lembretes', body: 'Um empurrãozinho para registrar seu avanço nos dias que forem melhores para você.' },
      { title: 'Do seu jeito', body: 'Categorias, cores, temas e ícones do app.' },
      { title: 'iPhone, iPad e Mac', body: 'Seus rastreadores ficam sincronizados em todos os dispositivos pelo iCloud.' },
    ],
    faqTitle: 'Perguntas',
    faq: [
      { q: 'O que posso acompanhar com o Progresso?', a: 'Tudo o que dá para contar: dinheiro guardado ou dívida paga, livros ou páginas lidos, quilômetros corridos, treinos, copos de água, peso, horas de prática ou uma unidade criada por você. Cada rastreador tem um valor atual e um valor da meta, e pode ter uma data limite ou reiniciar todo dia, semana, mês, trimestre ou ano.' },
      { q: 'Como funcionam as previsões de metas?', a: 'O Progresso calcula seu ritmo recente a partir dos registros. Com isso, mostra se você está adiantado ou atrasado e o dia em que vai atingir a meta se continuar assim. Se a meta tiver data limite, ele também mostra quanto você precisa fazer por dia para terminar no prazo.' },
      { q: 'O Progresso funciona no iPad e no Mac?', a: 'Sim. O Progresso funciona no iPhone e no iPad com iOS 17 ou posterior e no Mac com macOS 14 Sonoma ou posterior, e seus rastreadores sincronizam entre eles pelo iCloud.' },
      { q: 'Em quais idiomas o Progresso está disponível?', a: 'Português, inglês, alemão, francês, espanhol, russo, japonês, coreano, e chinês simplificado e tradicional.' },
    ],
    ctaTitle: 'Comece a acompanhar suas metas',
    ctaBody: 'Progresso para iPhone, iPad e Mac.',
  },

  features: {
    meta: {
      title: 'Recursos: previsões de metas, widgets e mais | Progresso',
      description: 'Previsões de metas, data limite com ritmo diário, gráficos de tendência, widgets, ações rápidas, lembretes e sincronização com o iCloud: tudo o que o Progresso faz.',
    },
    h1: 'Tudo o que o Progresso faz',
    intro: 'O Progresso acompanha tudo o que dá para contar e mostra o quanto você já avançou. Veja todos os recursos, a começar pelas novidades do Progresso 9.',
    sections: [
      {
        title: 'Previsões de metas',
        body: 'O Progresso calcula seu ritmo a partir dos registros e mostra se você está adiantado ou atrasado e o dia em que vai atingir a meta.',
        points: ['Seu ritmo recente, por dia ou por semana', 'Quantos dias você está adiantado ou atrasado', 'Uma data de conclusão que se atualiza a cada registro'],
        screen: 'forecast',
        isNew: true,
      },
      {
        title: 'Data limite e ritmo diário',
        body: 'Defina uma data limite e o Progresso mostra exatamente quanto você precisa fazer por dia para terminar no prazo.',
        points: ['Data de início e data limite para qualquer meta', 'O ritmo diário direto na lista de rastreadores', 'Mude a data e o ritmo se atualiza'],
        screen: 'due-date',
        isNew: true,
      },
      {
        title: 'Tendências e histórico',
        body: 'A página do rastreador, redesenhada, reúne seu avanço, suas tendências e todos os registros num só lugar.',
        points: ['Gráficos por dia, semana, mês, ano ou todo o período', 'Cada registro, com sua nota, pronto para editar', 'Reinícios marcados no gráfico'],
        screen: 'debt',
        isNew: true,
      },
      {
        title: 'Ações rápidas',
        body: 'Cada rastreador tem duas ações rápidas que somam, subtraem ou concluem com um toque. Registrar leva segundos.',
        points: ['Some ou subtraia um valor fixo, ou digite outro valor', 'Conclua uma meta com um toque', 'Toque e mantenha pressionado um rastreador no iPhone e no iPad, ou clique nele com o botão direito no Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgets',
        body: 'Veja seus rastreadores na Tela de Início, na Tela Bloqueada e na mesa do Mac, e registre seu avanço direto pelo widget.',
        points: ['Barras ou gráficos, para um ou vários rastreadores', 'Ações rápidas dentro do widget', 'Widgets da Tela Bloqueada que mostram seu avanço num relance'],
        screen: 'widgets',
      },
      {
        title: 'Metas que reiniciam',
        body: 'Para metas que se repetem, o rastreador recomeça sozinho e guarda cada período anterior no histórico.',
        points: ['Reinício diário, semanal, mensal, trimestral ou anual', 'Escolha o dia em que sua semana ou seu mês começa', 'Os períodos anteriores ficam no histórico'],
        screen: 'habits',
      },
    ],
    moreTitle: 'E tem mais',
    more: [
      { title: 'Unidades sob medida', body: 'Moedas, tempo, peso, distância, livros, páginas, copos, passos ou uma unidade criada por você.' },
      { title: 'Lembretes', body: 'Um empurrãozinho para registrar seu avanço todo dia, toda semana ou nos dias que forem melhores para você.' },
      { title: 'Siri e Atalhos', body: 'Aumente, diminua ou defina o valor de um rastreador, ou confira o avanço, sem abrir o app.' },
      { title: 'Categorias e arquivados', body: 'Organize os rastreadores em categorias e arquive os que você já concluiu.' },
      { title: 'Do seu jeito', body: 'Escolha cores para cada rastreador, um tema claro ou escuro e o ícone do app.' },
      { title: 'iPhone, iPad e Mac', body: 'Seus rastreadores ficam sincronizados em todos os dispositivos pelo iCloud.' },
      { title: 'Compartilhe seu avanço', body: 'Compartilhe um cartão com o avanço de qualquer rastreador, com gráfico se quiser.' },
      { title: 'Importar e exportar', body: 'Salve seus rastreadores num arquivo e recupere-os em qualquer dispositivo.' },
    ],
  },

  whatsNew: {
    meta: {
      title: 'Novidades do Progresso 9: previsões e data limite',
      description: 'O Progresso 9 é a nossa maior atualização: previsões de metas, data limite com ritmo diário, nova página do rastreador e o app agora em português.',
    },
    h1: 'Novidades do Progresso 9',
    intro: 'O Progresso 9 é a nossa maior atualização até hoje. Ele responde à pergunta que toda meta traz: será que eu vou conseguir?',
    versionLine: 'Versão 9.0 para iPhone, iPad e Mac',
    items: [
      {
        title: 'Previsões de metas',
        body: 'Veja seu ritmo, se você está em dia e o dia em que vai terminar. A previsão se atualiza a cada registro, então você sempre sabe onde está.',
        points: ['Seu ritmo recente, por dia ou por semana', 'Quantos dias adiantado ou atrasado', 'A data em que você vai atingir a meta'],
        screen: 'forecast',
      },
      {
        title: 'Datas limite',
        body: 'Defina uma data limite para qualquer meta e o Progresso calcula quanto você precisa fazer por dia para terminar no prazo.',
        points: ['Defina uma data de início e uma data limite', 'Veja o ritmo de hoje na lista de rastreadores', 'Funciona para metas que sobem ou descem'],
        screen: 'due-date',
      },
      {
        title: 'Uma página do rastreador redesenhada',
        body: 'Seu avanço, suas tendências e todo o histórico agora ficam numa só página, com gráficos por dia, semana, mês, ano ou todo o período.',
        points: ['Tendências no alto, histórico embaixo', 'Edite qualquer registro e sua nota', 'Reinícios marcados no gráfico'],
        screen: 'debt',
      },
    ],
    languagesTitle: 'O Progresso agora fala português',
    languagesBody: 'O Progresso agora está em português, e também em alemão, francês, espanhol, russo, japonês, coreano e chinês. Este site também.',
    alsoTitle: 'Também nesta atualização',
    also: ['Correções de bugs e melhorias de desempenho'],
  },

  support: {
    meta: {
      title: 'Central de ajuda do Progresso: metas, widgets e iCloud',
      description: 'Respostas para as dúvidas mais comuns sobre o Progresso: criar rastreadores, data limite e previsões, widgets, sincronização com o iCloud, compras e contato.',
    },
    h1: 'Central de ajuda',
    intro: 'Respostas para as dúvidas mais comuns sobre o Progresso. Se a sua não estiver aqui, escreva para a gente e respondemos em poucos dias.',
    jumpTo: 'Ir para',
    sections: [
      {
        id: 'primeiros-passos',
        title: 'Primeiros passos',
        faq: [
          { q: 'Como adiciono um rastreador?', a: 'Toque em + na aba Progresso. Dê ao rastreador um nome, uma unidade, um valor atual e um valor da meta. Você também pode adicionar uma data limite, um reinício, ações rápidas, uma categoria e cores.' },
          { q: 'Como registro meu avanço?', a: 'Toque em um rastreador para abri-lo e adicione um registro que aumenta, diminui ou define o valor. Para ir mais rápido, toque e mantenha pressionado o rastreador (ou clique nele com o botão direito no Mac) para usar as ações rápidas, ou use um widget.' },
          { q: 'Uma meta pode diminuir em vez de aumentar?', a: 'Sim. Defina o valor da meta abaixo do valor inicial, como para perder peso ou quitar uma dívida, e o Progresso acompanha a queda.' },
          { q: 'Como organizo os rastreadores em categorias?', a: 'Edite um rastreador e escolha uma categoria, ou crie categorias em Ajustes. Para deixar a lista mais limpa, arquive os rastreadores concluídos: eles ficam em Arquivados com todo o histórico.' },
          { q: 'Em quais dispositivos o Progresso funciona?', a: 'No iPhone e no iPad com iOS 17 ou posterior, e no Mac com macOS 14 Sonoma ou posterior.' },
        ],
      },
      {
        id: 'metas',
        title: 'Metas, datas limite e previsões',
        faq: [
          { q: 'Como defino uma data limite?', a: 'Edite o rastreador e, em Programação, defina uma data de início e uma data limite. O Progresso passa a mostrar quanto você precisa fazer por dia para terminar no prazo.' },
          { q: 'Como o ritmo diário é calculado?', a: 'O Progresso divide o que falta para atingir a meta pelos dias que faltam até a data limite. Numa meta que reinicia, ele usa os dias que faltam até o próximo reinício.' },
          { q: 'Por que ainda não vejo uma previsão?', a: 'Para calcular seu ritmo, a previsão precisa de um valor da meta e de registros em pelo menos três dias diferentes. Continue registrando e ela aparece na página do rastreador.' },
          { q: 'O que acontece quando um rastreador reinicia?', a: 'No dia do reinício, o rastreador volta ao valor inicial e começa um novo período. Os períodos anteriores ficam no histórico, para você ver como foi cada um.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgets e Atalhos',
        faq: [
          { q: 'Como adiciono um widget do Progresso?', a: 'Toque e mantenha pressionado um espaço vazio da Tela de Início, toque em Editar e depois em Adicionar Widget, e escolha Progresso. Para escolher os rastreadores, toque e mantenha pressionado o widget e escolha Editar Widget. A Apple explica o passo a passo para a [Tela de Início e a Tela Bloqueada do iPhone](https://support.apple.com/pt-br/118610) e para a [mesa do Mac](https://support.apple.com/pt-br/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'O Progresso não aparece na lista de widgets', a: 'Abra o Progresso pelo menos uma vez depois de instalar e reinicie o dispositivo.' },
          { q: 'Meu widget não atualiza', a: 'Reinicie o dispositivo e confira se você tem a versão mais recente do Progresso e do iOS, iPadOS ou macOS.' },
          { q: 'Posso atualizar um rastreador com a Siri?', a: 'Sim. O Progresso adiciona ao app Atalhos ações que aumentam, diminuem ou definem o valor de um rastreador e mostram o avanço. Use-as com a Siri, na Tela de Início ou nos seus próprios atalhos.' },
        ],
      },
      {
        id: 'sincronizacao',
        title: 'Sincronização e dados',
        faq: [
          { q: 'Meus rastreadores não sincronizam entre os dispositivos', a: 'Em cada dispositivo, confira se você iniciou sessão com a mesma Conta Apple e se o Progresso está ativado nos ajustes do iCloud. Verifique se há espaço suficiente no iCloud, atualize o Progresso e o sistema e reinicie os dispositivos.' },
          { q: 'Posso fazer backup dos meus rastreadores?', a: 'Sim. Em Ajustes, escolha Exportar rastreadores para salvá-los num arquivo, e Importar rastreadores para recuperá-los em qualquer dispositivo.' },
          { q: 'Como apago todos os meus dados?', a: 'Em Ajustes, escolha Apagar todos os dados. Isso remove todos os rastreadores e registros e não pode ser desfeito, então exporte um backup antes se achar que vai precisar deles depois.' },
          { q: 'O Progresso coleta meus dados?', a: 'O Progresso não coleta nenhuma informação pessoal identificável. Seus rastreadores sincronizam pela sua própria conta do iCloud. Veja os detalhes na [política de privacidade](/policies/) (em inglês).' },
        ],
      },
      {
        id: 'compras',
        title: 'Compras',
        faq: [
          { q: 'Como restauro uma compra?', a: 'Em Ajustes, abra Progresso Premium e toque em Restaurar. Confira se você iniciou sessão na App Store com a Conta Apple usada na compra.' },
          { q: 'Como cancelo uma assinatura?', a: 'As assinaturas são gerenciadas pela Apple. No iPhone ou iPad, abra Ajustes, toque no seu nome e depois em Assinaturas. Cancele pelo menos 24 horas antes da renovação para não ser cobrado pelo próximo período.' },
          { q: 'O Compartilhamento Familiar funciona?', a: 'Sim. O Compartilhamento Familiar está ativado para todas as compras e assinaturas.' },
          { q: 'Como peço um reembolso?', a: 'Só a Apple pode fazer reembolsos, pelo [reportaproblem.apple.com](https://reportaproblem.apple.com/). Se algo não estiver funcionando, escreva para a gente primeiro: faremos o possível para resolver.' },
        ],
      },
    ],
    contactTitle: 'Ainda precisa de ajuda?',
    contactBody: 'Escreva para support@shayesapps.com com dúvidas, relatos de bugs ou ideias. Lemos todas as mensagens e respondemos em poucos dias.',
  },

  press: {
    meta: {
      title: 'Kit de imprensa do Progresso: app de metas e hábitos',
      description: 'Baixe o kit de imprensa do Progresso com o ícone e capturas de tela, e veja os principais fatos sobre o Progresso 9 para iPhone, iPad e Mac.',
    },
    h1: 'Kit de imprensa',
    intro: 'Tudo o que você precisa para escrever sobre o Progresso. Para qualquer outra coisa, fale com a gente.',
    facts: [
      { label: 'Desenvolvedor', value: 'Shayes Apps' },
      { label: 'Plataformas', value: 'iPhone, iPad e Mac' },
      { label: 'Requer', value: 'iOS 17 ou macOS 14' },
      { label: 'Versão mais recente', value: 'Progresso 9' },
      { label: 'Idiomas', value: '10' },
      { label: 'Categoria', value: 'Produtividade' },
    ],
    aboutTitle: 'Sobre o Progresso',
    about: [
      'O Progresso (Progress, em inglês) é um app de metas e hábitos para iPhone, iPad e Mac. Ele acompanha tudo o que dá para contar, de dinheiro guardado e livros a quilômetros e treinos, e mostra num relance o quanto você já avançou.',
      'O Progresso 9 traz as previsões de metas, que mostram seu ritmo, se você está em dia e o dia em que vai terminar, e as datas limite, que calculam quanto fazer por dia. O Progresso é feito pela Shayes Apps, que também faz o Countdowns e o Recurrence.',
    ],
    kitTitle: 'Baixe o kit de imprensa',
    kitBody: 'O ícone do app, um banner e capturas de tela, com e sem moldura, num único arquivo zip (versão em inglês do app).',
    kitLink: 'Baixar kit de imprensa (zip)',
    contactTitle: 'Contato para imprensa',
    contactBody: 'support@shayesapps.com',
  },

  demo: {
    savings: 'Reserva de emergência',
    debt: 'Quitar o cartão',
    books: 'Livros lidos',
    distance: 'Quilômetros corridos',
    water: 'Água',
    weight: 'Peso',
    practice: 'Prática de inglês',
    booksProgress: '{value} / {target} livros',
    glassesProgress: '{value} / {target} copos',
    minutesProgress: '{value} / {target} minutos',
    perDay: '{amount}/dia',
    onTrack: 'Em dia',
    daysAhead: '14 dias à frente',
    due: 'Vence em {date}',
    paceByDue: 'Para terminar até {date}, você precisa de {pace}.',
    finishAtPace: 'Você vai terminar em {date} no seu ritmo de {pace}.',
    recentPace: 'Ritmo recente',
    scopes: ['Dia', 'Semana', 'Mês', 'Ano', 'Tudo'],
    listLabel: 'Exemplos de rastreadores no Progresso',
  },

  screenAlt: {
    list: 'A lista de rastreadores do Progresso, com metas de economia, leitura, corrida e peso',
    forecast: 'Uma meta de economia no Progresso, com a previsão e a data de conclusão',
    'due-date': 'Uma meta com data limite e o ritmo necessário por dia',
    debt: 'Um rastreador de quitação de dívida, com gráfico de tendência e histórico',
    'quick-actions': 'As ações rápidas de um rastreador no Progresso',
    widgets: 'Widgets do Progresso na Tela de Início do iPhone',
    habits: 'Uma meta diária de água que recomeça todo dia',
  },

  labels: {
    newInVersion: 'Novo no 9',
    readMore: 'Todos os recursos',
    lastUpdated: 'Última atualização',
    version: 'Versão',
  },
};

export default content;
