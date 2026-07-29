import { useApp } from '../state/AppContext.jsx';
import { useInstall } from '../state/InstallContext.jsx';
import { Toggle } from './ui.jsx';

export default function Drawer() {
  const { v } = useApp();
  const { installed, openInstall } = useInstall();

  return (
    <>
      <button type="button" className="backdrop" onClick={v.closeDrawer} aria-label="Cerrar menú" />
      <div className="drawer" role="dialog" aria-label="Menú">
        <div className="drawer-hdr" style={{ background: v.viewerBg }}>
          <div className="overlay-avatar" style={{ width: 52, height: 52, font: '500 17px Ubuntu,sans-serif' }}>{v.viewerInitials}</div>
          <div style={{ font: '500 16.5px Ubuntu,sans-serif', marginTop: 14 }}>{v.viewerName}</div>
          <div style={{ font: '400 12px Ubuntu,sans-serif', opacity: .85, marginTop: 3 }}>{v.viewerRole}</div>
        </div>

        <div className="drawer-body">
          <div className="drawer-section-label">VER EL PROTOTIPO COMO</div>
          {v.viewerOptions.map((o) => (
            <button type="button" key={o.key} className="drawer-option" onClick={o.select}
              style={{ background: o.bg, borderLeftColor: o.mark }}>
              <div className="avatar" style={{ width: 34, height: 34, background: o.color, font: '500 12px Ubuntu,sans-serif' }}>{o.initials}</div>
              <div style={{ flex: 1 }}>
                <div style={{ font: '500 13.5px Ubuntu,sans-serif', color: '#0B2A66' }}>{o.name}</div>
                <div style={{ font: '400 11px/1.4 Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>{o.perms}</div>
              </div>
            </button>
          ))}

          <div style={{ height: 1, background: '#EDF0F6', margin: '14px 22px' }} />

          <div className="drawer-section-label">ESTADO DEL PRODUCTO</div>
          <div className="drawer-link" style={{ paddingTop: 4 }}>
            <div style={{ flex: 1 }}>
              <div style={{ font: '400 14px Ubuntu,sans-serif', color: '#0B2A66' }}>Cuenta Familia activa</div>
              <div style={{ font: '400 11px/1.4 Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>
                Apágala para ver la oferta y el flujo de activación.
              </div>
            </div>
            <Toggle on={v.active} onClick={v.toggleProduct} label="Cuenta Familia activa" />
          </div>

          <div style={{ height: 1, background: '#EDF0F6', margin: '14px 22px' }} />

          {v.drawerLinks.map((l) => (
            <button type="button" key={l.label} className="drawer-link" onClick={l.tap}>
              <span style={{ font: '400 14px Ubuntu,sans-serif', color: l.color, flex: 1 }}>{l.label}</span>
              {l.locked && <span className="locked-badge">SOLO TITULAR</span>}
            </button>
          ))}

          {!installed && (
            <button
              type="button"
              className="drawer-link"
              onClick={() => { v.closeDrawer(); openInstall(); }}
            >
              <span style={{ font: '400 14px Ubuntu,sans-serif', color: '#0B2A66', flex: 1 }}>
                Instalar la app
              </span>
              <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="#0E7C9B" strokeWidth="1.7"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 2.8v9.4M6.4 8.8 10 12.4l3.6-3.6" />
                <path d="M3.6 13.6v2.1a1.5 1.5 0 0 0 1.5 1.5h9.8a1.5 1.5 0 0 0 1.5-1.5v-2.1" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </>
  );
}
