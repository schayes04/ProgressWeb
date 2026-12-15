// European Portuguese copy (Portugal). Formal address without "você" (o seu,
// toque, escolha), as Apple Portugal and the app's pt-PT translation write;
// "a app", ecrã principal, ecrã bloqueado, secretária do Mac, Definições,
// Assinaturas, conta Apple and Guardado em iCloud follow Apple's pt-PT support
// articles. The app's name and terms follow its pt-PT glossary: «a app
// Progresso» in sentences (bare only where a title is just the name), contador
// for a tracker, objetivo for a goal, valor-alvo, prazo, ações rápidas, registo,
// reinício, Centro de ajuda. In-app labels are the app's own pt-PT strings in
// «»: «Definições», «Calendarização», «Exportar contadores», «Progresso
// Premium», the «Progresso» tab. Search terms: app de objetivos, app de hábitos,
// poupar dinheiro, mealheiro, desafio das 52 semanas, resoluções de Ano Novo.

import type { SiteContent } from './types';
import resolutions from './resolutions/pt-PT';
import calculators from './calculators/pt-PT';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progresso: app de objetivos e hábitos para iPhone e Mac',
      description: 'Poupe dinheiro, pague dívidas, leia mais e acompanhe hábitos. Defina um prazo e a app Progresso mostra quanto fazer por dia e quando vai terminar.',
    },
    heroBefore: 'A app de objetivos que lhe mostra ',
    heroAccent: 'o dia em que vai lá chegar',
    heroAfter: '',
    intro: 'Cumpra os objetivos que definiu para este ano. A app Progresso acompanha tudo o que se pode contar, das poupanças e dos livros aos quilómetros e treinos, e mostra de relance quanto já avançou.',
    heroChips: { savings: 'Poupanças', debt: 'Pagar dívidas', reading: 'Leitura', running: 'Corrida', water: 'Água', weight: 'Peso', habits: 'Hábitos' },
    forecastKicker: 'Previsões e prazos',
    forecastTitle: 'Saiba todos os dias se está no bom caminho',
    forecastBody: 'Dê um prazo a um objetivo e a app Progresso calcula quanto precisa de fazer por dia. Registe à medida que avança e veja se está adiantado ou atrasado, e quando vai terminar.',
    forecastPoints: [
      { title: 'Previsões de objetivos', body: 'Veja o seu ritmo, se está adiantado ou atrasado e o dia em que vai atingir a meta.' },
      { title: 'Prazos e ritmo diário', body: 'Saiba exatamente quanto fazer hoje para terminar a tempo.' },
    ],
    trackTitle: 'Acompanhe tudo o que se pode contar',
    trackIntro: 'Dinheiro, tempo, distância, peso, livros, páginas, copos de água, passos ou uma unidade criada por si. Tudo o que se conta, a app Progresso acompanha.',
    trackItems: [
      { title: 'Poupanças', body: 'Encher o mealheiro, criar um fundo de emergência ou poupar para uma viagem' },
      { title: 'Pagar dívidas', body: 'Pagar o cartão de crédito até à data que escolher' },
      { title: 'Leitura', body: 'Ler 24 livros este ano, ou 20 páginas por dia' },
      { title: 'Corrida e treinos', body: 'Correr 800 quilómetros ou treinar três vezes por semana' },
      { title: 'Água', body: 'Beber 8 copos por dia, a começar do zero todas as manhãs' },
      { title: 'Peso', body: 'Perder 7 quilos a um ritmo constante' },
      { title: 'Hábitos e prática', body: 'Praticar guitarra ou um idioma algumas horas por semana' },
      { title: 'Tudo o resto', body: 'Contar pontos, vendas, subscritores ou horas de estudo' },
    ],
    widgetsKicker: 'Widgets e ações rápidas',
    widgetsTitle: 'Registe o seu progresso com um toque',
    widgetsBody: 'Coloque os seus contadores no ecrã principal ou no ecrã bloqueado e atualize-os diretamente no widget. Na app, as ações rápidas somam, subtraem ou concluem com um único toque.',
    widgetsPoints: [
      'Widgets para o ecrã principal, o ecrã bloqueado e a secretária do Mac',
      'Duas ações rápidas em cada contador, como +1 livro ou +100 €',
      'A Siri e os Atalhos atualizam um contador sem abrir a app',
    ],
    moreTitle: 'Tudo o resto de que precisa',
    more: [
      { title: 'Objetivos que se reiniciam', body: 'Metas diárias, semanais, mensais, trimestrais ou anuais que recomeçam sozinhas.' },
      { title: 'Tendências e histórico', body: 'Gráficos de cada registo por dia, semana, mês, ano ou desde sempre.' },
      { title: 'Unidades à medida', body: 'Moedas, tempo, peso, distância, livros, páginas, copos, passos ou as suas próprias unidades.' },
      { title: 'Lembretes', body: 'Um empurrãozinho para registar o seu progresso nos dias que lhe derem mais jeito.' },
      { title: 'À sua maneira', body: 'Categorias, cores, temas e ícones da app.' },
      { title: 'iPhone, iPad e Mac', body: 'Os seus contadores ficam sincronizados em todos os seus dispositivos através de iCloud.' },
    ],
    faqTitle: 'Perguntas',
    faq: [
      { q: 'O que posso acompanhar com a app Progresso?', a: 'Tudo o que se pode contar: dinheiro poupado ou dívidas pagas, livros ou páginas lidos, quilómetros corridos, treinos, copos de água, peso, horas de prática ou uma unidade criada por si. Cada contador tem um valor atual e um valor-alvo, e pode ter um prazo ou reiniciar-se a cada dia, semana, mês, trimestre ou ano.' },
      { q: 'Como funcionam as previsões de objetivos?', a: 'A app Progresso calcula o seu ritmo recente a partir dos registos que faz. Com base nisso, mostra se está adiantado ou atrasado e o dia em que vai atingir a meta se continuar assim. Se der um prazo ao objetivo, mostra também quanto precisa de fazer por dia para terminar a tempo.' },
      { q: 'A app Progresso funciona no iPad e no Mac?', a: 'Sim. Funciona no iPhone e no iPad com iOS 17 ou posterior e no Mac com macOS 14 Sonoma ou posterior, e os seus contadores sincronizam-se entre eles através de iCloud.' },
      { q: 'Em que idiomas está disponível a app Progresso?', a: 'Em 33 idiomas: português, inglês, alemão, árabe, catalão, checo, chinês (simplificado e tradicional), coreano, dinamarquês, eslovaco, espanhol, filipino, finlandês, francês, grego, hebraico, hindi, húngaro, indonésio, italiano, japonês, malaio, neerlandês, norueguês, polaco, romeno, russo, sueco, tailandês, turco, ucraniano e vietnamita.' },
    ],
    ctaTitle: 'Comece a acompanhar os seus objetivos',
    ctaBody: 'A app Progresso para iPhone, iPad e Mac.',
  },

  features: {
    meta: {
      title: 'Funcionalidades: previsões, widgets e muito mais | Progresso',
      description: 'Previsões de objetivos, prazos com ritmo diário, gráficos, widgets, ações rápidas, lembretes e sincronização com iCloud: tudo o que a app Progresso faz.',
    },
    h1: 'Tudo o que a app Progresso faz',
    intro: 'A app Progresso acompanha tudo o que se pode contar e mostra quanto já avançou. Conheça todas as funcionalidades, das previsões de objetivos aos widgets.',
    sections: [
      {
        title: 'Previsões de objetivos',
        body: 'A app Progresso calcula o seu ritmo a partir dos registos que faz e mostra se está adiantado ou atrasado e o dia em que vai atingir a meta.',
        points: ['O seu ritmo recente, por dia ou por semana', 'Quantos dias está adiantado ou atrasado', 'Uma data de conclusão que se atualiza a cada registo'],
        screen: 'forecast',
      },
      {
        title: 'Prazos e ritmo diário',
        body: 'Dê um prazo a um objetivo e a app Progresso mostra exatamente quanto precisa de fazer por dia para terminar a tempo.',
        points: ['Uma data de início e um prazo para qualquer objetivo', 'O ritmo diário diretamente na lista de contadores', 'Mude a data e o ritmo atualiza-se'],
        screen: 'due-date',
      },
      {
        title: 'Tendências e histórico',
        body: 'A página do contador reúne o seu progresso, as suas tendências e todos os registos num só lugar.',
        points: ['Gráficos por dia, semana, mês, ano ou desde sempre', 'Cada registo, com a respetiva nota, pronto a editar', 'Reinícios assinalados no gráfico'],
        screen: 'debt',
      },
      {
        title: 'Ações rápidas',
        body: 'Cada contador tem duas ações rápidas que somam, subtraem ou concluem com um toque, por isso registar demora segundos.',
        points: ['Some ou subtraia um valor fixo, ou escreva outro valor', 'Conclua um objetivo com um toque', 'Toque e mantenha premido um contador no iPhone e no iPad, ou clique nele com o botão direito no Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgets',
        body: 'Veja os seus contadores no ecrã principal, no ecrã bloqueado e na secretária do Mac, e registe o progresso diretamente no widget.',
        points: ['Barras de progresso ou gráficos, para um ou vários contadores', 'Ações rápidas dentro do widget', 'Widgets do ecrã bloqueado que mostram o progresso de relance'],
        screen: 'widgets',
      },
      {
        title: 'Objetivos que se reiniciam',
        body: 'Para metas que se repetem, um contador pode recomeçar sozinho e guardar cada período anterior no histórico.',
        points: ['Reinícios diários, semanais, mensais, trimestrais ou anuais', 'Escolha o dia em que começa a sua semana ou o seu mês', 'Os períodos anteriores ficam no histórico'],
        screen: 'habits',
      },
    ],
    moreTitle: 'E há mais',
    more: [
      { title: 'Unidades à medida', body: 'Moedas, tempo, peso, distância, livros, páginas, copos, passos ou uma unidade criada por si.' },
      { title: 'Lembretes', body: 'Um empurrãozinho para registar o seu progresso todos os dias, todas as semanas ou nos dias que lhe derem mais jeito.' },
      { title: 'Siri e Atalhos', body: 'Aumente, diminua ou defina o valor de um contador, ou consulte o progresso, sem abrir a app.' },
      { title: 'Categorias e arquivo', body: 'Agrupe os contadores em categorias e arquive os que já concluiu.' },
      { title: 'À sua maneira', body: 'Escolha cores para cada contador, um tema claro ou escuro e um ícone para a app.' },
      { title: 'iPhone, iPad e Mac', body: 'Os seus contadores ficam sincronizados em todos os seus dispositivos através de iCloud.' },
      { title: 'Partilhe o seu progresso', body: 'Partilhe um cartão com o progresso de qualquer contador, com um gráfico se quiser.' },
      { title: 'Importar e exportar', body: 'Guarde os seus contadores num ficheiro e recupere-os em qualquer dispositivo.' },
    ],
  },

  support: {
    meta: {
      title: 'Centro de ajuda da app Progresso: objetivos, widgets e iCloud',
      description: 'Respostas às perguntas mais comuns sobre a app Progresso: criar contadores, prazos e previsões, widgets, sincronização com iCloud, compras e contactos.',
    },
    h1: 'Centro de ajuda',
    intro: 'Respostas às perguntas mais frequentes sobre a app Progresso. Se a sua não estiver aqui, escreva-nos e respondemos dentro de poucos dias.',
    jumpTo: 'Ir para',
    sections: [
      {
        id: 'getting-started',
        title: 'Primeiros passos',
        faq: [
          { q: 'Como adiciono um contador?', a: 'Toque em + no separador «Progresso». Dê ao contador um nome, uma unidade, um valor atual e um valor-alvo. Também pode adicionar um prazo, um reinício periódico, ações rápidas, uma categoria e cores.' },
          { q: 'Como registo o meu progresso?', a: 'Toque num contador para o abrir e adicione um registo que aumente, diminua ou defina o valor. Para ir mais depressa, toque e mantenha premido o contador (ou clique nele com o botão direito no Mac) para usar as ações rápidas, ou use um widget.' },
          { q: 'Um objetivo pode diminuir em vez de aumentar?', a: 'Sim. Defina o valor-alvo abaixo do valor inicial, como faria para o peso a perder ou a dívida por pagar, e a app Progresso acompanha a descida.' },
          { q: 'Como organizo os contadores em categorias?', a: 'Edite um contador e escolha uma categoria, ou crie categorias nas «Definições» da app. Para arrumar a lista, arquive os contadores que já concluiu: ficam em «Arquivados» com todo o histórico.' },
          { q: 'Em que dispositivos funciona a app Progresso?', a: 'No iPhone e no iPad com iOS 17 ou posterior, e no Mac com macOS 14 Sonoma ou posterior.' },
        ],
      },
      {
        id: 'goals',
        title: 'Objetivos, prazos e previsões',
        faq: [
          { q: 'Como defino um prazo?', a: 'Edite o contador e, em «Calendarização», escolha «Prazo» e defina as datas de início e de fim. A app Progresso passa a mostrar quanto precisa de fazer por dia para terminar a tempo.' },
          { q: 'Como é calculado o ritmo diário?', a: 'A app Progresso divide o que falta para atingir a meta pelos dias que faltam até ao fim do prazo. Num objetivo que se reinicia, usa os dias que faltam até ao próximo reinício.' },
          { q: 'Porque é que ainda não vejo uma previsão?', a: 'Para calcular o seu ritmo, a previsão precisa de um valor-alvo e de registos em pelo menos três dias diferentes. Continue a registar e ela aparece na página do contador.' },
          { q: 'O que acontece quando um contador se reinicia?', a: 'No dia do reinício, o contador volta ao valor inicial e começa um novo período. Os períodos anteriores ficam no histórico, para que possa ver como correu cada um.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgets e Atalhos',
        faq: [
          { q: 'Como adiciono um widget da app Progresso?', a: 'Toque e mantenha premida uma área vazia do ecrã principal, toque em Editar e depois em Adicionar widget, e escolha a app Progresso. Para escolher os contadores, toque e mantenha premido o widget e escolha Editar widget. A Apple explica os passos para o [ecrã principal e o ecrã bloqueado do iPhone](https://support.apple.com/pt-pt/118610) e para a [secretária do Mac](https://support.apple.com/pt-pt/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'A app Progresso não aparece na lista de widgets', a: 'Abra a app Progresso pelo menos uma vez depois de a instalar e, em seguida, reinicie o dispositivo.' },
          { q: 'O meu widget não se atualiza', a: 'Reinicie o dispositivo e confirme que tem a versão mais recente da app Progresso e do iOS, iPadOS ou macOS.' },
          { q: 'Posso atualizar um contador com a Siri?', a: 'Sim. A app Progresso adiciona à app Atalhos ações que aumentam, diminuem ou definem o valor de um contador e consultam o progresso. Use-as com a Siri, a partir do ecrã principal ou nos seus próprios atalhos.' },
        ],
      },
      {
        id: 'sync',
        title: 'Sincronização e dados',
        faq: [
          { q: 'Os meus contadores não se sincronizam entre dispositivos', a: 'Em cada dispositivo, confirme que tem sessão iniciada com a mesma conta Apple e que a app Progresso está ativada em Definições > [o seu nome] > iCloud > Guardado em iCloud (no Mac, Definições do Sistema > [o seu nome] > iCloud). Confirme que tem espaço suficiente em iCloud, atualize a app Progresso e o software do dispositivo e reinicie os dispositivos.' },
          { q: 'Posso fazer uma cópia de segurança dos meus contadores?', a: 'Sim. Nas «Definições» da app, escolha «Exportar contadores» para os guardar num ficheiro, e «Importar contadores» para os recuperar em qualquer dispositivo.' },
          { q: 'Como apago todos os meus dados?', a: 'Nas «Definições» da app, escolha «Apagar todos os dados». Esta opção remove todos os contadores e registos e não pode ser anulada, por isso exporte antes uma cópia de segurança se achar que vai precisar deles mais tarde.' },
          { q: 'A app Progresso recolhe os meus dados?', a: 'A app Progresso não recolhe nenhuma informação de identificação pessoal. Os seus contadores sincronizam-se através da sua própria conta iCloud. Leia a [política de privacidade](/policies/) (em inglês) para saber mais.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Compras',
        faq: [
          { q: 'Como restauro uma compra?', a: 'Nas «Definições» da app, abra «Progresso Premium» e toque em «Restaurar». Confirme que tem sessão iniciada na App Store com a conta Apple com que fez a compra.' },
          { q: 'Como cancelo uma assinatura?', a: 'As assinaturas são geridas pela Apple. No iPhone ou iPad, abra Definições, toque no seu nome e depois em Assinaturas. Cancele pelo menos 24 horas antes da renovação para evitar a cobrança seguinte.' },
          { q: 'A Partilha com a família funciona?', a: 'Sim. A Partilha com a família está ativada para todas as compras e assinaturas.' },
          { q: 'Como peço um reembolso?', a: 'Só a Apple pode fazer reembolsos, através de [reportaproblem.apple.com](https://reportaproblem.apple.com/). Se algo não estiver a funcionar, escreva-nos primeiro e faremos os possíveis para resolver.' },
        ],
      },
    ],
    contactTitle: 'Ainda precisa de ajuda?',
    contactBody: 'Envie um e-mail para support@shayesapps.com com perguntas, erros que tenha encontrado ou ideias. Lemos todas as mensagens e respondemos dentro de poucos dias.',
  },


  resolutions,
  calculators,

  // Tracker names as the app's pt-PT screenshot demo and onboarding write them;
  // the other fields are the app's own pt-PT strings.
  demo: {
    savings: 'Fundo de emergência',
    debt: 'Dívida do cartão',
    books: 'Livros lidos',
    distance: 'Quilómetros corridos',
    water: 'Água',
    weight: 'Peso',
    practice: 'Praticar inglês',
    booksProgress: '{value} / {target} livros',
    glassesProgress: '{value} / {target} copos',
    minutesProgress: '{value} / {target} minutos',
    perDay: '{amount}/dia',
    onTrack: 'Em dia',
    daysAhead: '14 dias de avanço',
    due: 'Prazo: {date}',
    paceByDue: 'Precisa de {pace} para terminar até {date}.',
    finishAtPace: 'Ao seu ritmo de {pace}, vai terminar no dia {date}.',
    recentPace: 'Ritmo recente',
    scopes: ['Dia', 'Semana', 'Mês', 'Ano', 'Tudo'],
    listLabel: 'Exemplos de contadores na app Progresso',
  },

  screenAlt: {
    list: 'A lista de contadores da app Progresso, com objetivos de poupança, leitura, corrida e peso',
    forecast: 'Um objetivo de poupança na app Progresso, com a previsão e a data de conclusão',
    'due-date': 'Um objetivo de leitura com o prazo e o ritmo necessário para terminar a tempo',
    debt: 'Um contador de pagamento de dívidas, com o gráfico de tendência e o histórico',
    'quick-actions': 'As ações rápidas de um contador na app Progresso',
    widgets: 'Widgets da app Progresso no ecrã principal do iPhone',
    habits: 'Um contador diário de água que recomeça do zero todos os dias',
  },

  labels: {
    readMore: 'Todas as funcionalidades',
    lastUpdated: 'Última atualização',
    version: 'Versão',
  },
};

export default content;
