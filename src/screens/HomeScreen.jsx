import { useApp } from '../state/AppContext.jsx';
import { ACCOUNTS } from '../data/mock.js';
import { fmt } from '../lib/format.js';

export default function HomeScreen() {
  const { v } = useApp();

  return (
    <div className="screen">
      {ACCOUNTS.map((a) => (
        <div className="card" key={a.id}>
          <div className="row-between">
            <span style={{ font: '700 14.5px Ubuntu,sans-serif', color: '#0B2A66' }}>{a.name}</span>
            <span style={{ font: '400 12.5px Ubuntu,sans-serif', color: '#6B7A99' }}>Balance disponible:</span>
          </div>
          <div className="row-between" style={{ marginTop: 6 }}>
            <span style={{ font: '400 16px Ubuntu,sans-serif', color: '#26364F' }}>{a.id}</span>
            <span style={{ font: '700 19px Ubuntu,sans-serif', color: '#F07E13' }}>{fmt(a.balance)}</span>
          </div>
        </div>
      ))}

      {v.active ? (
        <button type="button" className="card as-button" onClick={v.goHub}
          style={{ borderLeft: '4px solid #0E7C9B' }}>
          <div className="row-between">
            <span style={{ font: '700 14.5px Ubuntu,sans-serif', color: '#0B2A66' }}>Cuenta Familia</span>
            <span style={{ font: '400 12.5px Ubuntu,sans-serif', color: '#6B7A99' }}>Balance disponible:</span>
          </div>
          <div className="row-between" style={{ marginTop: 6 }}>
            <span style={{ font: '400 16px Ubuntu,sans-serif', color: '#26364F' }}>{v.members.length} integrantes</span>
            <span style={{ font: '700 19px Ubuntu,sans-serif', color: '#F07E13' }}>{v.budgetLeftStr}</span>
          </div>
          <div className="progress-track" style={{ marginTop: 14 }}>
            <div className="progress-fill" style={{ width: `${v.spentPct}%` }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
            <div style={{ display: 'flex' }}>
              {v.members.map((m) => (
                <div key={m.id} className="avatar"
                  style={{ width: 28, height: 28, background: m.color, font: '500 10px Ubuntu,sans-serif', border: '2px solid #fff', marginLeft: -8 }}>
                  {m.initials}
                </div>
              ))}
            </div>
            <span style={{ font: '500 13px Ubuntu,sans-serif', color: '#0E7C9B' }}>Ver detalle ›</span>
          </div>
        </button>
      ) : (
        <button type="button" className="as-button" onClick={v.goOffer}
          style={{ background: '#0B2A66', borderRadius: 18, padding: 18, boxShadow: '0 6px 20px rgba(11,42,102,.2)', color: '#fff' }}>
          <div style={{ font: '700 15px Ubuntu,sans-serif' }}>Nuevo: Cuenta Familia</div>
          <div style={{ font: '400 13px/1.5 Ubuntu,sans-serif', color: 'rgba(255,255,255,.85)', marginTop: 6, maxWidth: 250 }}>
            Reparte el presupuesto del hogar, asigna tarjetas a tus hijos y controla cada gasto.
          </div>
          <div style={{ marginTop: 14, font: '500 13.5px Ubuntu,sans-serif', color: '#F5A45B' }}>Conocer el producto ›</div>
        </button>
      )}
    </div>
  );
}
