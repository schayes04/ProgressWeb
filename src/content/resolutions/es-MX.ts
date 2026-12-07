// Propósitos de Año Nuevo, Spanish (Mexico), for every Latin American storefront.
// Voice ("tú"; meta, Agregar, celular) and terms follow the app's
// TRANSLATION_GLOSSARY.md; the Add Tracker words are the app's own es-419 strings.
// Search terms: propósitos de Año Nuevo, metas para el año, reto de ahorro de 52
// semanas, reto de lectura, bajar de peso, tomar más agua, hábitos.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Propósitos de Año Nuevo {year}: síguelos y cúmplelos | Progreso',
      description: 'Convierte tus propósitos para {year} en metas que puedes ver: una cifra, una fecha límite y el ritmo para lograrlo. Con plantillas para ahorrar, leer, correr y más.',
    },
    name: 'Propósitos de Año Nuevo',
    h1: 'Propósitos de Año Nuevo que duran todo el año',
    intro: 'Dale a cada propósito una cifra y una fecha. Progreso te muestra cuánto has avanzado, cuánto te toca hacer cada día y si vas bien para terminar el {date:12-31}.',
    whyTitle: 'Por qué los propósitos se apagan y cómo ayuda llevar el registro',
    whyBody: 'La mayoría de los propósitos no terminan con la decisión de dejarlos. Se apagan poco a poco, un día perdido tras otro, porque nada te avisa que te estás quedando atrás hasta que parece demasiado tarde para recuperarte. Llevar el registro te pone tu avance enfrente todos los días.',
    benefits: [
      { title: 'Una cifra, no un deseo', body: '“Leer más” se convierte en 24 libros antes del {date:12-31}. Una meta clara te dice exactamente cuándo lo lograste.' },
      { title: 'El ritmo de hoy', body: 'Progreso calcula cuánto necesitas cada día para terminar a tiempo y lo actualiza cada vez que registras algo.' },
      { title: 'Siempre a la vista', body: 'Los widgets de la pantalla de inicio y la pantalla de bloqueo dejan tus propósitos donde los ves todos los días.' },
    ],
    templatesTitle: 'Plantillas de propósitos',
    templatesIntro: 'Empieza con una meta ya pensada: los valores que tienes que poner en Progreso y lo que hace falta cada mes, cada semana y cada día.',
    stepsTitle: 'Prepara tus propósitos en tres pasos',
    steps: [
      { title: 'Elige de uno a tres propósitos', body: 'Menos metas reciben más atención. Empieza por las que más te importan este año.' },
      { title: 'Agrega un seguimiento para cada uno', body: 'Ponle un valor meta y el {date:12-31} como fecha límite, o una meta diaria o semanal que se reinicie sola.' },
      { title: 'Registra sobre la marcha', body: 'Toca una acción rápida o un widget cada vez que avances, y revisa tu ritmo una vez por semana.' },
    ],
    guideKicker: 'Guía',
    guideTitle: 'Cómo cumplir tus propósitos de Año Nuevo',
    guideBody: 'Ocho hábitos, respaldados por estudios, para que tus propósitos sigan vivos después de enero.',
    guideLink: 'Leer la guía',
    faqTitle: 'Preguntas',
    faq: [
      { q: '¿Cómo le doy seguimiento a mis propósitos de Año Nuevo?', a: 'Agrega un seguimiento en Progreso para cada propósito. Ponle un valor meta, como 24 libros o {money:5000}, y una fecha límite a fin de año. Registra cada avance y Progreso te muestra cuánto llevas y cuánto te falta cada día.' },
      { q: '¿Qué es un buen propósito de Año Nuevo?', a: 'Uno que puedas medir. En lugar de “ahorrar más”, elige una cantidad y una fecha. Un gran estudio sobre propósitos también encontró que las metas de empezar algo funcionan mejor que las de dejar algo, así que “salir a caminar todos los días” le gana a “estar menos tiempo sentado”.' },
      { q: '¿Y si me quedo atrás?', a: 'Sigue adelante. Tu ritmo diario se actualiza cada vez que registras algo, así que siempre sabes qué hace falta para ponerte al día. Si la meta ya no encaja con tu año, cámbiala o mueve la fecha límite. Una meta más pequeña que cumples vale más que una grande que abandonas.' },
      { q: '¿Puedo darle seguimiento a un propósito que se repite cada día o cada semana?', a: 'Sí. Haz que el seguimiento se reinicie a diario, cada semana o cada mes, por ejemplo para 8 vasos de agua al día o 3 entrenamientos a la semana. Empieza de cero solo y guarda cada período anterior en su historial.' },
      { q: '¿Tengo que empezar el {date:01-01}?', a: 'No. Un seguimiento puede empezar cualquier día, y su ritmo se calcula con los días que te quedan. Empezar a mediados de enero, o en marzo, funciona igual de bien.' },
    ],
    ctaTitle: 'Empieza tus propósitos para {year}',
    ctaBody: 'Progreso para iPhone, iPad y Mac.',
  },

  guide: {
    meta: {
      title: 'Cómo cumplir tus propósitos de Año Nuevo en {year} | Progreso',
      description: 'Ocho formas respaldadas por estudios de cumplir tus propósitos de Año Nuevo más allá de enero: hazlos medibles, calcula el ritmo y registra tu avance.',
    },
    name: 'Cómo cumplirlos',
    h1: 'Cómo cumplir tus propósitos de Año Nuevo',
    intro: 'En un gran estudio, el 55 % de las personas que se habían propuesto algo para el Año Nuevo dijeron haberlo cumplido un año después. Estos ocho hábitos te ayudan a estar entre ellas.',
    sections: [
      {
        title: 'Proponte menos cosas',
        body: ['Cada propósito compite por el mismo tiempo y la misma fuerza de voluntad. Elige de uno a tres que de verdad te importen este año y dales toda tu atención. Podrás agregar más cuando los primeros se hayan vuelto hábitos.'],
      },
      {
        title: 'Empieza algo en lugar de dejar algo',
        body: ['En un estudio con más de 1,000 personas, quienes se propusieron empezar algo tuvieron más éxito al cabo de un año que quienes intentaban dejar algo: 59 % contra 47 % ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). “Salir a caminar todos los días” funciona mejor que “estar menos tiempo sentado”.'],
      },
      {
        title: 'Conviértelo en una cifra y una fecha',
        body: ['“Ponerme en forma” es un deseo. “150 entrenamientos antes del {date:12-31}” es una meta que puedes comprobar. La cifra te dice cuándo lo lograste, y la fecha, a qué ritmo tienes que ir.'],
      },
      {
        title: 'Calcula el ritmo',
        body: ['Divide la meta entre las semanas o los días que tienes. Ahorrar {money:5000} en un año son unos {money:96} a la semana, y leer 24 libros son unas 20 páginas al día. Una cifra diaria o semanal es mucho más fácil de cumplir que una anual. Progreso hace estas cuentas por ti y las actualiza cada vez que registras algo.'],
      },
      {
        title: 'Lleva el registro de tu avance',
        body: ['Una revisión de 138 estudios encontró que las personas que daban seguimiento a su avance tenían más probabilidades de alcanzar sus metas, y que el efecto era mayor cuando lo anotaban o lo compartían ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Registra cada avance en cuanto lo hagas, mientras lo tienes fresco.'],
      },
      {
        title: 'Decide cuándo y dónde',
        body: ['Decide exactamente cuándo vas a actuar: “Después de cenar, voy a leer 20 minutos”. Una revisión de 94 estudios encontró que estos planes del tipo “si pasa esto, haré aquello” tienen un efecto entre moderado y grande para alcanzar metas ([Gollwitzer y Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Un recordatorio a esa hora también ayuda.'],
      },
      {
        title: 'Tenlo siempre a la vista',
        body: ['Lo que no se ve, se olvida. Pon tus seguimientos en un widget de la pantalla de inicio o de la pantalla de bloqueo para ver cómo vas cada vez que tomes el celular.'],
      },
      {
        title: 'Cuenta con los tropiezos y planea cómo retomarlo',
        body: ['Todo el mundo se salta algún día. Lo que importa es lo que haces después: intenta nunca fallar dos días seguidos. Si te quedas atrás, tu ritmo te dice exactamente qué hace falta para ponerte al día. Y si la meta ya no encaja con tu vida, cambia la cifra o la fecha en lugar de rendirte.'],
      },
    ],
    templatesTitle: 'Empieza con una plantilla',
  },

  templates: {
    savings: {
      meta: {
        title: 'Meta de ahorro: ahorra {money:5000} en {year} | Progreso',
        description: 'Plantilla para tu propósito de ahorro: ahorra {money:5000} en {year}, unos {money:96} a la semana. Mira el plan, prepáralo en Progreso y ve crecer tus ahorros.',
      },
      name: 'Ahorrar dinero',
      card: 'Ahorra {money:5000} antes de que termine el año',
      h1: 'Ahorra {money:5000} en {year}',
      intro: 'Una meta de ahorro es de los propósitos más fáciles de seguir, porque cada depósito es una cifra. Así se prepara, y esto es lo que hace falta cada mes, cada semana y cada día.',
      setup: 'Agrega un seguimiento en tu moneda con un valor meta de {money:5000} y el {date:12-31} como fecha límite. Progreso te muestra cuánto necesitas apartar cada día para lograrlo, y dos acciones rápidas registran un depósito con un toque.',
      pace: [
        { label: 'Cada mes', value: '{money:417}' },
        { label: 'Cada semana', value: '{money:96}' },
        { label: 'Cada día', value: '{money:14}' },
      ],
      paceNote: '¿Empiezas después del {date:01-01}? Progreso calcula el ritmo con los días que te quedan.',
      tips: [
        { title: 'Págate a ti primero', body: 'Programa una transferencia automática el día de pago y regístrala en Progreso ese mismo día.' },
        { title: 'Registra también las pequeñas victorias', body: 'El dinero que te ahorras al saltarte una compra por impulso cuenta. Pásalo a tus ahorros y regístralo.' },
        { title: 'Ponle el nombre de tu motivo', body: 'Llama al seguimiento por su propósito, como Fondo de emergencia o Viaje de verano. Una meta con sentido es más fácil de mantener.' },
      ],
      variant: { title: 'Prueba el reto de ahorro de 52 semanas', body: 'Ahorra {money:1} la primera semana, {money:2} la segunda y así sucesivamente, hasta {money:52} la semana 52. Pon como valor meta el total, {money:1378}, y registra lo que ahorras cada semana.' },
    },
    debt: {
      meta: {
        title: 'Seguimiento de deudas: paga {money:6000} en {year} | Progreso',
        description: 'Plantilla para pagar tus deudas: liquida {money:6000} en {year} con {money:500} al mes. Registra cada pago y descubre el día en que quedarás libre de deudas.',
      },
      name: 'Pagar deudas',
      card: 'Paga {money:6000} de deuda en un año',
      h1: 'Paga {money:6000} de deuda en {year}',
      intro: 'Ver cómo baja un saldo es de las cosas que más motivan. Sigue lo que ya pagaste, y cada pago hace avanzar tu progreso.',
      setup: 'Agrega un seguimiento que cuente desde {money:0} hasta la cantidad que quieres pagar, con el {date:12-31} como fecha límite, y registra cada pago cuando lo hagas. ¿Prefieres ver cómo baja el saldo? Pon como valor inicial lo que debes y como valor meta {money:0}.',
      pace: [
        { label: 'Cada mes', value: '{money:500}' },
        { label: 'Cada semana', value: '{money:115}' },
        { label: 'Cada día', value: '{money:16}' },
      ],
      paceNote: '¿Pagas más del mínimo? Registra también lo extra y verás cómo se adelanta la fecha en que terminas.',
      tips: [
        { title: 'Elige un método', body: 'Paga primero la deuda más pequeña para ganar impulso (el método bola de nieve), o la de mayor interés para pagar menos en total (el método avalancha).' },
        { title: 'Un seguimiento por deuda', body: 'Sigue cada tarjeta o préstamo por separado y agrúpalos en una categoría para verlos todos juntos.' },
        { title: 'Registra los pagos el día de pago', body: 'Un recordatorio mensual el día que te pagan mantiene el hábito.' },
      ],
      variant: { title: 'Sin deudas antes de una fecha', body: '¿Tienes una fecha en mente, como antes de una mudanza o de una boda? Ponla como fecha límite y Progreso te muestra cuánto necesitas pagar cada día para lograrlo.' },
    },
    reading: {
      meta: {
        title: 'Reto de lectura: lee 24 libros en {year} | Progreso',
        description: 'Plantilla para tu propósito de lectura: lee 24 libros en {year}, dos al mes. Registra cada libro, mira tu ritmo y sabrás si vas bien con tu reto de lectura.',
      },
      name: 'Leer más',
      card: 'Lee 24 libros este año',
      h1: 'Lee 24 libros en {year}',
      intro: 'Dos libros al mes suman 24 a fin de año. Registra cada libro que terminas y mira si vas adelantado en tu reto de lectura o tienes que acelerar.',
      setup: 'Agrega un seguimiento con Libros como unidad, un valor meta de 24 y el {date:12-31} como fecha límite. Toca la acción rápida cada vez que termines un libro. ¿Prefieres contar páginas? Elige Páginas como unidad.',
      pace: [
        { label: 'Cada mes', value: '2 libros' },
        { label: 'Cada semana', value: 'Unas 140 páginas' },
        { label: 'Cada día', value: 'Unas 20 páginas' },
      ],
      paceNote: 'Las páginas son para libros de unas 300 páginas.',
      tips: [
        { title: 'Lee todos los días a la misma hora', body: 'Diez páginas con el café de la mañana o antes de dormir suman un libro al mes.' },
        { title: 'Ten listo el siguiente libro', body: 'Elige tu próxima lectura antes de terminar la actual, para que no haya huecos entre libros.' },
        { title: 'Los audiolibros cuentan', body: 'Escuchar cuenta. Y un libro corto que te devuelva el hábito, también.' },
      ],
      variant: { title: 'Conviértelo en un hábito diario', body: 'Elige Páginas como unidad, pon un valor meta de 20 y haz que el seguimiento se reinicie a diario. Empieza de cero cada mañana.' },
    },
    running: {
      meta: {
        title: 'Corre {distance:1000} en {year}: meta para correr | Progreso',
        description: 'Plantilla para tu propósito de correr: {distance:1000} en {year}, unos {distance:19.2} a la semana. Registra cada carrera, mira tu ritmo y cuándo vas a llegar.',
      },
      name: 'Correr más',
      card: 'Corre {distance:1000} en un año',
      h1: 'Corre {distance:1000} en {year}',
      intro: '{distance:1000} en un año parece mucho. Repartido, son unos {distance:19.2} a la semana, o sea, tres o cuatro carreras tranquilas. Así puedes darle seguimiento.',
      setup: 'Agrega un seguimiento para tu distancia con un valor meta de {distance:1000} y el {date:12-31} como fecha límite. Registra cada carrera con una acción rápida de tu distancia habitual, o escribe la cifra exacta.',
      pace: [
        { label: 'Cada mes', value: '{distance:83.3}' },
        { label: 'Cada semana', value: '{distance:19.2}' },
        { label: 'Cada día', value: '{distance:2.7}' },
      ],
      paceNote: 'Casi nadie corre todos los días, así que fíjate en la cifra semanal y deja que tu pronóstico te diga si vas bien.',
      tips: [
        { title: 'Aumenta poco a poco', body: 'Muchos entrenadores recomiendan no aumentar la distancia semanal más de un 10 % de golpe.' },
        { title: 'Decide qué cuenta', body: 'Las caminatas, las excursiones y las carreras en caminadora pueden contar para una meta de distancia. Decide desde el principio qué vas a incluir.' },
        { title: 'Planea las semanas flojas', body: 'Las vacaciones y los resfriados pasan. Un poco más en las semanas buenas te da margen cuando necesitas parar.' },
      ],
      variant: { title: 'Cuenta carreras en lugar de distancia', body: '¿Vas empezando? Cuenta carreras, no kilómetros: elige Entrenamientos como unidad con un valor meta de 150, unas tres a la semana.' },
    },
    water: {
      meta: {
        title: 'Seguimiento de agua: toma 8 vasos al día | Progreso',
        description: 'Plantilla para tu propósito de tomar más agua: 8 vasos al día con un seguimiento que empieza de cero cada mañana. Registra cada vaso con un toque desde un widget.',
      },
      name: 'Tomar más agua',
      card: '8 vasos al día, todos los días',
      h1: 'Toma 8 vasos de agua al día',
      intro: 'Tomar más agua es un propósito que puedes cumplir cada día. Un seguimiento que se reinicia cada mañana te da una meta nueva, y un toque registra cada vaso.',
      setup: 'Agrega un seguimiento con Vasos como unidad y un valor meta de 8, y haz que se reinicie a diario. Con acciones rápidas de uno y dos vasos y un widget en la pantalla de inicio, registrar es cuestión de un toque.',
      pace: [
        { label: 'Cada día', value: '8 vasos' },
        { label: 'Cada semana', value: '56 vasos' },
        { label: 'En un año', value: '{n:2920} vasos' },
      ],
      paceNote: 'Ocho vasos es una meta común, no una regla. Cuánto necesitas depende de ti, así que elige la cifra que te funcione.',
      tips: [
        { title: 'Ten una botella a la vista', body: 'Una botella llena en tu escritorio es el recordatorio más fácil que existe.' },
        { title: 'Únelo a lo que ya haces', body: 'Un vaso al levantarte, uno con cada comida y otro al llegar a casa te llevan casi hasta el final.' },
        { title: 'Pon un recordatorio', body: 'Un recordatorio en la tarde salva los días en que se te olvida.' },
      ],
      variant: { title: 'Cuenta botellas en lugar de vasos', body: '¿Tomas agua de una botella? Crea tu propia unidad, como Botellas, y pon como valor meta cuántas quieres tomar cada día.' },
    },
    weight: {
      meta: {
        title: 'Seguimiento de peso: baja {weight:15|7} en seis meses | Progreso',
        description: 'Plantilla para tu propósito de bajar de peso: {weight:15|7} antes del {date:06-30} a un ritmo constante. Registra tu peso y mira si vas bien para tu meta.',
      },
      name: 'Bajar de peso',
      card: 'Baja {weight:15|7} en seis meses',
      h1: 'Baja {weight:15|7} en seis meses',
      intro: 'Una meta de peso funciona mejor a un ritmo constante. Registra tu peso una vez a la semana y Progreso te muestra cuánto has avanzado y si llegas a tu fecha.',
      setup: 'Pon como valor inicial tu peso de hoy y como valor meta el peso que quieres alcanzar. La meta es menor, así que el seguimiento cuenta hacia abajo. Ponle el {date:06-30} como fecha límite y registra cada vez que te pesas con “Actualizar valor”.',
      pace: [
        { label: 'En seis meses', value: '{weight:15|7}' },
        { label: 'Cada mes', value: '{weight:2.5|1.2}' },
        { label: 'Cada semana', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Servicios de salud como el NHS británico y los CDC de EE. UU. recomiendan un ritmo gradual de entre 0.5 y 1 kg a la semana. Habla con tu médico sobre la meta adecuada para ti.',
      tips: [
        { title: 'Pésate el mismo día cada semana', body: 'El peso sube y baja de un día a otro. Pesarte una vez a la semana, a la misma hora, muestra la tendencia real.' },
        { title: 'Mira la tendencia, no el día', body: 'La gráfica de la página del seguimiento muestra hacia dónde vas, y eso importa más que cualquier registro suelto.' },
        { title: 'Sigue también los hábitos', body: 'Agrega seguimientos para lo que te lleva hasta ahí, como entrenamientos a la semana o pasos al día.' },
      ],
      variant: { title: 'Sigue lo que haces', body: 'Si la báscula no te motiva, sigue tus hábitos: entrenamientos a la semana, pasos al día o comidas caseras a la semana, cada uno con su propio reinicio.' },
    },
    habits: {
      meta: {
        title: 'Contador de hábitos: entrena 3 veces por semana | Progreso',
        description: 'Plantilla para tu propósito de crear un hábito: entrena tres veces por semana con un seguimiento que empieza de cero cada semana. Sirve para cualquier hábito.',
      },
      name: 'Crear un hábito',
      card: 'Entrena tres veces por semana',
      h1: 'Entrena tres veces por semana',
      intro: 'Los hábitos se construyen semana a semana. Un seguimiento que se reinicia cada semana te da una meta pequeña y clara, y su historial muestra cada semana que la cumpliste.',
      setup: 'Agrega un seguimiento con Entrenamientos como unidad y un valor meta de 3, y haz que se reinicie cada semana. Con una acción rápida que sume uno, registrar un entrenamiento es cuestión de un toque.',
      pace: [
        { label: 'Cada semana', value: '3 entrenamientos' },
        { label: 'Cada mes', value: 'Unos 13 entrenamientos' },
        { label: 'En un año', value: '156 entrenamientos' },
      ],
      paceNote: 'El total de cada semana se queda en el historial del seguimiento, así que puedes repasar un año entero de semanas.',
      tips: [
        { title: 'Empieza con menos de lo que crees', body: 'Dos entrenamientos a la semana que nunca te saltas valen más que cinco que no puedes mantener. Sube la meta cuando te resulte fácil.' },
        { title: 'Ponlo en tu calendario', body: 'Elige los días y la hora, y pon un recordatorio para ellos.' },
        { title: 'Nunca falles dos veces', body: 'Saltarte un entrenamiento es un tropiezo. Haz el siguiente y el hábito sigue en marcha.' },
      ],
      variant: { title: 'Cualquier hábito funciona igual', body: 'Practica un instrumento 150 minutos a la semana, medita 10 minutos al día o estudia un idioma 5 días a la semana. Elige la unidad, la meta y cada cuánto se reinicia.' },
    },
  },

  labels: {
    kicker: 'Plantilla de propósito',
    setupTitle: 'Prepáralo en Progreso',
    paceTitle: 'Lo que hace falta',
    tipsTitle: 'Consejos para mantenerlo',
    moreTitle: 'Más plantillas de propósitos',
    guideLink: 'Cómo cumplir tus propósitos',
  },

  app: {
    addTracker: 'Agregar seguimiento',
    name: 'Nombre',
    unit: 'Unidad',
    initialValue: 'Valor inicial',
    targetValue: 'Valor meta',
    dueDate: 'Fecha límite',
    start: 'Inicio',
    resets: 'Reinicio',
    daily: 'Diario',
    weekly: 'Semanal',
    quickActions: 'Acciones rápidas',
    addAmount: 'Sumar {amount}',
    units: { books: 'Libros', glasses: 'Vasos', workouts: 'Entrenamientos', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Ahorros', debt: 'Deuda pagada', books: 'Libros leídos', water: 'Agua', workouts: 'Entrenamientos' },
  },
};

export default content;
