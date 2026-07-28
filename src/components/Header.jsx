import { useApp } from '../state/AppContext.jsx';
import { IconBack } from '../components/Icons.jsx';
import { todayLabel } from '../lib/format.js';

export default function Header() {
  const { v } = useApp();

  if (!v.showBack) {
    return (
      <header className="hdr-app">
        <button type="button" className="hamburger" onClick={v.openDrawer} aria-label="Abrir menú">
          <span /><span />
        </button>
        <div className="hdr-app-title">
          <div className="greet">Hola, {v.viewerName}</div>
          <div className="date">{todayLabel()}</div>
        </div>
        <div className="avatar-badge">
          <div className="avatar" style={{ width: 46, height: 46, font: '400 16px Ubuntu,sans-serif', background: '#0E7C9B' }}>
            {v.viewerInitials}
          </div>
          <span className="notif-dot">3</span>
        </div>
      </header>
    );
  }

  return (
    <header className="hdr-back">
      <button type="button" className="back-btn" onClick={v.back} aria-label="Volver">
        <IconBack />
      </button>
      <div className="hdr-back-title">{v.title}</div>
    </header>
  );
}
