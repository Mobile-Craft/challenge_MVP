import { useApp } from '../state/AppContext.jsx';

export default function ProductsScreen() {
  const { v } = useApp();

  return (
    <div className="screen" style={{ gap: 12 }}>
      <div style={{ textAlign: 'center', color: 'rgba(255,255,255,.85)', font: '400 13px/1.5 Ubuntu,sans-serif', paddingBottom: 14, maxWidth: 250, margin: '0 auto' }}>
        Productos disponibles para tu perfil
      </div>
      {v.catalog.map((p) => (
        <button type="button" key={p.tag} className="card-flat as-button" onClick={p.tap}
          style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: '#EEF3FA', color: '#0B2A66', display: 'flex', alignItems: 'center', justifyContent: 'center', font: '500 12px Ubuntu,sans-serif', flex: 'none' }}>
            {p.tag}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ font: '500 14px Ubuntu,sans-serif', color: '#0B2A66' }}>{p.name}</div>
            <div style={{ font: '400 11.5px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 3 }}>{p.sub}</div>
          </div>
          <span style={{ font: '500 11px Ubuntu,sans-serif', letterSpacing: '.4px', padding: '4px 8px', borderRadius: 6, color: p.stColor, background: p.stBg, flex: 'none' }}>
            {p.state}
          </span>
        </button>
      ))}
    </div>
  );
}
