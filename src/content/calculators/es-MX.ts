// Calculadoras gratuitas, Spanish (Mexico), derived from the Spain copy with the
// app's es-419 wording (Agregar, Valor meta, Deuda pagada) and Mexican usage:
// pagar deudas, tomar agua, bajar de peso, tasa de interés, correr.
import type { CalculatorsContent } from '../types';
import { derive } from '../derive';
import es from './es';

export default derive<CalculatorsContent>(es, [
  // The app's es-419 verbs
  [/Añade/g, 'Agrega'],
  [/añade/g, 'agrega'],
  [/añades/g, 'agregas'],
  [/Añadir/g, 'Agregar'],
  // pagar deudas (not saldar); "saldo" (the balance) stays
  [/\bsald(a|ar|arás|ada|adas|as)\b/g, 'pag$1'],
  [/\bSald(a|ar)\b/g, 'Pag$1'],
  // tomar agua, bajar de peso
  [/\bbeber\b/g, 'tomar'],
  [/\bBebe\b/g, 'Toma'],
  ['Perder {weight', 'Bajar {weight'],
  ['perder {weight', 'bajar {weight'],
  ['quieres perder', 'quieres bajar'],
  ['aconsejan perder', 'aconsejan bajar'],
  ['Por perder', 'Por bajar'],
  ['Por ganar', 'Por subir'],
  ['ganar peso', 'subir de peso'],
  ['peso objetivo', 'peso meta'],
  ['Peso objetivo', 'Peso meta'],
  ['fecha objetivo', 'fecha meta'],
  ['Fecha objetivo', 'Fecha meta'],
  // tasa de interés (not tipo de interés)
  ['El interés anual (TAE) de tu cuenta de ahorro.', 'La tasa de interés anual (GAT) de tu cuenta de ahorro.'],
  ['un tipo de interés', 'una tasa de interés'],
  ['el tipo de interés más alto', 'la tasa de interés más alta'],
  ['Tipo de interés', 'Tasa de interés'],
  // correr (not running)
  [/ de running/g, ' para correr'],
  // Everyday Mexican wording
  ['Préstamo del coche', 'Crédito automotriz'],
  ['Apunta tus deudas', 'Anota tus deudas'],
  ['el día de cobro', 'el día de pago'],
  ['merecer la pena', 'valer la pena'],
  ['la cinta pueden', 'la caminadora pueden'],
  ['o dando el pecho', 'o amamantando'],
  ['la verdura', 'las verduras'],
  ['esas victorias rápidas', 'esos logros rápidos'],
  ['victorias más rápidas', 'logros más rápidos'],
  ['las primeras victorias', 'los primeros logros'],
]);
