// Calculadoras gratuitas, Spanish (Spain). Voice ("tú"; Añadir, móvil) and terms
// follow the app's TRANSLATION_GLOSSARY.md; tracker words (seguimiento, valor
// objetivo, fecha límite) match the app's es strings. Search terms: calculadora de
// ahorro, cuánto ahorrar al mes, método bola de nieve, método avalancha, reto de
// lectura, cuánta agua beber al día, peso objetivo. es-MX derives from this file.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Calculadoras gratis: ahorro, deudas, lectura y más | Progreso',
      description: 'Calculadoras gratuitas para tus metas: cuánto ahorrar, cuándo saldarás tus deudas, páginas al día, kilómetros por semana, agua al día y tu peso objetivo.',
    },
    name: 'Calculadoras',
    h1: 'Calculadoras gratuitas para tus metas',
    intro: 'Convierte una meta en un plan. Cada calculadora te dice lo que hace falta cada mes, semana o día, y cómo hacer su seguimiento en Progreso.',
    resolutionsTitle: '¿Estás preparando tus propósitos de Año Nuevo?',
    resolutionsBody: 'Cada calculadora va con una plantilla de propósitos, con los valores para Progreso y consejos para mantenerte firme.',
    resolutionsLink: 'Ver las plantillas de propósitos',
    ctaTitle: 'Alcanza tus metas con Progreso',
    ctaBody: 'Progreso para iPhone, iPad y Mac.',
  },

  fromResolutions: {
    title: 'Calcula tus propios números',
    body: 'Calculadoras gratuitas para ahorrar, saldar deudas, leer, correr, beber agua y llegar a tu peso objetivo.',
  },

  savings: {
    meta: {
      title: 'Calculadora de ahorro: cuánto ahorrar al mes | Progreso',
      description: 'Calcula cuánto ahorrar cada mes, semana y día para llegar a tu meta de ahorro en una fecha, con o sin intereses. Luego haz su seguimiento en Progreso.',
    },
    name: 'Calculadora de ahorro',
    card: 'Cuánto ahorrar cada mes para llegar a tu meta a tiempo',
    h1: 'Calculadora de ahorro: ¿cuánto tengo que ahorrar?',
    intro: 'Indica cuánto quieres ahorrar y para cuándo. Verás lo que hace falta cada mes, semana y día, y podrás crear un seguimiento para conseguirlo.',
    templateCta: 'Calcula tu propio plan de ahorro con la calculadora',
    trackBody: 'Añade un seguimiento con estos valores. Progreso te muestra cuánto apartar cada día, lo actualiza cada vez que registras un ingreso y te dice si vas bien.',
    howTitle: 'Cómo funciona la calculadora',
    how: [
      'Toma lo que te falta por ahorrar, tu meta menos lo que ya tienes, y lo reparte entre el tiempo que queda hasta tu fecha objetivo. Ahorrar {money:5000} del {date:01-01} al {date:12-31} supone unos {money:417} al mes, {money:96} a la semana o {money:14} al día.',
      'Si añades un tipo de interés, la calculadora supone que los intereses se pagan cada mes y se quedan en la cuenta, así que necesitas aportar un poco menos. Las cantidades se redondean hacia arriba para que llegues a tiempo.',
    ],
    faq: [
      { q: '¿Cuánto debería ahorrar al mes?', a: 'Resta a tu meta lo que ya has ahorrado y divide el resultado entre los meses que te quedan. La calculadora lo hace por ti y también te muestra las cantidades por semana y por día, que suelen resultar más llevaderas.' },
      { q: '¿Cómo ahorro {money:5000} en un año?', a: 'Aparta unos {money:417} al mes, {money:96} a la semana o {money:14} al día. Una transferencia automática el día de cobro convierte el ahorro en costumbre, y un seguimiento en Progreso te muestra si vas adelantado o con retraso.' },
      { q: '¿Y si empiezo tarde o me salto un mes?', a: 'Cambia la fecha de inicio y la calculadora calcula la nueva cantidad con el tiempo que te queda. En Progreso, el ritmo diario se actualiza cada vez que registras algo, así que siempre sabes lo que necesitas para ponerte al día.' },
    ],
    fields: {
      goal: 'Meta de ahorro',
      saved: 'Ahorrado hasta ahora',
      rate: 'Tipo de interés',
      rateHint: 'El interés anual (TAE) de tu cuenta de ahorro.',
    },
    out: {
      label: 'Ahorra cada mes',
      sentence: 'Ahorra {month} al mes desde el {start} y tendrás {goal} el {due}.',
      interest: 'Intereses ganados',
      done: 'Ya has ahorrado {goal}. ¿Te animas con una meta mayor?',
    },
  },

  debt: {
    meta: {
      title: 'Calculadora de deudas: bola de nieve o avalancha | Progreso',
      description: 'Compara el método bola de nieve y el método avalancha: cuándo quedarás libre de deudas, cuántos intereses pagarás y qué deuda saldar primero.',
    },
    name: 'Calculadora de deudas',
    card: 'Bola de nieve o avalancha: cuándo quedarás libre de deudas',
    h1: 'Calculadora de deudas: bola de nieve o avalancha',
    intro: 'Apunta tus deudas y lo que puedes pagar cada mes. Verás cuándo quedarás libre de deudas con cada método, cuántos intereses pagarás y qué deuda atacar primero.',
    templateCta: 'Compara bola de nieve y avalancha con la calculadora de deudas',
    trackBody: 'Añade un seguimiento con estos valores y registra cada pago al hacerlo. Progreso te muestra cuánto has avanzado y si vas bien para tu fecha sin deudas. ¿Prefieres seguir cada deuda por separado? Añade un seguimiento por deuda y agrúpalos en una categoría.',
    howTitle: '¿Bola de nieve o avalancha?',
    how: [
      'Los dos métodos pagan el mínimo de cada deuda y destinan el resto de tu presupuesto mensual a una deuda cada vez. Cuando esa deuda desaparece, su pago pasa a la siguiente, así que pagas lo mismo cada mes hasta quedar libre de deudas.',
      'El método bola de nieve salda primero el saldo más pequeño. Te quitas tu primera deuda antes, y esas victorias rápidas ayudan a muchas personas a seguir. El método avalancha salda primero el tipo de interés más alto, así que pagas menos intereses en total.',
      'La calculadora suma los intereses de cada deuda cada mes y supone que no pides más dinero prestado. Las cifras exactas de tu banco pueden variar un poco.',
    ],
    faq: [
      { q: '¿Qué es el método bola de nieve?', a: 'Pagas el mínimo de cada deuda y destinas el dinero extra al saldo más pequeño. Cuando lo saldas, su pago pasa al siguiente más pequeño, y tus pagos crecen como una bola de nieve.' },
      { q: '¿Qué es el método avalancha?', a: 'Pagas el mínimo de cada deuda y destinas el dinero extra a la deuda con el tipo de interés más alto. Es el que menos intereses cuesta, porque la deuda más cara se va primero.' },
      { q: '¿Qué método es mejor?', a: 'El método avalancha cuesta lo mismo o menos en intereses. El método bola de nieve te da victorias más rápidas. El mejor método es el que vas a mantener: si la diferencia de intereses es pequeña, las primeras victorias pueden merecer la pena.' },
    ],
    fields: {
      debts: 'Tus deudas',
      name: 'Nombre',
      balance: 'Saldo',
      rate: 'Tipo de interés',
      minimum: 'Pago mínimo',
      samples: ['Tarjeta de crédito', 'Préstamo del coche', 'Préstamo personal'],
      newName: 'Deuda {n}',
      add: 'Añadir una deuda',
      remove: 'Eliminar {name}',
      extra: 'Pago extra al mes',
      extraHint: 'Además de tus pagos mínimos.',
    },
    out: {
      budget: 'Pagas {amount} al mes en total.',
      snowball: 'Bola de nieve',
      snowballHint: 'Primero el saldo más pequeño',
      avalanche: 'Avalancha',
      avalancheHint: 'Primero el interés más alto',
      debtFree: 'Sin deudas',
      time: 'Tiempo',
      interest: 'Intereses totales',
      first: 'Primera deuda saldada',
      order: 'Orden',
      saves: 'El método avalancha te ahorra {amount} en intereses.',
      sooner: 'El método bola de nieve salda tu primera deuda {time} antes.',
      same: 'Los dos métodos saldan estas deudas en el mismo orden, así que el resultado es igual.',
      never: 'Estos pagos no cubren los intereses, así que la deuda sigue creciendo. Sube el pago extra o los pagos mínimos.',
      tooLong: 'Con estos pagos tardarías más de 50 años. Prueba con un pago extra mayor.',
      incomplete: 'Indica un saldo, un tipo de interés y un pago mínimo para cada deuda.',
    },
  },

  reading: {
    meta: {
      title: 'Calculadora de lectura: ¿cuántas páginas al día? | Progreso',
      description: 'Descubre cuántas páginas al día necesitas para cumplir tu meta de lectura, sean 12, 24 o 52 libros este año, y cuánto tiempo te lleva cada día.',
    },
    name: 'Calculadora de lectura',
    card: 'Páginas al día para tu meta de libros',
    h1: 'Calculadora de meta de lectura',
    intro: 'Indica cuántos libros quieres leer y para cuándo. Verás cuántas páginas al día hacen falta, cuánto tiempo es y cada cuánto terminarás un libro.',
    templateCta: 'Calcula tus páginas al día con la calculadora de lectura',
    trackBody: 'Añade un seguimiento con estos valores y toca la acción rápida cada vez que termines un libro. Progreso te muestra si vas por delante de tu meta de lectura o si necesitas acelerar.',
    howTitle: 'Cómo funciona la calculadora',
    how: [
      'Multiplica los libros que te quedan por su número medio de páginas y divide las páginas entre los días que faltan para tu fecha objetivo. Leer 24 libros de 300 páginas en un año son {n:7200} páginas, unas 20 páginas al día.',
      'El tiempo de lectura sale de tu velocidad. 40 páginas por hora es un ritmo tranquilo para una novela típica; cronométrate diez minutos para saber el tuyo.',
    ],
    faq: [
      { q: '¿Cuántas páginas al día para leer 52 libros al año?', a: 'Unas 43 páginas al día, si tus libros tienen una media de 300 páginas. A 40 páginas por hora, es algo más de una hora al día.' },
      { q: '¿Cuántos libros puedo leer en un año?', a: 'Leer 20 páginas al día suma unos 24 libros de 300 páginas al año. Diez páginas al día son unos 12 libros.' },
      { q: '¿Cuentan los audiolibros?', a: 'Es tu meta, así que tú decides. Muchos lectores los cuentan. Regístralos en el mismo seguimiento o añade otro para lo que escuchas.' },
    ],
    fields: {
      books: 'Libros que leer',
      pages: 'Páginas por libro',
      read: 'Libros leídos hasta ahora',
      speed: 'Velocidad de lectura',
      speedHint: 'Páginas por hora.',
    },
    out: {
      label: 'Lee cada día',
      sentence: 'Lee {pages} al día y terminarás {books} el {due}.',
      minutes: 'Lectura al día',
      month: 'Libros al mes',
      everyBook: 'Un libro cada',
      done: 'Ya has leído {books}. ¿Te animas con una meta mayor?',
    },
  },

  running: {
    meta: {
      title: 'Calculadora de running: kilómetros por semana | Progreso',
      description: 'Convierte tu meta anual de running, como {distance:1000}, en una distancia por semana y por salida, con un plan para aumentar poco a poco.',
    },
    name: 'Calculadora de running',
    card: 'Distancia semanal para tu meta anual de running',
    h1: 'Calculadora de meta de running',
    intro: 'Indica tu meta de distancia y cuántas veces sales a correr. Verás cuánto correr cada semana y en cada salida, y cómo llegar a ese volumen.',
    templateCta: 'Planifica tu distancia semanal con la calculadora de running',
    trackBody: 'Añade un seguimiento con estos valores y registra cada salida con una acción rápida. Progreso te muestra tu ritmo y si vas bien para terminar a tiempo.',
    howTitle: 'Cómo funciona la calculadora',
    how: [
      'Divide la distancia que te falta entre las semanas que quedan hasta tu fecha objetivo, y luego entre tus salidas por semana. Correr {distance:1000} en un año son unos {distance:19.2} a la semana, o {distance:6.4} por salida con tres salidas a la semana.',
      '¿Ahora corres menos? Indica tu distancia semanal actual y tendrás un plan para ir subiendo. Muchos entrenadores aconsejan no aumentar más de un 10 % por semana, así que el plan sube a ese ritmo y luego mantiene una distancia semanal que te lleva a la meta a tiempo.',
    ],
    faq: [
      { q: '¿Cuánto es {distance:1000} al año por semana?', a: 'Unos {distance:19.2} a la semana, o {distance:2.7} al día. Tres salidas a la semana de unos {distance:6.4} cada una te llevan a la meta.' },
      { q: '¿Cuánto debo aumentar mi distancia semanal?', a: 'Una pauta habitual es no subir más de un 10 % por semana, con una semana más suave cada pocas semanas. Aumenta poco a poco y escucha a tu cuerpo.' },
      { q: '¿Cuentan los paseos para la meta de running?', a: 'Es tu meta, así que tú decides. Los paseos, las rutas de senderismo y la cinta pueden contar. Decide desde el principio qué incluyes y regístralo en el mismo seguimiento.' },
    ],
    fields: {
      goal: 'Meta de distancia',
      done: 'Ya corrido',
      runs: 'Salidas por semana',
      now: 'Lo que corres ahora por semana',
      nowHint: 'Para un plan que te lleve poco a poco a tu meta.',
    },
    out: {
      label: 'Corre cada semana',
      sentence: 'Corre {week} a la semana y sumarás {goal} el {due}.',
      perRun: 'Por salida',
      ramp: '¿Ahora corres {now} a la semana? Añade alrededor de un 10 % cada semana y el {date} estarás en {target} a la semana. Mantente ahí y terminarás a tiempo.',
      rampTooShort: 'Subiendo un 10 % por semana desde {now} no llegas al {due}. Prueba con una fecha posterior o una distancia menor.',
      already: 'Con {now} a la semana ya corres lo suficiente para terminar a tiempo.',
      done: 'Ya has corrido {goal}. ¿Te animas con una meta mayor?',
    },
    tracker: { mile: 'Millas corridas', kilometer: 'Kilómetros corridos' },
  },

  water: {
    meta: {
      title: 'Calculadora de agua: cuánta agua beber al día | Progreso',
      description: 'Calcula cuánta agua beber al día según tu peso y el ejercicio que haces, y cuántos vasos son. Luego haz su seguimiento en Progreso.',
    },
    name: 'Calculadora de agua',
    card: 'Cuánta agua beber al día',
    h1: '¿Cuánta agua debo beber al día?',
    intro: 'Indica tu peso y cuánto ejercicio haces. Verás aproximadamente cuánta agua beber cada día y cuántos vasos son.',
    templateCta: 'Calcula tu meta diaria con la calculadora de agua',
    trackBody: 'Añade un seguimiento con estos valores. Empieza de cero cada mañana, y una acción rápida o un widget registra cada vaso con un toque.',
    howTitle: 'Cómo funciona la calculadora',
    how: [
      'Parte de una regla práctica habitual: unos 33 ml de agua por cada kilo de peso. Suma {volume:12|350} por cada 30 minutos de ejercicio y {volume:17|500} si hace calor o sudas mucho.',
      'Como referencia, las [National Academies de EE. UU.](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) sitúan la necesidad total de agua en unos {volume:91|2700} al día para las mujeres y {volume:125|3700} para los hombres, alrededor del 80 % en bebidas y el resto en la comida.',
      'Es una estimación para adultos sanos, no un consejo médico. Para la mayoría, la sed es una buena guía. Si tienes una enfermedad cardíaca o renal, o estás embarazada o dando el pecho, pregunta a tu médico cuánto es lo adecuado para ti.',
    ],
    faq: [
      { q: '¿Cuánta agua debo beber al día?', a: 'Depende de tu tamaño, de tu actividad y del tiempo que haga. Una estimación habitual es de unos 33 ml por kilo de peso: unos {volume:80|2300} para alguien de {weight:160|70}, y más si haces ejercicio.' },
      { q: '¿Cuentan el café y el té?', a: 'Sí. El agua, la leche, el té y el café cuentan para el líquido que necesitas, igual que el agua de alimentos como la fruta, la verdura o la sopa.' },
      { q: '¿Cómo puedo beber más agua?', a: 'Ten una botella a la vista, tómate un vaso con cada comida y registra cada uno en Progreso. Ver cuántos vasos te quedan hoy te anima a tomar el siguiente.' },
    ],
    fields: {
      weight: 'Tu peso',
      exercise: 'Ejercicio al día',
      exerciseHint: 'En minutos.',
      hot: 'Donde vivo hace calor, o sudo mucho',
      glass: 'Tamaño del vaso',
    },
    out: {
      label: 'Bebe cada día',
      sentence: 'Intenta beber unos {total} al día: {glasses} de {size}.',
      base: 'Por tu peso',
      exercise: 'Por el ejercicio',
      hot: 'Por el calor',
      glasses: 'Vasos al día',
      note: 'Una estimación para adultos sanos. La comida también aporta agua, y la sed es una buena guía.',
    },
  },

  weight: {
    meta: {
      title: 'Calculadora de peso objetivo: ¿cuándo lo alcanzaré? | Progreso',
      description: 'Descubre en qué fecha llegarás a tu peso objetivo a un ritmo constante. Indica tu peso, tu meta y un ritmo semanal, y haz su seguimiento en Progreso.',
    },
    name: 'Calculadora de peso objetivo',
    card: 'La fecha en que llegarás a tu peso objetivo',
    h1: '¿Cuándo llegaré a mi peso objetivo?',
    intro: 'Indica tu peso actual, tu meta y un ritmo semanal. Verás la fecha en que llegarás y podrás crear un seguimiento para ver tu progreso.',
    templateCta: 'Calcula tu fecha objetivo con la calculadora de peso',
    trackBody: 'Añade un seguimiento con estos valores y registra tu peso una vez a la semana. Progreso te muestra cuánto has avanzado y si vas bien para tu fecha objetivo.',
    howTitle: 'Cómo funciona la calculadora',
    how: [
      'Divide el peso que quieres perder entre tu ritmo semanal para saber cuántas semanas son, y las cuenta desde tu fecha de inicio. Perder {weight:20|10} a {weight:1|0.5} por semana lleva 20 semanas, unos cuatro meses y medio.',
      'El progreso real no es una línea recta. El peso sube y baja de un día a otro, así que pésate una vez a la semana, a la misma hora, y fíjate en la tendencia.',
      'Servicios de salud como el NHS británico y los CDC de EE. UU. aconsejan perder entre 0,5 y 1 kg por semana. Esta calculadora no es un consejo médico; habla con tu médico sobre una meta y un ritmo adecuados para ti.',
    ],
    faq: [
      { q: '¿Cuánto se tarda en perder {weight:20|10}?', a: 'A {weight:1|0.5} por semana, unas 20 semanas, o cuatro meses y medio. A {weight:2|1} por semana, unas 10 semanas.' },
      { q: '¿Sirve para ganar peso?', a: 'Sí. Indica una meta por encima de tu peso actual y la calculadora te muestra cuándo llegarás a tu ritmo semanal.' },
      { q: '¿Por qué no bajo de peso todas las semanas?', a: 'Los cambios diarios de agua, sal y comida pueden ocultar tu progreso durante una o dos semanas. Fíjate en la tendencia de un mes; el gráfico de Progreso te muestra hacia dónde vas.' },
    ],
    fields: {
      current: 'Peso actual',
      goal: 'Peso objetivo',
      pace: 'Ritmo',
      perWeek: '{amount} por semana',
    },
    out: {
      label: 'Llegarás a tu meta el',
      sentence: 'A {pace} por semana, llegarás a {goal} el {date}.',
      lose: 'Por perder',
      gain: 'Por ganar',
      note: 'El NHS y los CDC aconsejan entre 0,5 y 1 kg por semana. Habla con tu médico sobre una meta adecuada para ti.',
      same: 'Ya estás en tu peso objetivo.',
    },
  },

  labels: {
    kicker: 'Calculadora gratuita',
    start: 'Fecha de inicio',
    due: 'Fecha objetivo',
    unit: 'Unidad',
    optional: '(opcional)',
    resultTitle: 'Tu plan',
    trackTitle: 'Haz su seguimiento en Progreso',
    templateLink: 'Plantilla de propósito: {name}',
    moreTitle: 'Más calculadoras gratuitas',
    faqTitle: 'Preguntas',
    noscript: 'Esta calculadora necesita JavaScript. Actívalo en tu navegador para ver tu plan.',
    per: { month: 'Al mes', week: 'A la semana', day: 'Al día' },
    timeLeft: 'Tiempo restante',
    dateOrder: 'Elige una fecha objetivo posterior a la de inicio.',
    number: 'Escribe un número mayor que cero.',
    counts: {
      pages: { one: '{n} página', other: '{n} páginas' },
      books: { one: '{n} libro', other: '{n} libros' },
      glasses: { one: '{n} vaso', other: '{n} vasos' },
    },
  },
};

export default content;
