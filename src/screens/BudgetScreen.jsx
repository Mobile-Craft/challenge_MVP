import { useApp } from '../state/AppContext.jsx';
import { RangeInput } from '../components/ui.jsx';

export default function BudgetScreen() {
  const { v } = useApp();

  return (
    <div className="screen">
      <div style={{ textAlign: 'center', color: '#fff', paddingBottom: 16 }}>
        <div style={{ font: '400 13px Ubuntu,sans-serif', color: 'rgba(255,255,255,.8)' }}>Sin asignar</div>
        <div style={{ font: '700 34px Ubuntu,sans-serif', marginTop: 4 }}>{v.unassignedStr}</div>
        <div style={{ font: '400 12.5px Ubuntu,sans-serif', color: 'rgba(255,255,255,.75)', marginTop: 4 }}>
          de {v.budgetTotalStr} en la cuenta madre
        </div>
      </div>

      <div className="card-soft" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ font: '500 14.5px Ubuntu,sans-serif', color: '#0B2A66' }}>Asignación por integrante</div>
        {v.members.map((m) => (
          <div key={m.id} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="avatar" style={{ width: 28, height: 28, font: '500 11px Ubuntu,sans-serif', background: m.color }}>{m.initials}</div>
              <span style={{ flex: 1, font: '400 13.5px Ubuntu,sans-serif', color: '#0B2A66' }}>{m.name}</span>
            </div>
            <RangeInput min={500} max={30000} step={500} value={m.limit} onChange={m.setLimit} pct={m.limitPct}
              ariaLabel={`Asignación de ${m.first}`} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1px solid #E2E7F0', borderRadius: 10, padding: '9px 12px' }}>
              <span style={{ font: '400 13px Ubuntu,sans-serif', color: '#8C9AB5' }}>RD$</span>
              <input type="text" inputMode="decimal" value={m.limitInputStr} onChange={m.setLimitText}
                aria-label={`Monto asignado a ${m.first}`}
                style={{ flex: 1, border: 0, outline: 'none', font: '700 15px Ubuntu,sans-serif', color: '#0B2A66', background: 'transparent', textAlign: 'right', width: '100%' }} />
            </div>
            <div style={{ font: '400 10.5px Ubuntu,sans-serif', color: '#8C9AB5' }}>Escribe el monto exacto o ajusta con la barra.</div>
          </div>
        ))}
      </div>

      <div style={{ background: '#EEF3FA', borderRadius: 16, padding: 16, font: '400 12.5px/1.5 Ubuntu,sans-serif', color: '#334E7C' }}>
        Los ajustes aplican de inmediato. Cada integrante recibe una notificación con su nuevo monto disponible.
      </div>
    </div>
  );
}
