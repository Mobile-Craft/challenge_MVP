import { useApp } from '../state/AppContext.jsx';
import { Toggle, RangeInput } from '../components/ui.jsx';

export default function MemberScreen() {
  const { v } = useApp();
  const m = v.sel;

  return (
    <div className="screen">
      <div style={{ textAlign: 'center', color: '#fff', paddingBottom: 18 }}>
        <div style={{ font: '400 13px Ubuntu,sans-serif', color: 'rgba(255,255,255,.8)' }}>Disponible este mes</div>
        <div style={{ font: '700 34px Ubuntu,sans-serif', marginTop: 4 }}>{m.leftStr}</div>
        <div style={{ font: '400 12.5px Ubuntu,sans-serif', color: 'rgba(255,255,255,.75)', marginTop: 4 }}>
          Límite {m.limitStr} · gastado {m.spentStr}
        </div>
      </div>

      {/* Tarjeta */}
      <div style={{ borderRadius: 20, padding: 20, background: m.cardBg, boxShadow: '0 8px 24px rgba(11,42,102,.18)', color: '#fff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ font: '400 11px Ubuntu,sans-serif', letterSpacing: '1.4px', opacity: .75 }}>{m.cardLabel}</div>
            <div style={{ font: '500 16px Ubuntu,sans-serif', marginTop: 8 }}>{m.name}</div>
          </div>
          <div style={{ width: 34, height: 24, borderRadius: 5, background: 'rgba(255,255,255,.28)' }} />
        </div>
        <div style={{ font: '500 19px Ubuntu,sans-serif', letterSpacing: '2.5px', marginTop: 26 }}>
          •••• •••• •••• {m.last4}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 14, font: '400 11.5px Ubuntu,sans-serif', opacity: .8 }}>
          <span>Vence 04/29</span><span>{m.stateLabel}</span>
        </div>
      </div>

      {/* Bloqueo */}
      <div className="card-flat" style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ flex: 1 }}>
          <div style={{ font: '500 14.5px Ubuntu,sans-serif', color: '#0B2A66' }}>Bloquear tarjeta</div>
          <div style={{ font: '400 11.5px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 3 }}>{v.blockHint}</div>
        </div>
        <Toggle big on={m.blocked} onClick={v.toggleBlock} onColor="#C0392B" label="Bloquear tarjeta" />
      </div>

      {/* Límite mensual + reglas */}
      <div className="card-flat" style={{ padding: 18 }}>
        <div className="row-between">
          <span style={{ font: '500 14.5px Ubuntu,sans-serif', color: '#0B2A66' }}>Límite mensual</span>
          <span style={{ font: '700 16px Ubuntu,sans-serif', color: '#F07E13' }}>{m.limitStr}</span>
        </div>
        <div style={{ margin: '16px 0 4px' }}>
          <RangeInput min={500} max={30000} step={500} value={m.limit} onChange={v.setLimit} pct={m.limitPct}
            ariaLabel={`Límite mensual de ${m.first}`} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', font: '400 11px Ubuntu,sans-serif', color: '#6B7A99' }}>
          <span>RD$500</span><span>RD$30,000</span>
        </div>
        <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid #EDF0F6', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {m.rules.map((r) => (
            <div key={r.key} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Toggle on={r.on} onClick={r.toggle} label={r.label} />
              <div style={{ flex: 1 }}>
                <div style={{ font: '400 13.5px Ubuntu,sans-serif', color: '#0B2A66' }}>{r.label}</div>
                <div style={{ font: '400 11px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>{r.hint}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accesos */}
      <div className="card-flat" style={{ padding: '6px 18px' }}>
        <button type="button" className="as-button" onClick={v.goMemberBlocks}
          style={{ padding: '14px 0', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #EDF0F6', background: 'none' }}>
          <span style={{ flex: 1, font: '400 14px Ubuntu,sans-serif', color: '#0B2A66', textAlign: 'left' }}>Bloqueos y alertas</span>
          <span style={{ font: '400 12px Ubuntu,sans-serif', color: '#6B7A99' }}>{m.blockCount}</span>
          <span className="chev" style={{ fontSize: 18 }}>›</span>
        </button>
        <button type="button" className="as-button" onClick={v.goMemberPayments}
          style={{ padding: '14px 0', display: 'flex', alignItems: 'center', gap: 12, background: 'none' }}>
          <span style={{ flex: 1, font: '400 14px Ubuntu,sans-serif', color: '#0B2A66', textAlign: 'left' }}>Ver todos sus pagos</span>
          <span className="chev" style={{ fontSize: 18 }}>›</span>
        </button>
      </div>
    </div>
  );
}
