// Escuela de Oficios Moliné: datos del trayecto, precios y links de pago.
// Links de Mercado Pago: completar cuando Alex los cree en su cuenta.
// Si quedan vacíos, la página ofrece coordinar el pago por WhatsApp.
export const MP_LINKS = {
  matricula: '', // Link de pago: matrícula $80.000
  suscripcionCuotas: '', // Suscripción mensual: 9 cuotas de $120.000
  pagoUnico: '', // Link de pago: pago único $986.000
};

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xgaelrbd';

export const PRECIOS = {
  matricula: 80000,
  cuota: 120000,
  cuotas: 9,
  total: 1160000,
  pagoUnico: 986000,
  descuento: 15,
};

export const FECHA_INICIO = 'A confirmar';

export const LEYENDA =
  'Los estudios cursados carecen de reconocimiento y validez oficial.';

export const CURSOS = [
  {
    n: 1,
    nombre: 'Electricidad',
    duracion: '9 meses',
    horas: 576,
    abierto: true,
  },
  {
    n: 2,
    nombre: 'Electromecánica Básica',
    duracion: '7 meses',
    horas: 448,
    abierto: false,
  },
  {
    n: 3,
    nombre: 'Electrónica',
    duracion: '6 meses',
    horas: 384,
    abierto: false,
  },
  {
    n: 4,
    nombre: 'Refrigeración y Climatización',
    duracion: '6 meses',
    horas: 384,
    abierto: false,
  },
];

export const fmt = (n: number) => '$' + n.toLocaleString('es-AR');
