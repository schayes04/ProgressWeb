// Spanish (Mexico) copy, for every Latin American storefront. Terms and voice
// ("tú"; meta, Agregar, Configuración) follow the app's TRANSLATION_GLOSSARY.md;
// feature wording follows the 9.0 App Store text. Search terms from the listing:
// contador de hábitos, metas, ahorro, deudas, alcancía, cochinito, retos.

import type { SiteContent } from './types';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progreso: contador de hábitos y metas para iPhone y Mac',
      description: 'Ahorro, deudas, libros, ejercicio o hábitos: ponle fecha límite a tu meta y Progreso te dice cuánto hacer cada día y cuándo la vas a cumplir.',
    },
    heroBefore: 'Sigue tus metas y descubre ',
    heroAccent: 'el día en que las cumplirás',
    heroAfter: '',
    intro: 'Cumple las metas que te propongas este año. Progreso lleva la cuenta de todo lo que puedas contar: ahorros, libros, kilómetros, entrenamientos, hábitos… y te muestra de un vistazo cuánto has avanzado.',
    facts: ['Widgets en la pantalla de inicio y la bloqueada', 'Se sincroniza con iCloud', 'En 10 idiomas'],
    newKicker: 'Nuevo en Progreso 9',
    newTitle: 'Sabrás todos los días si vas a tiempo',
    newBody: 'Ponle fecha límite a una meta y Progreso calcula cuánto necesitas cada día. Registra tus avances sobre la marcha y descubre si vas adelantado o atrasado y cuándo terminarás.',
    newPoints: [
      { title: 'Pronósticos de metas', body: 'Conoce tu ritmo, si vas adelantado o atrasado y el día en que alcanzarás tu meta.' },
      { title: 'Fechas límite y ritmo diario', body: 'Sabrás exactamente cuánto te toca hacer hoy para terminar a tiempo.' },
      { title: 'Una nueva página de seguimiento', body: 'Tus tendencias y todo tu historial en un solo lugar, por día, semana, mes, año o de todo el tiempo.' },
    ],
    newLink: 'Todo lo nuevo en Progreso 9',
    trackTitle: 'Sigue todo lo que puedas contar',
    trackIntro: 'Dinero, tiempo, distancia, peso, libros, páginas, vasos de agua, pasos o una unidad que tú inventes. Si se puede contar, Progreso lo puede seguir.',
    trackItems: [
      { title: 'Ahorro', body: 'Llenar el cochinito, armar un fondo de emergencia o ahorrar para un viaje' },
      { title: 'Deudas', body: 'Liquidar la tarjeta de crédito antes de la fecha que elijas' },
      { title: 'Lectura', body: 'Leer 24 libros este año o 20 páginas al día' },
      { title: 'Correr y ejercicio', body: 'Correr 800 kilómetros o entrenar tres veces por semana' },
      { title: 'Agua', body: 'Tomar 8 vasos al día, empezando de cero cada mañana' },
      { title: 'Peso', body: 'Bajar 7 kilos a un ritmo constante' },
      { title: 'Hábitos y práctica', body: 'Practicar guitarra o un idioma unas horas a la semana' },
      { title: 'Lo que quieras', body: 'Contar rayitas, ventas, suscriptores u horas de estudio' },
    ],
    widgetsKicker: 'Widgets y acciones rápidas',
    widgetsTitle: 'Registra tu avance con un toque',
    widgetsBody: 'Pon tus seguimientos en la pantalla de inicio o en la pantalla bloqueada y actualízalos desde el mismo widget. En la app, las acciones rápidas suman, restan o completan con un solo toque.',
    widgetsPoints: [
      'Widgets para la pantalla de inicio, la pantalla bloqueada y el escritorio de la Mac',
      'Dos acciones rápidas en cada seguimiento, como +1 libro o +$2,000',
      'Siri y Atajos actualizan un seguimiento sin abrir la app',
    ],
    moreTitle: 'Todo lo demás que necesitas',
    more: [
      { title: 'Metas que se reinician', body: 'Diarias, semanales, mensuales, trimestrales o anuales, y vuelven a empezar solas.' },
      { title: 'Tendencias e historial', body: 'Gráficas de todos tus registros por día, semana, mes, año o de todo el tiempo.' },
      { title: 'Unidades a tu medida', body: 'Monedas, tiempo, peso, distancia, libros, páginas, vasos, pasos o las que tú quieras.' },
      { title: 'Recordatorios', body: 'Un aviso para registrar tu avance en los días que te funcionen.' },
      { title: 'Hazla tuya', body: 'Categorías, colores, temas e íconos de la app.' },
      { title: 'iPhone, iPad y Mac', body: 'Tus seguimientos se mantienen sincronizados en todos tus dispositivos con iCloud.' },
    ],
    faqTitle: 'Preguntas',
    faq: [
      { q: '¿Qué puedo seguir con Progreso?', a: 'Todo lo que se pueda contar: dinero ahorrado o deudas pagadas, libros o páginas leídas, kilómetros corridos, entrenamientos, vasos de agua, tu peso, horas de práctica o una unidad con el nombre que quieras. Cada seguimiento tiene un valor actual y un valor meta, y puede tener fecha límite o reiniciarse cada día, semana, mes, trimestre o año.' },
      { q: '¿Cómo funcionan los pronósticos de metas?', a: 'Progreso calcula tu ritmo reciente con base en tus registros. Con él te muestra si vas adelantado o atrasado y el día en que alcanzarás tu meta si sigues así. Si la meta tiene fecha límite, también te dice cuánto necesitas cada día para terminar a tiempo.' },
      { q: '¿Progreso funciona en iPad y Mac?', a: 'Sí. Progreso funciona en iPhone y iPad con iOS 17 o posterior y en Mac con macOS 14 Sonoma o posterior, y tus seguimientos se sincronizan entre ellos con iCloud.' },
      { q: '¿En qué idiomas está Progreso?', a: 'En español, inglés, alemán, francés, portugués, ruso, japonés, coreano y chino simplificado y tradicional.' },
    ],
    ctaTitle: 'Empieza a cumplir tus metas',
    ctaBody: 'Progreso para iPhone, iPad y Mac.',
  },

  features: {
    meta: {
      title: 'Funciones: pronósticos, widgets y más | Progreso',
      description: 'Pronósticos de metas, fechas límite con ritmo diario, gráficas de tendencias, widgets, acciones rápidas, recordatorios y sincronización con iCloud.',
    },
    h1: 'Todo lo que puede hacer Progreso',
    intro: 'Progreso sigue todo lo que puedas contar y te muestra cuánto has avanzado. Aquí están todas sus funciones, empezando por lo nuevo de Progreso 9.',
    sections: [
      {
        title: 'Pronósticos de metas',
        body: 'Progreso calcula tu ritmo con base en tus registros y te muestra si vas adelantado o atrasado y el día en que alcanzarás tu meta.',
        points: ['Tu ritmo reciente, por día o por semana', 'Cuántos días de adelanto o de atraso llevas', 'Una fecha de llegada que se actualiza con cada registro'],
        screen: 'forecast',
        isNew: true,
      },
      {
        title: 'Fechas límite y ritmo diario',
        body: 'Ponle fecha límite a una meta y Progreso te muestra exactamente cuánto necesitas cada día para terminar a tiempo.',
        points: ['Fecha de inicio y fecha límite para cualquier meta', 'El ritmo diario en tu lista de seguimientos', 'Cambia la fecha y el ritmo se actualiza'],
        screen: 'due-date',
        isNew: true,
      },
      {
        title: 'Tendencias e historial',
        body: 'La página de seguimiento rediseñada reúne tu progreso, tus tendencias y todos tus registros en un solo lugar.',
        points: ['Gráficas por día, semana, mes, año o de todo el tiempo', 'Todos los registros, con su nota, listos para editar', 'Los reinicios, marcados en la gráfica'],
        screen: 'debt',
        isNew: true,
      },
      {
        title: 'Acciones rápidas',
        body: 'Cada seguimiento tiene dos acciones rápidas que suman, restan o completan con un toque, así que registrar toma segundos.',
        points: ['Suma o resta una cantidad fija, o escribe la que quieras', 'Completa una meta con un toque', 'Mantén presionado un seguimiento en iPhone y iPad, o haz clic secundario en la Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgets',
        body: 'Ve tus seguimientos en la pantalla de inicio, la pantalla bloqueada y el escritorio de la Mac, y registra tu avance desde el mismo widget.',
        points: ['Barras o gráficas, de uno o varios seguimientos', 'Acciones rápidas en el mismo widget', 'Widgets de la pantalla bloqueada que muestran tu avance de un vistazo'],
        screen: 'widgets',
      },
      {
        title: 'Metas que se reinician',
        body: 'Para las metas que se repiten, un seguimiento puede volver a empezar solo y guardar cada periodo anterior en su historial.',
        points: ['Reinicios diarios, semanales, mensuales, trimestrales o anuales', 'Elige qué día empieza tu semana o tu mes', 'Los periodos anteriores se quedan en el historial'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Y todavía hay más',
    more: [
      { title: 'Unidades a tu medida', body: 'Monedas, tiempo, peso, distancia, libros, páginas, vasos, pasos o una unidad con el nombre que quieras.' },
      { title: 'Recordatorios', body: 'Un aviso para registrar tu avance cada día, cada semana o en los días que te funcionen.' },
      { title: 'Siri y Atajos', body: 'Aumenta, disminuye o establece un seguimiento, o revisa cómo va, sin abrir la app.' },
      { title: 'Categorías y archivo', body: 'Agrupa tus seguimientos en categorías y archiva los que ya terminaste.' },
      { title: 'Hazla tuya', body: 'Colores para cada seguimiento, tema claro u oscuro y el ícono de la app que prefieras.' },
      { title: 'iPhone, iPad y Mac', body: 'Tus seguimientos se mantienen sincronizados en todos tus dispositivos con iCloud.' },
      { title: 'Comparte tu progreso', body: 'Comparte una tarjeta con el progreso de cualquier seguimiento, con gráfica si quieres.' },
      { title: 'Importar y exportar', body: 'Guarda tus seguimientos en un archivo y recupéralos en cualquier dispositivo.' },
    ],
  },

  whatsNew: {
    meta: {
      title: 'Lo nuevo en Progreso 9: pronósticos y fechas límite',
      description: 'Progreso 9 es nuestra actualización más grande: pronósticos de metas, fechas límite con ritmo diario, nueva página de seguimiento y ahora en español.',
    },
    h1: 'Lo nuevo en Progreso 9',
    intro: 'Progreso 9 es nuestra actualización más grande hasta ahora. Responde la pregunta que trae toda meta: ¿sí la voy a lograr?',
    versionLine: 'Versión 9.0 para iPhone, iPad y Mac',
    items: [
      {
        title: 'Pronósticos de metas',
        body: 'Conoce tu ritmo, si vas a tiempo y el día en que terminarás. El pronóstico se actualiza con cada registro, así siempre sabes cómo vas.',
        points: ['Tu ritmo reciente, por día o por semana', 'Días de adelanto o de atraso', 'El día en que alcanzarás tu meta'],
        screen: 'forecast',
      },
      {
        title: 'Fechas límite',
        body: 'Ponle fecha límite a cualquier meta y Progreso calcula cuánto necesitas cada día para terminar a tiempo.',
        points: ['Elige una fecha de inicio y una fecha límite', 'El ritmo de hoy en tu lista de seguimientos', 'Para metas que suben o que bajan'],
        screen: 'due-date',
      },
      {
        title: 'Página de seguimiento rediseñada',
        body: 'Tu progreso, tus tendencias y todo tu historial ahora están en una sola página, con gráficas por día, semana, mes, año o de todo el tiempo.',
        points: ['Las tendencias arriba y el historial abajo', 'Edita cualquier registro y su nota', 'Los reinicios, marcados en la gráfica'],
        screen: 'debt',
      },
    ],
    languagesTitle: 'Progreso ya habla español',
    languagesBody: 'Progreso ya está en español, y también en alemán, francés, portugués, ruso, japonés, coreano y chino. Este sitio, también.',
    alsoTitle: 'También en esta versión',
    also: ['Correcciones de errores y mejoras de rendimiento'],
  },

  support: {
    meta: {
      title: 'Centro de ayuda de Progreso: metas, widgets e iCloud',
      description: 'Respuestas a las dudas más comunes sobre Progreso: crear seguimientos, fechas límite y pronósticos, widgets, iCloud, compras y cómo contactarnos.',
    },
    h1: 'Centro de ayuda',
    intro: 'Respuestas a las preguntas más comunes sobre Progreso. Si no encuentras la tuya, escríbenos y te responderemos en unos días.',
    jumpTo: 'Ir a',
    sections: [
      {
        id: 'primeros-pasos',
        title: 'Primeros pasos',
        faq: [
          { q: '¿Cómo agrego un seguimiento?', a: 'Toca + en la pestaña Progreso. Ponle nombre, una unidad, un valor actual y un valor meta. Si quieres, agrega una fecha límite, un reinicio, acciones rápidas, una categoría y colores.' },
          { q: '¿Cómo registro mi avance?', a: 'Toca un seguimiento y agrega un registro que aumente, disminuya o establezca su valor. Para ir más rápido, mantén presionado un seguimiento (o haz clic secundario en la Mac) y usa sus acciones rápidas, o usa un widget.' },
          { q: '¿Una meta puede ir hacia abajo?', a: 'Sí. Pon un valor meta menor que el valor inicial, como harías con el peso que quieres bajar o la deuda que te falta pagar, y Progreso sigue cómo va bajando.' },
          { q: '¿Cómo ordeno los seguimientos en categorías?', a: 'Edita un seguimiento y elige una categoría, o crea categorías en Configuración. Para mantener la lista ordenada, archiva los seguimientos que ya terminaste; se quedan en el archivo con su historial.' },
          { q: '¿En qué dispositivos funciona Progreso?', a: 'En iPhone y iPad con iOS 17 o posterior, y en Mac con macOS 14 Sonoma o posterior.' },
        ],
      },
      {
        id: 'metas',
        title: 'Metas, fechas límite y pronósticos',
        faq: [
          { q: '¿Cómo pongo una fecha límite?', a: 'Edita el seguimiento y, en Plazo, elige una fecha de inicio y una fecha límite. Progreso te mostrará cuánto necesitas cada día para terminar a tiempo.' },
          { q: '¿Cómo se calcula el ritmo diario?', a: 'Progreso divide lo que te falta para llegar al valor meta entre los días que quedan hasta la fecha límite. En una meta que se reinicia, cuenta los días que faltan para el próximo reinicio.' },
          { q: '¿Por qué todavía no veo un pronóstico?', a: 'Para hacer un pronóstico, el seguimiento necesita un valor meta y registros en al menos tres días distintos, así puede calcular tu ritmo. Sigue registrando y aparecerá en la página del seguimiento.' },
          { q: '¿Qué pasa cuando un seguimiento se reinicia?', a: 'El día del reinicio, el seguimiento regresa a su valor inicial y empieza un periodo nuevo. Los periodos anteriores se quedan en el historial, para que veas cómo te fue en cada uno.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgets y Atajos',
        faq: [
          { q: '¿Cómo agrego un widget de Progreso?', a: 'Mantén presionada una zona vacía de la pantalla de inicio, toca Editar, luego Agregar widget, y elige Progreso. Para elegir sus seguimientos, mantén presionado el widget y toca Editar widget. Apple explica los pasos para la [pantalla de inicio y la pantalla bloqueada del iPhone](https://support.apple.com/es-mx/118610) y para el [escritorio de la Mac](https://support.apple.com/es-mx/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Progreso no aparece en la lista de widgets', a: 'Abre Progreso al menos una vez después de instalarla y reinicia el dispositivo.' },
          { q: 'Mi widget no se actualiza', a: 'Reinicia el dispositivo y revisa que tengas la versión más reciente de Progreso y de iOS, iPadOS o macOS.' },
          { q: '¿Puedo actualizar un seguimiento con Siri?', a: 'Sí. Progreso agrega acciones a la app Atajos para aumentar, disminuir o establecer el valor de un seguimiento y revisar cómo va. Puedes usarlas con Siri, desde la pantalla de inicio o en tus propios atajos.' },
        ],
      },
      {
        id: 'sincronizacion',
        title: 'Sincronización y tus datos',
        faq: [
          { q: 'Mis seguimientos no se sincronizan entre dispositivos', a: 'En cada dispositivo, revisa que hayas iniciado sesión con la misma cuenta de Apple y que Progreso esté activada en la configuración de iCloud. Asegúrate de tener espacio suficiente en iCloud, actualiza Progreso y el sistema, y reinicia tus dispositivos.' },
          { q: '¿Puedo respaldar mis seguimientos?', a: 'Sí. En Configuración, elige Exportar seguimientos para guardarlos en un archivo, e Importar seguimientos para recuperarlos en cualquier dispositivo.' },
          { q: '¿Cómo elimino todos mis datos?', a: 'En Configuración, elige Eliminar todos los datos. Se borran todos los seguimientos y registros y no se puede deshacer, así que exporta un respaldo antes si crees que los vas a querer después.' },
          { q: '¿Progreso recopila mis datos?', a: 'Progreso no recopila ningún dato de identificación personal. Tus seguimientos se sincronizan con tu propia cuenta de iCloud. Consulta los detalles en la [política de privacidad](/policies/) (en inglés).' },
        ],
      },
      {
        id: 'compras',
        title: 'Compras',
        faq: [
          { q: '¿Cómo restauro una compra?', a: 'En Configuración, abre Progreso Premium y toca Restaurar. Revisa que hayas iniciado sesión en el App Store con la cuenta de Apple con la que compraste.' },
          { q: '¿Cómo cancelo una suscripción?', a: 'Apple administra las suscripciones. En el iPhone o el iPad, abre Configuración, toca tu nombre y luego Suscripciones. Cancela al menos 24 horas antes de la renovación para que no se cobre el siguiente periodo.' },
          { q: '¿Funciona Compartir en familia?', a: 'Sí. Compartir en familia está activado para todas las compras y suscripciones.' },
          { q: '¿Cómo pido un reembolso?', a: 'Solo Apple puede hacer reembolsos, desde [reportaproblem.apple.com](https://reportaproblem.apple.com/). Si algo no funciona, escríbenos primero y haremos lo posible por solucionarlo.' },
        ],
      },
    ],
    contactTitle: '¿Necesitas más ayuda?',
    contactBody: 'Escribe a support@shayesapps.com con tus dudas, errores o ideas. Leemos todos los mensajes y respondemos en unos días.',
  },

  press: {
    meta: {
      title: 'Kit de prensa de Progreso: contador de hábitos y metas',
      description: 'Descarga el kit de prensa de Progreso con el ícono y capturas de pantalla, y los datos clave de Progreso 9 para iPhone, iPad y Mac.',
    },
    h1: 'Kit de prensa',
    intro: 'Todo lo que necesitas para escribir sobre Progreso. Para cualquier otra cosa, escríbenos.',
    facts: [
      { label: 'Desarrollador', value: 'Shayes Apps' },
      { label: 'Plataformas', value: 'iPhone, iPad y Mac' },
      { label: 'Requiere', value: 'iOS 17 o macOS 14' },
      { label: 'Versión más reciente', value: 'Progreso 9' },
      { label: 'Idiomas', value: '10' },
      { label: 'Categoría', value: 'Productividad' },
    ],
    aboutTitle: 'Acerca de Progreso',
    about: [
      'Progreso (Progress en inglés) es una app para seguir metas y hábitos en iPhone, iPad y Mac. Lleva la cuenta de todo lo que se pueda contar, de ahorros y libros a kilómetros y entrenamientos, y muestra de un vistazo cuánto has avanzado.',
      'Progreso 9 agrega pronósticos de metas, que muestran tu ritmo, si vas a tiempo y el día en que terminarás, y fechas límite que calculan cuánto hacer cada día. Progreso es de Shayes Apps, que también hace Countdowns y Recurrence.',
    ],
    kitTitle: 'Descarga el kit de prensa',
    kitBody: 'El ícono de la app, un banner y capturas de pantalla, con y sin marco, en un archivo zip (versión en inglés de la app).',
    kitLink: 'Descargar kit de prensa (zip)',
    contactTitle: 'Contacto de prensa',
    contactBody: 'support@shayesapps.com',
  },

  demo: {
    savings: 'Fondo de emergencia',
    debt: 'Pagar la tarjeta de crédito',
    books: 'Libros leídos',
    distance: 'Kilómetros corridos',
    water: 'Agua',
    weight: 'Peso',
    practice: 'Práctica de inglés',
    booksProgress: '{value} / {target} libros',
    glassesProgress: '{value} / {target} vasos',
    minutesProgress: '{value} / {target} minutos',
    perDay: '{amount}/día',
    onTrack: 'A tiempo',
    daysAhead: '14 días de adelanto',
    due: 'Vence el {date}',
    paceByDue: '{pace} para terminar el {date}.',
    finishAtPace: 'A tu ritmo de {pace}, terminarás el {date}.',
    recentPace: 'Ritmo reciente',
    scopes: ['Día', 'Semana', 'Mes', 'Año', 'Todo'],
    listLabel: 'Seguimientos de ejemplo en Progreso',
  },

  screenAlt: {
    list: 'La lista de seguimientos de Progreso con metas de ahorro, lectura, carrera y peso',
    forecast: 'Una meta de ahorro en Progreso con su pronóstico y fecha de llegada',
    'due-date': 'Una meta con fecha límite y el ritmo que necesita cada día',
    debt: 'Un seguimiento para pagar una deuda con su gráfica de tendencia e historial',
    'quick-actions': 'Acciones rápidas de un seguimiento en Progreso',
    widgets: 'Widgets de Progreso en la pantalla de inicio del iPhone',
    habits: 'Una meta diaria de agua que empieza de cero cada día',
  },

  labels: {
    newInVersion: 'Nuevo en 9',
    readMore: 'Todas las funciones',
    lastUpdated: 'Última actualización',
    version: 'Versión',
  },
};

export default content;
