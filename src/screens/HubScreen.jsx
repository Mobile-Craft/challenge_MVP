import { useApp } from '../state/AppContext.jsx';
import { IconAtm, IconShield, IconList } from '../components/Icons.jsx';
import { Chevron } from '../components/ui.jsx';

export default function HubScreen() {
  const { v } = useApp();

  const shortcuts = [
    { onClick: v.goCash, icon: <IconAtm />, label: <>Código<br />Cash</> },
    { onClick: v.goAlerts, icon: <IconShield />, label: <>Bloqueos<br />y alertas</> },
    { onClick: v.goActivityAll, icon: <IconList />, label: <>Traza de<br />pagos</> },
  ];

  return (
    <div className="screen">
      <div style={{ textAlign: 'center', color: '#fff', paddingBottom: 16 }}>
        <div style={{ font: '400 13px Ubuntu,sans-serif', color: 'rgba(255,255,255,.8)' }}>Disponible del presupuesto familiar</div>
        <div style={{ font: '700 34px Ubuntu,sans-serif', marginTop: 4 }}>{v.budgetLeftStr}</div>
        <div style={{ font: '400 12.5px Ubuntu,sans-serif', color: 'rgba(255,255,255,.75)', marginTop: 4 }}>
          de {v.budgetTotalStr} · julio 2026
        </div>
      </div>

      <div className="card">
        <div className="progress-track big">
          <div className="progress-fill" style={{ width: `${v.spentPct}%` }} />
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 12, font: '400 11.5px Ubuntu,sans-serif', color: '#6B7A99' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 9, height: 9, borderRadius: 3, background: '#0E7C9B' }} />Gastado {v.spentStr}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 9, height: 9, borderRadius: 3, background: '#EDF0F6' }} />Disponible {v.budgetLeftStr}
          </span>
        </div>
        <button type="button" className="as-button" onClick={v.goBudget}
          style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid #EDF0F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none' }}>
          <span style={{ font: '500 14px Ubuntu,sans-serif', color: '#0B2A66' }}>Administrar presupuesto compartido</span>
          <Chevron />
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
        {shortcuts.map((s, i) => (
          <button type="button" key={i} className="as-button" onClick={s.onClick}
            style={{ background: '#fff', borderRadius: 14, padding: '14px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, boxShadow: '0 2px 8px rgba(11,42,102,.07)' }}>
            {s.icon}
            <span style={{ font: '400 11px/1.2 Ubuntu,sans-serif', color: '#334E7C', textAlign: 'center' }}>{s.label}</span>
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
        <span style={{ font: '500 15px Ubuntu,sans-serif', color: '#0B2A66' }}>Integrantes</span>
        <span style={{ font: '400 12.5px Ubuntu,sans-serif', color: '#0E7C9B' }}>{v.memberCount}</span>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        {v.roleTabs.map((r) => (
          <button type="button" key={r.label} className="chip" onClick={r.select} style={{ background: r.bg, color: r.color }}>
            {r.label}
          </button>
        ))}
      </div>

      {v.visibleMembers.map((m) => (
        <button type="button" key={m.id} className="card-flat as-button" onClick={m.open}
          style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
            <div className="avatar" style={{ width: 42, height: 42, font: '500 14px Ubuntu,sans-serif', background: m.color }}>{m.initials}</div>
            <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
              <div style={{ font: '500 15px Ubuntu,sans-serif', color: '#0B2A66' }}>{m.name}</div>
              <div style={{ font: '400 12px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>{m.sub}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ font: '700 15px Ubuntu,sans-serif', color: m.amountColor }}>{m.leftStr}</div>
              <div style={{ font: '400 11px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>de {m.limitStr}</div>
            </div>
          </div>
          <div className="progress-track" style={{ width: '100%' }}>
            <div className="progress-fill" style={{ background: m.barColor, width: `${m.pct}%` }} />
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', width: '100%' }}>
            <span style={{ font: '500 10.5px Ubuntu,sans-serif', letterSpacing: '.4px', color: '#334E7C', background: '#EEF3FA', borderRadius: 6, padding: '4px 8px' }}>{m.cardLabel}</span>
            <span style={{ font: '500 10.5px Ubuntu,sans-serif', letterSpacing: '.4px', padding: '4px 8px', borderRadius: 6, color: m.stateColor, background: m.stateBg }}>{m.stateLabel}</span>
            <span style={{ flex: 1 }} />
            <span style={{ font: '400 11.5px Ubuntu,sans-serif', color: '#6B7A99' }}>{m.lastActivity}</span>
          </div>
        </button>
      ))}

      <button type="button" className="card-flat as-button" onClick={v.goAddMember}
        style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: '50%', border: '1.6px dashed #0E7C9B', color: '#0E7C9B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flex: 'none' }}>+</div>
        <div style={{ flex: 1, textAlign: 'left' }}>
          <div style={{ font: '500 14px Ubuntu,sans-serif', color: '#0B2A66' }}>Agregar integrante</div>
          <div style={{ font: '400 11.5px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>Dependiente o co-titular, con documento de aval</div>
        </div>
        <Chevron />
      </button>
    </div>
  );
}
