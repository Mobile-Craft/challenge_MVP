import { fmt, fmtShort, money } from '../lib/format.js';
import {
  ALL_TXNS,
  BUDGET_TOTAL,
  CASH_TABS,
  CODE_TTL,
  CASH_CANCELLED,
  CASH_USED,
  CATEGORY_DEFS,
  CHANNEL_DEFS,
  NEW_KINDS,
  RULE_DEFS,
  SCREEN_TITLES,
  SPEND_DATA,
  SPEND_PALETTE,
} from '../data/mock.js';

const pad = (n) => String(n).padStart(2, '0');

/** 23:59:07 — cuenta regresiva exacta. */
const hms = (ms) => {
  const t = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(t / 3600))}:${pad(Math.floor((t % 3600) / 60))}:${pad(t % 60)}`;
};

/** "21 h 5 min" — para listados y para el mensaje que se comparte. */
const humanLeft = (ms) => {
  const t = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  if (h > 0) return `${h} h ${m} min`;
  return m > 0 ? `${m} min` : 'menos de 1 min';
};

/**
 * Usa la hoja de compartir del sistema. Si el navegador no la soporta
 * (escritorio, sobre todo), copia el mensaje al portapapeles.
 */
async function shareCode(c, m, left, flash) {
  const texto =
    `Hola ${m.first}, tienes un Código Cash de ${fmtShort(c.amount)}.\n` +
    `Código: ${c.code}\n` +
    `Válido por ${humanLeft(left)} más.`;

  if (navigator.share) {
    try {
      await navigator.share({ title: 'Código Cash', text: texto });
    } catch (e) {
      if (e.name !== 'AbortError') flash('No se pudo abrir el menú de compartir.');
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(texto);
    flash('Mensaje copiado. Pégalo donde quieras enviarlo.');
  } catch {
    flash(`Código ${c.code} para ${m.first}.`);
  }
}

/**
 * Calcula todos los valores derivados de la pantalla a partir del estado.
 * Port directo de la lógica del diseño (renderVals) a una función pura.
 */
export function derive(s, { setState, flash, go, pop, generateCode, cancelCode, viewCode }, now) {
  const spent = s.members.reduce((a, m) => a + m.spent, 0);
  const assigned = s.members.reduce((a, m) => a + m.limit, 0);
  const sel = s.members.find((m) => m.id === s.selId) || s.members[0];

  const setLimit = (id) => (e) => {
    const v = Number(e.target.value);
    setState((st) => ({ members: st.members.map((m) => (m.id === id ? { ...m, limit: v } : m)) }));
  };
  const setLimitText = (id) => (e) => {
    const v = parseFloat(String(e.target.value).replace(/[^0-9.]/g, '')) || 0;
    setState((st) => ({ members: st.members.map((m) => (m.id === id ? { ...m, limit: v } : m)) }));
  };

  const members = s.members.map((m) => {
    const pct = Math.min(100, Math.round((m.spent / m.limit) * 100));
    return {
      ...m,
      sub: `${m.role} · ${m.card === 'TARJETA DIGITAL' ? 'Digital' : 'Física'} ••${m.last4}`,
      blockCount: `${Object.values(s.blocks[m.id] || {}).filter(Boolean).length} activos`,
      limitPct: `${Math.round(((m.limit - 500) / 29500) * 100)}%`,
      cardLabel: m.card,
      limitStr: fmtShort(m.limit),
      spentStr: fmt(m.spent),
      leftStr: fmt(Math.max(0, m.limit - m.spent)),
      pct,
      barColor: m.blocked ? '#9AA6BC' : pct > 85 ? '#C0392B' : '#0E7C9B',
      amountColor: m.blocked ? '#8C9AB5' : '#F07E13',
      stateLabel: m.blocked ? 'BLOQUEADA' : 'ACTIVA',
      stateColor: m.blocked ? '#B03A2E' : '#2E6F4E',
      stateBg: m.blocked ? '#FBECEA' : '#E9F5EE',
      open: () => setState((st) => ({ selId: m.id, screen: 'member', stack: [...st.stack, st.screen] })),
      select: () => setState((st) => ({ atm: { ...st.atm, who: m.id } })),
      selBorder: s.atm.who === m.id ? '#F07E13' : '#DDE3EE',
      selBg: s.atm.who === m.id ? '#FEF3E7' : '#fff',
      setLimit: setLimit(m.id),
      limitInputStr: money(m.limit),
      setLimitText: setLimitText(m.id),
    };
  });
  const selV = members.find((m) => m.id === sel.id);

  // --- Bloqueos y alertas ---
  const mkToggle = (id, key) => () =>
    setState((x) => ({ blocks: { ...x.blocks, [id]: { ...x.blocks[id], [key]: !x.blocks[id][key] } } }));

  const mkRow = (id, d) => {
    const on = !!(s.blocks[id] || {})[d.key];
    return {
      key: d.key,
      label: d.label,
      hint: d.hint,
      on,
      bg: on ? '#C0392B' : '#D3DAE7',
      justify: on ? 'flex-end' : 'flex-start',
      toggle: mkToggle(id, d.key),
    };
  };

  const blockMembers = s.members.map((m) => {
    const n = Object.values(s.blocks[m.id] || {}).filter(Boolean).length;
    return {
      id: m.id,
      name: m.name,
      initials: m.initials,
      color: m.color,
      role: m.role,
      countLabel: n === 0 ? 'sin bloqueos' : `${n} ${n === 1 ? 'bloqueo activo' : 'bloqueos activos'}`,
      open: s.openBlocks === m.id,
      chevron: s.openBlocks === m.id ? '▲' : '▼',
      expand: () => setState((x) => ({ openBlocks: x.openBlocks === m.id ? 0 : m.id })),
      channels: CHANNEL_DEFS.map((d) => mkRow(m.id, d)),
      categories: CATEGORY_DEFS.map((d) => mkRow(m.id, d)),
    };
  });

  // --- Código Cash ---
  const atmMember = s.members.find((m) => m.id === s.atm.who) || s.members[0];
  const memberOf = (id) => s.members.find((m) => m.id === id) || s.members[0];

  const isLive = (c) => c.status === 'active' && c.expiresAt > now;
  const activeCodes = s.atm.codes.filter(isLive);
  const viewing = s.atm.codes.find((c) => c.id === s.atm.viewing && isLive(c)) || null;

  const decorateCode = (c) => {
    const m = memberOf(c.memberId);
    const left = c.expiresAt - now;
    return {
      id: c.id,
      code: c.code,
      digits: c.code.split(''),
      amount: c.amount,
      amountStr: fmtShort(c.amount),
      who: m.name,
      first: m.first,
      initials: m.initials,
      color: m.color,
      left,
      countdown: hms(left),
      leftLabel: humanLeft(left),
      pct: Math.max(0, Math.round((left / CODE_TTL) * 100)),
      open: () => viewCode(c.id),
      cancel: () => { cancelCode(c.id); flash('Código anulado.'); },
      share: () => shareCode(c, m, left, flash),
    };
  };

  // Los códigos anulados o vencidos en esta sesión se suman al histórico mock.
  const cancelledList = [
    ...s.atm.codes
      .filter((c) => !isLive(c))
      .map((c) => {
        const m = memberOf(c.memberId);
        const cancelado = c.status === 'cancelled';
        return {
          who: m.name,
          initials: m.initials,
          color: m.color,
          meta: cancelado ? 'Anulado por la titular · hoy' : 'Venció sin cobrarse · hoy',
          amount: fmtShort(c.amount),
          state: cancelado ? 'CANCELADO' : 'EXPIRADO',
          stColor: cancelado ? '#B03A2E' : '#8C9AB5',
        };
      }),
    ...CASH_CANCELLED,
  ];

  // --- Trazabilidad ---
  const decorate = (t) => ({
    ...t,
    arrow: t.neg ? '↗' : '↙',
    circleBg: t.neg ? '#FBECEA' : '#E7F1FB',
    arrowColor: t.neg ? '#C0392B' : '#1B5FA8',
    color: t.neg ? '#26364F' : '#2E6F4E',
  });

  const txns = ALL_TXNS.filter((t) => s.filter === 'Todos' || t.who === s.filter).map(decorate);
  const filters = ['Todos', 'Nathalia', 'Martín', 'Sofía', 'Mateo'].map((f) => ({
    label: f,
    select: () => setState({ filter: f }),
    border: s.filter === f ? '#0B2A66' : '#DDE3EE',
    bg: s.filter === f ? '#0B2A66' : '#fff',
    color: s.filter === f ? '#fff' : '#54648A',
  }));

  // --- Vistas de dependientes (menor / mayor de edad) ---
  const viewerM =
    s.members.find((m) => (s.viewer === 'menor' ? m.id === 3 : s.viewer === 'mayor' ? m.id === 2 : m.id === 1)) ||
    s.members[0];

  const depView = (id) => {
    const m = s.members.find((x) => x.id === id) || s.members[0];
    return {
      first: m.first,
      initials: m.initials,
      role: m.role,
      last4: m.last4,
      cardShort: m.card === 'TARJETA DIGITAL' ? 'digital' : 'física',
      stateLabel: m.blocked ? 'Bloqueada por el titular' : 'Activa y lista para usar',
      leftStr: fmt(Math.max(0, m.limit - m.spent)),
      limitStr: fmtShort(m.limit),
      txns: ALL_TXNS.filter((t) => t.who === m.first).map(decorate),
    };
  };

  // --- Distribución de gastos (donut) ---
  const spendSet = SPEND_DATA[s.spendTab][s.spendDays];
  const spendTotal = spendSet.reduce((a, r) => a + r[1], 0);
  let acc = 0;
  const stops = spendSet
    .map((r, i) => {
      const c = SPEND_PALETTE[i % SPEND_PALETTE.length];
      const from = (acc / spendTotal) * 100;
      acc += r[1];
      const to = (acc / spendTotal) * 100;
      const gap = Math.max(from, to - 0.7).toFixed(2);
      return `${c} ${from.toFixed(2)}% ${gap}%, #fff ${gap}% ${to.toFixed(2)}%`;
    })
    .join(', ');

  const spendVals = {
    donut: `conic-gradient(from -90deg, ${stops})`,
    spendTotalStr: fmt(spendTotal),
    spendTitle: s.spendTab === 'cat' ? 'Gastos por categorías' : 'Gastos por miembro',
    spendListTitle: s.spendTab === 'cat' ? 'Categorías' : 'Integrantes',
    spendTabs: [
      { k: 'cat', label: 'Por categorías' },
      { k: 'member', label: 'Por miembro' },
    ].map((t) => ({
      label: t.label,
      select: () => setState({ spendTab: t.k }),
      bg: s.spendTab === t.k ? '#0B2A66' : '#fff',
      color: s.spendTab === t.k ? '#fff' : '#54648A',
    })),
    spendRanges: [30, 60, 90].map((d) => ({
      label: `${d} días`,
      select: () => setState({ spendDays: d }),
      border: s.spendDays === d ? '#F07E13' : '#DDE3EE',
      bg: s.spendDays === d ? '#F07E13' : '#fff',
      color: s.spendDays === d ? '#fff' : '#54648A',
    })),
    spendRows: spendSet.map((r, i) => {
      const pct = Math.round((r[1] / spendTotal) * 100);
      const color = SPEND_PALETTE[i % SPEND_PALETTE.length];
      return {
        label: r[0],
        amount: fmt(r[1]),
        pct: `${pct}%`,
        width: `${pct}%`,
        color,
        chipBg: 'rgba(11,42,102,.07)',
        badge: s.spendTab === 'cat' ? r[0].slice(0, 2).toUpperCase() : r[0].slice(0, 1).toUpperCase(),
      };
    }),
  };

  // --- Catálogo de productos ---
  const catalog = [
    { tag: 'CF', name: 'Cuenta de Administración Familiar', sub: 'Presupuesto y tarjetas para la familia', state: s.active ? 'ACTIVO' : 'NUEVO', tap: () => go(s.active ? 'hub' : 'offer') },
    { tag: 'TC', name: 'Tarjeta de crédito Clásica', sub: 'Aprobación en línea', state: 'DISPONIBLE', tap: () => flash('Fuera del alcance del prototipo.') },
    { tag: 'AH', name: 'Cuenta de ahorros programada', sub: 'Meta con débito automático', state: 'DISPONIBLE', tap: () => flash('Fuera del alcance del prototipo.') },
    { tag: 'PR', name: 'Préstamo personal', sub: 'Hasta RD$500,000', state: 'DISPONIBLE', tap: () => flash('Fuera del alcance del prototipo.') },
  ].map((p) => ({
    ...p,
    stColor: p.state === 'ACTIVO' ? '#2E6F4E' : p.state === 'NUEVO' ? '#C96509' : '#54648A',
    stBg: p.state === 'ACTIVO' ? '#E9F5EE' : p.state === 'NUEVO' ? '#FEF0E0' : '#EEF3FA',
  }));

  const visibleMembers = members.filter(
    (m) => s.roleFilter === 'Todos' || (s.roleFilter === 'Titulares' ? m.kind === 'titular' : m.kind === 'hijo')
  );

  return {
    // Navegación
    screen: s.screen,
    isApp: s.screen === 'app',
    isProducts: s.screen === 'products',
    isOffer: s.screen === 'offer',
    isHub: s.screen === 'hub',
    isMember: s.screen === 'member',
    isBudget: s.screen === 'budget',
    isCash: s.screen === 'cash',
    isAlerts: s.screen === 'alerts',
    isActivity: s.screen === 'activity',
    isAddMember: s.screen === 'addMember',
    isSpend: s.screen === 'spend',
    showBack: s.screen !== 'app',
    title: s.screen === 'member' ? sel.first : SCREEN_TITLES[s.screen] || '',
    // El detalle de un código no es una pantalla de la pila, así que atrás
    // debe cerrarlo primero y solo entonces salir de Código Cash.
    back: () => {
      if (s.screen === 'cash' && viewing) {
        setState({ atm: { ...s.atm, viewing: null } });
        return;
      }
      pop();
    },
    goHub: () => go('hub'),
    goProducts: () => go('products'),
    goOffer: () => go('offer'),
    goBudget: () => go('budget'),
    // Siempre entra por el formulario, aunque ya existan códigos vigentes.
    goCash: () => {
      setState({ cashTab: 'Generar', atm: { ...s.atm, viewing: null } });
      go('cash');
    },
    goAlerts: () => go('alerts'),
    goSpend: () => go('spend'),
    goAddMember: () => go('addMember'),
    goActivityAll: () => { setState({ filter: 'Todos' }); go('activity'); },
    goMemberBlocks: () => { setState({ openBlocks: sel.id }); go('alerts'); },
    goMemberPayments: () => { setState({ filter: sel.first }); go('activity'); },
    navProducts: s.screen === 'products' ? '#F07E13' : '#0B2A66',

    // Perfil en uso / drawer
    isMinor: s.viewer === 'menor',
    isAdult: s.viewer === 'mayor',
    drawer: s.drawer,
    openDrawer: () => setState({ drawer: true }),
    closeDrawer: () => setState({ drawer: false }),
    viewerName: viewerM.name,
    viewerRole: viewerM.role,
    viewerInitials: viewerM.initials,
    viewerBg:
      s.viewer === 'menor'
        ? 'linear-gradient(135deg,#F09B3E,#D97A11)'
        : s.viewer === 'mayor'
          ? 'linear-gradient(135deg,#29ABCB,#0E7C9B)'
          : 'linear-gradient(135deg,#12326F,#2B5AA8)',
    viewerOptions: [
      { key: 'titular', id: 1, perms: 'Administra todo: presupuesto, bloqueos, integrantes' },
      { key: 'mayor', id: 2, perms: 'Saldo, movimientos, transferencias y Código Cash' },
      { key: 'menor', id: 3, perms: 'Solo su saldo y sus movimientos' },
    ].map((v) => {
      const m = s.members.find((x) => x.id === v.id);
      return {
        key: v.key,
        name: m.name,
        initials: m.initials,
        color: m.color,
        perms: v.perms,
        bg: s.viewer === v.key ? '#F5F8FC' : '#fff',
        mark: s.viewer === v.key ? '#F07E13' : 'transparent',
        select: () => setState({ viewer: v.key, drawer: false, screen: 'app', stack: [] }),
      };
    }),
    drawerLinks: [
      { label: 'Mi perfil', locked: false, to: null },
      { label: 'Presupuesto compartido', locked: s.viewer !== 'titular', to: 'budget' },
      { label: 'Bloqueos y alertas', locked: s.viewer !== 'titular', to: 'alerts' },
      { label: 'Agregar integrante', locked: s.viewer !== 'titular', to: 'addMember' },
      { label: 'Configuración y seguridad', locked: false, to: null },
    ].map((l) => ({
      ...l,
      color: l.locked ? '#9AA6BC' : '#0B2A66',
      tap: () => {
        if (l.locked) {
          flash('Esta función es exclusiva de los titulares.');
          return;
        }
        setState({ drawer: false });
        if (l.to) go(l.to);
      },
    })),
    minor: depView(3),
    adult: depView(2),
    adultCash: () => flash('Código Cash generado dentro de tu límite disponible.'),
    adultTransfer: () => flash('Transferencia disponible hasta tu límite mensual.'),

    // Producto / activación
    active: s.active,
    inactive: !s.active,
    // Control del prototipo: alterna entre la cuenta ya activa y la oferta previa.
    toggleProduct: () =>
      setState((x) => ({ active: !x.active, screen: 'app', stack: [], drawer: false })),
    activate: () => {
      setState({ active: true, screen: 'hub', stack: ['app'] });
      flash('Cuenta Familia activada sobre tu cuenta 801960832.');
    },
    catalog,

    // Presupuesto
    budgetTotalStr: fmt(BUDGET_TOTAL),
    budgetLeftStr: fmt(BUDGET_TOTAL - spent),
    spentStr: fmt(spent),
    spentPct: Math.round((spent / BUDGET_TOTAL) * 100),
    unassignedStr: fmt(Math.max(0, BUDGET_TOTAL - assigned)),

    // Integrantes
    members,
    visibleMembers,
    memberCount: `${visibleMembers.length} de ${members.length}`,
    roleTabs: ['Todos', 'Titulares', 'Dependientes'].map((r) => ({
      label: r,
      select: () => setState({ roleFilter: r }),
      bg: s.roleFilter === r ? '#F07E13' : 'transparent',
      color: s.roleFilter === r ? '#fff' : '#0B2A66',
    })),

    // Detalle de integrante
    sel: {
      ...selV,
      rules: RULE_DEFS.map((r) => ({
        key: r.key,
        label: r.label,
        hint: r.hint,
        on: !!s.rules[r.key],
        bg: s.rules[r.key] ? '#0E7C9B' : '#D3DAE7',
        justify: s.rules[r.key] ? 'flex-end' : 'flex-start',
        toggle: () => setState((x) => ({ rules: { ...x.rules, [r.key]: !x.rules[r.key] } })),
      })),
      cardBg: sel.blocked
        ? 'linear-gradient(135deg,#5B6478,#8C97AC)'
        : 'linear-gradient(135deg,#0B2A66,#1F55A8 60%,#0E7C9B)',
    },
    blockHint: sel.blocked
      ? 'Bloqueada. Ningún consumo será aprobado.'
      : 'Un toque congela todos los consumos al instante.',
    switchBg: sel.blocked ? '#C0392B' : '#D3DAE7',
    switchJustify: sel.blocked ? 'flex-end' : 'flex-start',
    toggleBlock: () => {
      const now = !sel.blocked;
      setState((x) => ({ members: x.members.map((m) => (m.id === sel.id ? { ...m, blocked: now } : m)) }));
      flash(now ? `Tarjeta de ${sel.first} bloqueada. Le enviamos el aviso.` : `Tarjeta de ${sel.first} reactivada.`);
    },
    setLimit: setLimit(sel.id),

    // Bloqueos
    blockMembers,

    // Código Cash
    cashTab: s.cashTab,
    cashTabs: CASH_TABS.map((t) => ({
      label: t,
      count: t === 'Activos' ? activeCodes.length : 0,
      select: () => setState({ cashTab: t, atm: { ...s.atm, viewing: null } }),
      bg: s.cashTab === t ? '#F07E13' : '#fff',
      color: s.cashTab === t ? '#fff' : '#0B2A66',
      border: s.cashTab === t ? '#F07E13' : '#DDE3EE',
    })),
    cashList: s.cashTab === 'Utilizados' ? CASH_USED : cancelledList,
    cashEmpty:
      s.cashTab === 'Utilizados'
        ? 'Solo se muestran los códigos cobrados en los últimos 30 días.'
        : 'Los códigos no cobrados en 24 horas expiran automáticamente.',
    activeCodes: activeCodes.map(decorateCode),
    activeEmpty: 'No tienes códigos activos ahora mismo.',
    viewingCode: viewing ? decorateCode(viewing) : null,
    closeCode: () => setState({ atm: { ...s.atm, viewing: null } }),
    atmWho: atmMember.first,
    atmAmount: s.atm.amount,
    atmAmountStr: fmtShort(s.atm.amount),
    atmPct: `${Math.round(((s.atm.amount - 200) / 9800) * 100)}%`,
    setAtmAmount: (e) => {
      const v = Number(e.target.value);
      setState((x) => ({ atm: { ...x.atm, amount: v } }));
    },
    generateCode,

    // Alta de integrante
    newKinds: NEW_KINDS.map((k) => ({
      ...k,
      select: () => setState({ newKind: k.key }),
      border: s.newKind === k.key ? '#F07E13' : '#E2E7F0',
      bg: s.newKind === k.key ? '#FEF7EF' : '#fff',
      dotBorder: s.newKind === k.key ? '#F07E13' : '#C9D3E4',
      dot: s.newKind === k.key ? '#F07E13' : 'transparent',
    })),
    docLabel:
      s.newKind === 'dependiente'
        ? 'Documento de identidad (acta o cédula del menor)'
        : 'Cédula de identidad y electoral',
    docPlaceholder: s.newKind === 'dependiente' ? '000-0000000-0 o número de acta' : '000-0000000-0',
    avalHint:
      s.newKind === 'cotitular'
        ? 'El co-titular firma la solicitud conjunta. Sube su cédula por ambos lados.'
        : s.newKind === 'dependiente'
          ? 'Sube el acta de nacimiento y tu autorización como tutor.'
          : 'Sube la cédula del dependiente y tu carta de autorización.',
    avalDocs:
      s.newKind === 'cotitular'
        ? [{ label: 'Cédula del co-titular', note: 'Ambos lados · JPG o PDF' }, { label: 'Solicitud conjunta firmada', note: 'PDF hasta 5 MB' }]
        : s.newKind === 'dependiente'
          ? [{ label: 'Acta de nacimiento', note: 'PDF o foto legible' }, { label: 'Autorización del tutor', note: 'Se genera y firma en la app' }]
          : [{ label: 'Cédula del dependiente', note: 'Ambos lados · JPG o PDF' }, { label: 'Carta de autorización', note: 'Se genera y firma en la app' }],
    newCards: ['Digital', 'Física'].map((c) => ({
      label: `Tarjeta ${c}`,
      select: () => setState({ newCard: c }),
      border: s.newCard === c ? '#F07E13' : '#E2E7F0',
      bg: s.newCard === c ? '#FEF7EF' : '#fff',
      color: s.newCard === c ? '#C96509' : '#54648A',
    })),
    submitLabel: s.newKind === 'cotitular' ? 'Enviar solicitud de co-titular' : 'Agregar dependiente',
    submitMember: () => {
      pop();
      flash(
        s.newKind === 'cotitular'
          ? 'Solicitud de co-titular enviada a validación.'
          : `Dependiente agregado. La tarjeta ${s.newCard.toLowerCase()} se emite en minutos.`
      );
    },

    // Barra inferior
    tapTransfer: () => flash('Transferir — pantalla existente de la app.'),
    tapPay: () => flash('Pagar — pantalla existente de la app.'),
    tapToke: () => flash('Toke — pantalla existente de la app.'),
    tapWithdraw: () => flash('Retirar — aquí también se canjea el Código Cash.'),

    // Trazabilidad
    txns,
    filters,
    ...spendVals,
    toast: s.toast,
  };
}
