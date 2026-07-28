import { useApp } from '../state/AppContext.jsx';

export default function ActivityScreen() {
  const { v } = useApp();

  return (
    <div className="screen" style={{ gap: 0 }}>
      <div className="sheet-top">
        <div className="sheet-handle" />
        <div style={{ textAlign: 'center', font: '500 16px Ubuntu,sans-serif', color: '#0B2A66' }}>Trazabilidad de pagos</div>
        <div className="filter-row">
          {v.filters.map((f) => (
            <button type="button" key={f.label} className="pill" onClick={f.select}
              style={{ flex: 'none', border: `1.5px solid ${f.border}`, background: f.bg, color: f.color }}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sheet-bottom">
        {v.txns.map((t, i) => (
          <div key={i} style={{ padding: '15px 0', display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid #EDF0F6' }}>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: t.circleBg, color: t.arrowColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flex: 'none' }}>
              {t.arrow}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ font: '400 13.5px Ubuntu,sans-serif', color: '#26364F', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.title}</div>
              <div style={{ font: '400 11.5px Ubuntu,sans-serif', color: '#8C9AB5', marginTop: 3 }}>{t.meta}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ font: `500 14px Ubuntu,sans-serif`, color: t.color }}>{t.amount}</div>
              <div style={{ font: '400 10.5px Ubuntu,sans-serif', color: '#8C9AB5', marginTop: 3 }}>{t.who}</div>
            </div>
          </div>
        ))}
        {v.txns.length === 0 && (
          <div style={{ padding: '26px 0', textAlign: 'center', font: '400 12.5px Ubuntu,sans-serif', color: '#8C9AB5' }}>
            Sin movimientos para este filtro.
          </div>
        )}
      </div>

      <button type="button" className="as-button" onClick={v.goSpend}
        style={{ marginTop: 16, background: '#0B2A66', borderRadius: 14, padding: '15px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 4px 14px rgba(11,42,102,.22)' }}>
        <div style={{ textAlign: 'left' }}>
          <div style={{ font: '500 13.5px Ubuntu,sans-serif', color: '#fff' }}>Distribución de gastos</div>
          <div style={{ font: '400 11.5px Ubuntu,sans-serif', color: '#B9C8E4', marginTop: 3 }}>Por categorías y por integrante</div>
        </div>
        <span style={{ font: '400 18px Ubuntu,sans-serif', color: '#F5A94B' }}>›</span>
      </button>
    </div>
  );
}
