// European Portuguese copy (Portugal). Formal address without "você" (o seu,
// toque, escolha), as Apple Portugal writes; "a app", ecrã principal, ecrã
// bloqueado, secretária do Mac, Definições, Assinaturas, conta Apple and
// Guardado em iCloud follow Apple's pt-PT support articles. The app has no pt-PT
// translation and shows its Brazilian Portuguese screens in Portugal, so in-app
// words come from the pt-BR files and stand in «»: «Ajustes» (the app's own
// settings, not the Definições app), «Exportar rastreadores», «Progresso
// Premium», the «Progresso» tab. Terms: rastreador (as in the app), objetivo for
// a goal, valor da meta for its target, data-limite, ações rápidas, widget,
// Centro de ajuda. Search terms: app de objetivos, app de hábitos, poupar
// dinheiro, mealheiro, desafio das 52 semanas, resoluções de Ano Novo.

import type { SiteContent } from './types';
import resolutions from './resolutions/pt-PT';
import calculators from './calculators/pt-PT';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progresso: app de objetivos e hábitos para iPhone e Mac',
      description: 'Poupe dinheiro, pague dívidas, leia mais e acompanhe hábitos. Defina uma data-limite e o Progresso mostra quanto fazer por dia e quando vai terminar.',
    },
    heroBefore: 'A app de objetivos que lhe mostra ',
    heroAccent: 'o dia em que vai lá chegar',
    heroAfter: '',
    intro: 'Cumpra os objetivos que definiu para este ano. O Progresso acompanha tudo o que se pode contar, das poupanças e dos livros aos quilómetros e treinos, e mostra de relance quanto já avançou.',
    heroChips: { savings: 'Poupanças', debt: 'Pagar dívidas', reading: 'Leitura', running: 'Corrida', water: 'Água', weight: 'Peso', habits: 'Hábitos' },
    forecastKicker: 'Previsões e datas-limite',
    forecastTitle: 'Saiba todos os dias se está no bom caminho',
    forecastBody: 'Dê uma data-limite a um objetivo e o Progresso calcula quanto precisa de fazer por dia. Registe à medida que avança e veja se está adiantado ou atrasado, e quando vai terminar.',
    forecastPoints: [
      { title: 'Previsões de objetivos', body: 'Veja o seu ritmo, se está adiantado ou atrasado e o dia em que vai atingir a meta.' },
      { title: 'Datas-limite e ritmo diário', body: 'Saiba exatamente quanto fazer hoje para terminar a tempo.' },
    ],
    trackTitle: 'Acompanhe tudo o que se pode contar',
    trackIntro: 'Dinheiro, tempo, distância, peso, livros, páginas, copos de água, passos ou uma unidade criada por si. Tudo o que se conta, o Progresso acompanha.',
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
    widgetsBody: 'Coloque os seus rastreadores no ecrã principal ou no ecrã bloqueado e atualize-os diretamente no widget. Na app, as ações rápidas somam, subtraem ou concluem com um único toque.',
    widgetsPoints: [
      'Widgets para o ecrã principal, o ecrã bloqueado e a secretária do Mac',
      'Duas ações rápidas em cada rastreador, como +1 livro ou +100 €',
      'A Siri e os Atalhos atualizam um rastreador sem abrir a app',
    ],
    moreTitle: 'Tudo o resto de que precisa',
    more: [
      { title: 'Objetivos que se reiniciam', body: 'Metas diárias, semanais, mensais, trimestrais ou anuais que recomeçam sozinhas.' },
      { title: 'Tendências e histórico', body: 'Gráficos de cada registo por dia, semana, mês, ano ou desde sempre.' },
      { title: 'Unidades à medida', body: 'Moedas, tempo, peso, distância, livros, páginas, copos, passos ou as suas próprias unidades.' },
      { title: 'Lembretes', body: 'Um empurrãozinho para registar o seu progresso nos dias que lhe derem mais jeito.' },
      { title: 'À sua maneira', body: 'Categorias, cores, temas e ícones da app.' },
      { title: 'iPhone, iPad e Mac', body: 'Os seus rastreadores ficam sincronizados em todos os seus dispositivos através de iCloud.' },
    ],
    faqTitle: 'Perguntas',
    faq: [
      { q: 'O que posso acompanhar com o Progresso?', a: 'Tudo o que se pode contar: dinheiro poupado ou dívidas pagas, livros ou páginas lidos, quilómetros corridos, treinos, copos de água, peso, horas de prática ou uma unidade criada por si. Cada rastreador tem um valor atual e um valor da meta, e pode ter uma data-limite ou reiniciar-se a cada dia, semana, mês, trimestre ou ano.' },
      { q: 'Como funcionam as previsões de objetivos?', a: 'O Progresso calcula o seu ritmo recente a partir dos registos que faz. Com base nisso, mostra se está adiantado ou atrasado e o dia em que vai atingir a meta se continuar assim. Se der uma data-limite ao objetivo, mostra também quanto precisa de fazer por dia para terminar a tempo.' },
      { q: 'O Progresso funciona no iPad e no Mac?', a: 'Sim. O Progresso funciona no iPhone e no iPad com iOS 17 ou posterior e no Mac com macOS 14 Sonoma ou posterior, e os seus rastreadores sincronizam-se entre eles através de iCloud.' },
      { q: 'Em que idiomas está disponível o Progresso?', a: 'Em inglês, alemão, francês, espanhol (de Espanha e do México), português do Brasil, russo, japonês, coreano e chinês simplificado e tradicional. Num dispositivo em português de Portugal, a app aparece em português do Brasil.' },
    ],
    ctaTitle: 'Comece a acompanhar os seus objetivos',
    ctaBody: 'Progresso para iPhone, iPad e Mac.',
  },

  features: {
    meta: {
      title: 'Funcionalidades: previsões, widgets e muito mais | Progresso',
      description: 'Previsões de objetivos, datas-limite com ritmo diário, gráficos, widgets, ações rápidas, lembretes e sincronização com iCloud: tudo o que o Progresso faz.',
    },
    h1: 'Tudo o que o Progresso faz',
    intro: 'O Progresso acompanha tudo o que se pode contar e mostra quanto já avançou. Conheça todas as funcionalidades, das previsões de objetivos aos widgets.',
    sections: [
      {
        title: 'Previsões de objetivos',
        body: 'O Progresso calcula o seu ritmo a partir dos registos que faz e mostra se está adiantado ou atrasado e o dia em que vai atingir a meta.',
        points: ['O seu ritmo recente, por dia ou por semana', 'Quantos dias está adiantado ou atrasado', 'Uma data de conclusão que se atualiza a cada registo'],
        screen: 'forecast',
      },
      {
        title: 'Datas-limite e ritmo diário',
        body: 'Dê uma data-limite a um objetivo e o Progresso mostra exatamente quanto precisa de fazer por dia para terminar a tempo.',
        points: ['Uma data de início e uma data-limite para qualquer objetivo', 'O ritmo diário diretamente na lista de rastreadores', 'Mude a data e o ritmo atualiza-se'],
        screen: 'due-date',
      },
      {
        title: 'Tendências e histórico',
        body: 'A página do rastreador reúne o seu progresso, as suas tendências e todos os registos num só lugar.',
        points: ['Gráficos por dia, semana, mês, ano ou desde sempre', 'Cada registo, com a respetiva nota, pronto a editar', 'Reinícios assinalados no gráfico'],
        screen: 'debt',
      },
      {
        title: 'Ações rápidas',
        body: 'Cada rastreador tem duas ações rápidas que somam, subtraem ou concluem com um toque, por isso registar demora segundos.',
        points: ['Some ou subtraia um valor fixo, ou escreva outro valor', 'Conclua um objetivo com um toque', 'Toque e mantenha premido um rastreador no iPhone e no iPad, ou clique nele com o botão direito no Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgets',
        body: 'Veja os seus rastreadores no ecrã principal, no ecrã bloqueado e na secretária do Mac, e registe o progresso diretamente no widget.',
        points: ['Barras de progresso ou gráficos, para um ou vários rastreadores', 'Ações rápidas dentro do widget', 'Widgets do ecrã bloqueado que mostram o progresso de relance'],
        screen: 'widgets',
      },
      {
        title: 'Objetivos que se reiniciam',
        body: 'Para metas que se repetem, um rastreador pode recomeçar sozinho e guardar cada período anterior no histórico.',
        points: ['Reinícios diários, semanais, mensais, trimestrais ou anuais', 'Escolha o dia em que começa a sua semana ou o seu mês', 'Os períodos anteriores ficam no histórico'],
        screen: 'habits',
      },
    ],
    moreTitle: 'E há mais',
    more: [
      { title: 'Unidades à medida', body: 'Moedas, tempo, peso, distância, livros, páginas, copos, passos ou uma unidade criada por si.' },
      { title: 'Lembretes', body: 'Um empurrãozinho para registar o seu progresso todos os dias, todas as semanas ou nos dias que lhe derem mais jeito.' },
      { title: 'Siri e Atalhos', body: 'Aumente, diminua ou defina o valor de um rastreador, ou consulte o progresso, sem abrir a app.' },
      { title: 'Categorias e arquivo', body: 'Agrupe os rastreadores em categorias e arquive os que já concluiu.' },
      { title: 'À sua maneira', body: 'Escolha cores para cada rastreador, um tema claro ou escuro e um ícone para a app.' },
      { title: 'iPhone, iPad e Mac', body: 'Os seus rastreadores ficam sincronizados em todos os seus dispositivos através de iCloud.' },
      { title: 'Partilhe o seu progresso', body: 'Partilhe um cartão com o progresso de qualquer rastreador, com um gráfico se quiser.' },
      { title: 'Importar e exportar', body: 'Guarde os seus rastreadores num ficheiro e recupere-os em qualquer dispositivo.' },
    ],
  },

  support: {
    meta: {
      title: 'Centro de ajuda do Progresso: objetivos, widgets e iCloud',
      description: 'Respostas às perguntas mais comuns sobre o Progresso: criar rastreadores, datas-limite e previsões, widgets, sincronização com iCloud, compras e contactos.',
    },
    h1: 'Centro de ajuda',
    intro: 'Respostas às perguntas mais frequentes sobre o Progresso. Se a sua não estiver aqui, escreva-nos e respondemos dentro de poucos dias.',
    jumpTo: 'Ir para',
    sections: [
      {
        id: 'getting-started',
        title: 'Primeiros passos',
        faq: [
          { q: 'Como adiciono um rastreador?', a: 'Toque em + no separador «Progresso». Dê ao rastreador um nome, uma unidade, um valor atual e um valor da meta. Também pode adicionar uma data-limite, um reinício periódico, ações rápidas, uma categoria e cores.' },
          { q: 'Como registo o meu progresso?', a: 'Toque num rastreador para o abrir e adicione um registo que aumente, diminua ou defina o valor. Para ir mais depressa, toque e mantenha premido o rastreador (ou clique nele com o botão direito no Mac) para usar as ações rápidas, ou use um widget.' },
          { q: 'Um objetivo pode diminuir em vez de aumentar?', a: 'Sim. Defina o valor da meta abaixo do valor inicial, como faria para o peso a perder ou a dívida por pagar, e o Progresso acompanha a descida.' },
          { q: 'Como organizo os rastreadores em categorias?', a: 'Edite um rastreador e escolha uma categoria, ou crie categorias nos «Ajustes» da app. Para arrumar a lista, arquive os rastreadores que já concluiu: ficam em «Arquivados» com todo o histórico.' },
          { q: 'Em que dispositivos funciona o Progresso?', a: 'No iPhone e no iPad com iOS 17 ou posterior, e no Mac com macOS 14 Sonoma ou posterior.' },
        ],
      },
      {
        id: 'goals',
        title: 'Objetivos, datas-limite e previsões',
        faq: [
          { q: 'Como defino uma data-limite?', a: 'Edite o rastreador e, em «Programação», defina uma data de início e uma data-limite. O Progresso passa a mostrar quanto precisa de fazer por dia para terminar a tempo.' },
          { q: 'Como é calculado o ritmo diário?', a: 'O Progresso divide o que falta para atingir a meta pelos dias que faltam até à data-limite. Num objetivo que se reinicia, usa os dias que faltam até ao próximo reinício.' },
          { q: 'Porque é que ainda não vejo uma previsão?', a: 'Para calcular o seu ritmo, a previsão precisa de um valor da meta e de registos em pelo menos três dias diferentes. Continue a registar e ela aparece na página do rastreador.' },
          { q: 'O que acontece quando um rastreador se reinicia?', a: 'No dia do reinício, o rastreador volta ao valor inicial e começa um novo período. Os períodos anteriores ficam no histórico, para que possa ver como correu cada um.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgets e Atalhos',
        faq: [
          { q: 'Como adiciono um widget do Progresso?', a: 'Toque e mantenha premida uma área vazia do ecrã principal, toque em Editar e depois em Adicionar widget, e escolha o Progresso. Para escolher os rastreadores, toque e mantenha premido o widget e escolha Editar widget. A Apple explica os passos para o [ecrã principal e o ecrã bloqueado do iPhone](https://support.apple.com/pt-pt/118610) e para a [secretária do Mac](https://support.apple.com/pt-pt/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'O Progresso não aparece na lista de widgets', a: 'Abra o Progresso pelo menos uma vez depois de o instalar e, em seguida, reinicie o dispositivo.' },
          { q: 'O meu widget não se atualiza', a: 'Reinicie o dispositivo e confirme que tem a versão mais recente do Progresso e do iOS, iPadOS ou macOS.' },
          { q: 'Posso atualizar um rastreador com a Siri?', a: 'Sim. O Progresso adiciona à app Atalhos ações que aumentam, diminuem ou definem o valor de um rastreador e consultam o progresso. Use-as com a Siri, a partir do ecrã principal ou nos seus próprios atalhos.' },
        ],
      },
      {
        id: 'sync',
        title: 'Sincronização e dados',
        faq: [
          { q: 'Os meus rastreadores não se sincronizam entre dispositivos', a: 'Em cada dispositivo, confirme que tem sessão iniciada com a mesma conta Apple e que o Progresso está ativado em Definições > [o seu nome] > iCloud > Guardado em iCloud (no Mac, Definições do Sistema > [o seu nome] > iCloud). Confirme que tem espaço suficiente em iCloud, atualize o Progresso e o software do dispositivo e reinicie os dispositivos.' },
          { q: 'Posso fazer uma cópia de segurança dos meus rastreadores?', a: 'Sim. Nos «Ajustes» da app, escolha «Exportar rastreadores» para os guardar num ficheiro, e «Importar rastreadores» para os recuperar em qualquer dispositivo.' },
          { q: 'Como apago todos os meus dados?', a: 'Nos «Ajustes» da app, escolha «Apagar todos os dados». Esta opção remove todos os rastreadores e registos e não pode ser anulada, por isso exporte antes uma cópia de segurança se achar que vai precisar deles mais tarde.' },
          { q: 'O Progresso recolhe os meus dados?', a: 'O Progresso não recolhe nenhuma informação de identificação pessoal. Os seus rastreadores sincronizam-se através da sua própria conta iCloud. Leia a [política de privacidade](/policies/) (em inglês) para saber mais.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Compras',
        faq: [
          { q: 'Como restauro uma compra?', a: 'Nos «Ajustes» da app, abra «Progresso Premium» e toque em «Restaurar». Confirme que tem sessão iniciada na App Store com a conta Apple com que fez a compra.' },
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

  // Tracker names in European Portuguese; the other fields mirror the app's
  // Brazilian Portuguese strings, which is what the app shows in Portugal.
  demo: {
    savings: 'Fundo de emergência',
    debt: 'Pagar o cartão de crédito',
    books: 'Livros lidos',
    distance: 'Quilómetros corridos',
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
    list: 'A lista de rastreadores do Progresso, com objetivos de poupança, leitura, corrida e peso',
    forecast: 'Um objetivo de poupança no Progresso, com a previsão e a data de conclusão',
    'due-date': 'Um objetivo de leitura com a data-limite e o ritmo necessário para terminar a tempo',
    debt: 'Um rastreador de pagamento de dívidas, com o gráfico de tendência e o histórico',
    'quick-actions': 'As ações rápidas de um rastreador no Progresso',
    widgets: 'Widgets do Progresso no ecrã principal do iPhone',
    habits: 'Um rastreador diário de água que recomeça do zero todos os dias',
  },

  labels: {
    readMore: 'Todas as funcionalidades',
    lastUpdated: 'Última atualização',
    version: 'Versão',
  },
};

export default content;
