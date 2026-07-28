import { useApp } from '../state/AppContext.jsx';
import { Toggle } from '../components/ui.jsx';

function BlockRow({ row }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ flex: 1 }}>
        <div style={{ font: '400 13.5px Ubuntu,sans-serif', color: '#0B2A66' }}>{row.label}</div>
        <div style={{ font: '400 11px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>{row.hint}</div>
      </div>
      <Toggle on={row.on} onClick={row.toggle} onColor="#C0392B" label={row.label} />
    </div>
  );
}

export default function AlertsScreen() {
  const { v, flash } = useApp();

  return (
    <div className="screen">
      <div style={{ textAlign: 'center', color: '#fff', paddingBottom: 14 }}>
        <div style={{ font: '400 13.5px/1.5 Ubuntu,sans-serif', color: 'rgba(255,255,255,.85)', maxWidth: 280, margin: '0 auto' }}>
          Activa los bloqueos de cada integrante. Un bloqueo rechaza el consumo y te envía la alerta.
        </div>
      </div>

      {v.blockMembers.map((b) => (
        <div key={b.id} className="card-soft" style={{ padding: 0, overflow: 'hidden' }}>
          <button type="button" className="as-button" onClick={b.expand}
            style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12, background: 'none' }}>
            <div className="avatar" style={{ width: 38, height: 38, background: b.color, font: '500 13px Ubuntu,sans-serif' }}>{b.initials}</div>
            <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
              <div style={{ font: '500 14.5px Ubuntu,sans-serif', color: '#0B2A66' }}>{b.name}</div>
              <div style={{ font: '400 11.5px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>{b.role} · {b.countLabel}</div>
            </div>
            <span style={{ color: '#F07E13', fontSize: 15 }}>{b.chevron}</span>
          </button>

          {b.open && (
            <div style={{ padding: '0 18px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ font: '500 11.5px Ubuntu,sans-serif', letterSpacing: '.6px', color: '#8C9AB5', borderTop: '1px solid #EDF0F6', paddingTop: 14 }}>CANALES</div>
              {b.channels.map((c) => <BlockRow key={c.key} row={c} />)}

              <div style={{ font: '500 11.5px Ubuntu,sans-serif', letterSpacing: '.6px', color: '#8C9AB5', borderTop: '1px solid #EDF0F6', paddingTop: 14 }}>TIPOS DE COMERCIO</div>
              {b.categories.map((c) => <BlockRow key={c.key} row={c} />)}

              <button type="button" className="as-button" onClick={() => flash('Agregar comercio o zona — disponible en la versión completa.')}
                style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#0E7C9B', font: '500 13px Ubuntu,sans-serif', borderTop: '1px solid #EDF0F6', paddingTop: 14, background: 'none' }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', border: '1.5px dashed #0E7C9B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flex: 'none' }}>+</span>
                Agregar comercio o zona específica
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
