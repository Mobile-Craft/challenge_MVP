// Datos mock locales — la app no se conecta a ninguna base de datos.

export const BUDGET_TOTAL = 68000;

export const ACCOUNTS = [
  { id: '801960832', name: 'Cuenta Corriente', balance: 1768.12 },
  { id: '849296504', name: 'Cuenta Corriente', balance: 6.0 },
];

export const MEMBERS = [
  { id: 1, name: 'Nathalia Méndez', first: 'Nathalia', initials: 'NM', color: '#0E7C9B', role: 'Titular', kind: 'titular', card: 'TARJETA FÍSICA', limit: 30000, spent: 12480, blocked: false, last4: '4218', lastActivity: 'Hoy 1:12 p.m.' },
  { id: 2, name: 'Sofía Méndez', first: 'Sofía', initials: 'SM', color: '#29ABCB', role: 'Hija · 21 años', kind: 'hijo', card: 'TARJETA FÍSICA', limit: 6000, spent: 4310, blocked: false, last4: '7702', lastActivity: 'Hoy 11:40 a.m.' },
  { id: 3, name: 'Mateo Méndez', first: 'Mateo', initials: 'MM', color: '#F07E13', role: 'Hijo · 12 años', kind: 'hijo', card: 'TARJETA DIGITAL', limit: 2500, spent: 900, blocked: true, last4: '1194', lastActivity: 'Ayer 6:05 p.m.' },
  { id: 4, name: 'Martín Tavárez', first: 'Martín', initials: 'MT', color: '#1B3A6B', role: 'Titular', kind: 'titular', card: 'TARJETA FÍSICA', limit: 8000, spent: 2150, blocked: false, last4: '3355', lastActivity: '24 jul' },
];

export const BLOCKS = {
  1: { digital: false, atm: false, diversion: false, alcohol: false, hoteles: false, apuestas: true, viajes: false },
  2: { digital: true, atm: false, diversion: true, alcohol: true, hoteles: true, apuestas: true, viajes: true },
  3: { digital: true, atm: true, diversion: false, alcohol: true, hoteles: true, apuestas: true, viajes: true },
  4: { digital: false, atm: false, diversion: false, alcohol: false, hoteles: false, apuestas: true, viajes: false },
};

export const ALL_TXNS = [
  { title: 'SUPERMERCADO NACIONAL', meta: 'Compra con tarjeta · Hoy 1:12 p.m.', amount: '-RD$1,240.00', who: 'Nathalia', neg: true },
  { title: 'CAFETERÍA COLEGIO', meta: 'Zona escuela · Hoy 11:40 a.m.', amount: '-RD$180.00', who: 'Sofía', neg: true },
  { title: 'RETIRO CAJERO 0271', meta: 'Código Cash · Ayer 6:05 p.m.', amount: '-RD$2,000.00', who: 'Martín', neg: true },
  { title: 'ASIGNACIÓN MENSUAL', meta: 'Recarga del presupuesto · 24 jul', amount: 'RD$1,500.00', who: 'Mateo', neg: false },
  { title: 'FARMACIA CAROL', meta: 'Compra con tarjeta · 23 jul', amount: '-RD$860.00', who: 'Martín', neg: true },
  { title: 'PAGO STREAMING', meta: 'Plataforma digital rechazada · 22 jul', amount: '-RD$399.00', who: 'Sofía', neg: true },
  { title: 'LIBRERÍA CUESTA', meta: 'Compra con tarjeta · 21 jul', amount: '-RD$1,120.00', who: 'Sofía', neg: true },
  { title: 'CINE CARIBBEAN', meta: 'Centro de diversión rechazado · 20 jul', amount: '-RD$650.00', who: 'Mateo', neg: true },
];

export const BENEFITS = [
  { t: 'Presupuesto compartido', d: 'Un solo monto mensual que reparte entre los integrantes.' },
  { t: 'Tarjetas físicas y digitales', d: 'Una por miembro, con límite propio configurable.' },
  { t: 'Bloqueo con un toque', d: 'Congela cualquier tarjeta al instante.' },
  { t: 'Dinero en fechas específicas', d: 'Programa la disponibilidad semanal o mensual.' },
  { t: 'Código para retiro en cajero', d: 'Autoriza efectivo sin entregar la tarjeta.' },
  { t: 'Alertas por zona y trazabilidad', d: 'Aviso por comercio o ubicación y detalle de cada pago.' },
];

export const RULE_DEFS = [
  { key: 'atm', label: 'Retiros en cajero', hint: 'Requiere código de aprobación' },
  { key: 'online', label: 'Compras en línea', hint: 'Comercio electrónico y suscripciones' },
];

export const CHANNEL_DEFS = [
  { key: 'digital', label: 'Plataformas digitales', hint: 'Apps, suscripciones y compras en línea' },
  { key: 'atm', label: 'Retiros en cajero', hint: 'Retiro de efectivo con tarjeta o Código Cash' },
];

