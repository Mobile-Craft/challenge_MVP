import { useApp } from '../state/AppContext.jsx';

export default function SpendScreen() {
  const { v } = useApp();

  return (
    <div className="screen">
      <div style={{ background: '#fff', borderRadius: 20, padding: 6, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, boxShadow: '0 2px 10px rgba(11,42,102,.08)' }}>
        {v.spendTabs.map((t) => (
          <button type="button" key={t.label} className="as-button" onClick={t.select}
            style={{ textAlign: 'center', padding: '11px 6px', borderRadius: 15, font: '500 12.5px Ubuntu,sans-serif', background: t.bg, color: t.color, justifyContent: 'center' }}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ background: '#fff', borderRadius: 20, padding: '18px 16px 6px', boxShadow: '0 2px 10px rgba(11,42,102,.08)' }}>
        <div style={{ font: '500 15px Ubuntu,sans-serif', color: '#0B2A66' }}>{v.spendTitle}</div>

        <div style={{ display: 'flex', gap: 8, padding: '14px 0 4px' }}>
          {v.spendRanges.map((r) => (
            <button type="button" key={r.label} className="as-button" onClick={r.select}
              style={{ flex: 1, textAlign: 'center', padding: '8px 6px', borderRadius: 99, font: '500 12px Ubuntu,sans-serif', border: `1.5px solid ${r.border}`, background: r.bg, color: r.color, justifyContent: 'center' }}>
              {r.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', padding: '20px 0 6px' }}>
          <div style={{ position: 'relative', width: 214, height: 214, borderRadius: '50%', background: v.donut }}>
            <div style={{ position: 'absolute', inset: 34, borderRadius: '50%', background: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ font: '500 20px Ubuntu,sans-serif', color: '#0B2A66' }}>{v.spendTotalStr}</div>
              <div style={{ font: '400 12px Ubuntu,sans-serif', color: '#8C9AB5', marginTop: 3 }}>Total gastado</div>
            </div>
          </div>
        </div>

        <div style={{ font: '500 13px Ubuntu,sans-serif', color: '#0B2A66', padding: '14px 0 2px' }}>{v.spendListTitle}</div>
        {v.spendRows.map((r) => (
          <div key={r.label} style={{ padding: '13px 0', display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid #EDF0F6' }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: r.chipBg, color: r.color, display: 'flex', alignItems: 'center', justifyContent: 'center', font: '500 11.5px Ubuntu,sans-serif', flex: 'none' }}>
              {r.badge}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                <span style={{ font: '400 13px Ubuntu,sans-serif', color: '#26364F', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.label}</span>
                <span style={{ font: '500 13px Ubuntu,sans-serif', color: '#0B2A66', flex: 'none' }}>{r.amount}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 7 }}>
                <div style={{ flex: 1, height: 6, borderRadius: 99, background: '#E9EDF4', overflow: 'hidden' }}>
                  <div style={{ height: '100%', borderRadius: 99, background: r.color, width: r.width }} />
                </div>
                <span style={{ font: '400 11px Ubuntu,sans-serif', color: '#8C9AB5', width: 34, textAlign: 'right', flex: 'none' }}>{r.pct}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ font: '400 11.5px/1.5 Ubuntu,sans-serif', color: '#7C8BA6', textAlign: 'center' }}>
        Incluye compras con tarjeta y retiros de todos los integrantes de la Cuenta Familia.
      </div>
    </div>
  );
}