export const CATEGORY_DEFS = [
  { key: 'diversion', label: 'Centros de diversión', hint: 'Discotecas, bares y salas de baile' },
  { key: 'alcohol', label: 'Venta de bebidas alcohólicas', hint: 'Licorerías y colmados con licor' },
  { key: 'hoteles', label: 'Hoteles y moteles', hint: 'Hospedaje y alojamiento' },
  { key: 'apuestas', label: 'Apuestas y juegos de azar', hint: 'Bancas, casinos y loterías' },
  { key: 'viajes', label: 'Viajes y transporte fuera del país', hint: 'Aerolíneas y comercios internacionales' },
];

export const NEW_KINDS = [
  { key: 'dependiente', label: 'Dependiente menor de edad', hint: 'Solo consulta su saldo y sus movimientos. Requiere acta de nacimiento.' },
  { key: 'dependienteAdulto', label: 'Dependiente mayor de edad', hint: 'Consulta, transferencias y Código Cash dentro de su límite.' },
  { key: 'cotitular', label: 'Co-titular', hint: 'Administra presupuesto, bloqueos e integrantes igual que tú.' },
];

export const CASH_USED = [
  { who: 'Martín Tavárez', initials: 'MT', color: '#1B3A6B', meta: 'Cajero 0271 · Ayer 6:05 p.m.', amount: 'RD$2,000', state: 'COBRADO', stColor: '#2E6F4E' },
  { who: 'Nathalia Méndez', initials: 'NM', color: '#0E7C9B', meta: 'Cajero 1148 · 21 jul 9:12 a.m.', amount: 'RD$3,000', state: 'COBRADO', stColor: '#2E6F4E' },
];

export const CASH_CANCELLED = [
  { who: 'Sofía Méndez', initials: 'SM', color: '#29ABCB', meta: 'Anulado por la titular · 19 jul', amount: 'RD$1,000', state: 'CANCELADO', stColor: '#B03A2E' },
  { who: 'Mateo Méndez', initials: 'MM', color: '#F07E13', meta: 'Venció sin cobrarse · 15 jul', amount: 'RD$500', state: 'EXPIRADO', stColor: '#8C9AB5' },
];

export const SPEND_PALETTE = ['#12326F', '#0E7C9B', '#29ABCB', '#F07E13', '#1B3A6B', '#6FC7D8', '#A8B6CC'];

export const SPEND_DATA = {
  cat: {
    30: [['Supermercados', 12450], ['Restaurantes', 7820], ['Educación', 6300], ['Centros de diversión', 3150], ['Gasolina', 2980], ['Farmacias', 1640], ['Otros', 2010]],
    60: [['Supermercados', 24180], ['Restaurantes', 14760], ['Educación', 12600], ['Centros de diversión', 5890], ['Gasolina', 6120], ['Farmacias', 3280], ['Otros', 4020]],
    90: [['Supermercados', 35900], ['Restaurantes', 21400], ['Educación', 18900], ['Centros de diversión', 8650], ['Gasolina', 9340], ['Farmacias', 4910], ['Otros', 5780]],
  },
  member: {
    30: [['Nathalia', 14600], ['Martín', 11900], ['Sofía', 6250], ['Mateo', 3600]],
    60: [['Nathalia', 28400], ['Martín', 23150], ['Sofía', 12100], ['Mateo', 7200]],
    90: [['Nathalia', 42300], ['Martín', 34180], ['Sofía', 17600], ['Mateo', 10800]],
  },
};

/** Un Código Cash vive 24 horas desde que se genera. */
export const CODE_TTL = 24 * 60 * 60 * 1000;

export const CASH_TABS = ['Generar', 'Activos', 'Utilizados', 'Cancelados'];

const randomCode = () => String(Math.floor(100000 + Math.random() * 899999));

export const makeCode = (memberId, amount, ageMs = 0) => ({
  id: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
  memberId,
  amount,
  code: randomCode(),
  createdAt: Date.now() - ageMs,
  expiresAt: Date.now() - ageMs + CODE_TTL,
  status: 'active',
});

export const SCREEN_TITLES = {
  products: 'Productos',
  offer: 'Cuenta Familia',
  hub: 'Cuenta Familia',
  budget: 'Presupuesto compartido',
  cash: 'Código Cash',
  alerts: 'Bloqueos y alertas',
  activity: 'Trazabilidad',
  spend: 'Distribución de gastos',
  addMember: 'Agregar integrante',
};

// ?producto=inactivo abre el prototipo antes de activar Cuenta Familia.
const productoActivo = () =>
  new URLSearchParams(window.location.search).get('producto') !== 'inactivo';

export const initialState = () => ({
  screen: 'app',
  stack: [],
  selId: 2,
  toast: '',
  active: productoActivo(),
  roleFilter: 'Todos',
  cashTab: 'Generar',
  openBlocks: 2,
  spendTab: 'cat',
  spendDays: 30,
  viewer: 'titular',
  drawer: false,
  newKind: 'dependiente',
  newCard: 'Digital',
  blocks: structuredClone(BLOCKS),
  members: structuredClone(MEMBERS),
  rules: { atm: true, online: false, night: true },
  // Se siembra un código vigente para que la pestaña "Activos" tenga contenido.
  atm: { who: 2, amount: 2000, viewing: null, codes: [makeCode(4, 1500, 3 * 60 * 60 * 1000)] },
  filter: 'Todos',
});
