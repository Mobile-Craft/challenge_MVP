import { useApp } from '../state/AppContext.jsx';
import { IconAtm, IconCard, IconTransferSm } from '../components/Icons.jsx';

/**
 * Vista de un integrante dependiente. `variant` = 'menor' | 'mayor'.
 * El menor solo consulta; el mayor de edad tiene accesos rápidos.
 */
export default function DependentView({ variant }) {
  const { v } = useApp();
  const isMinor = variant === 'menor';
  const d = isMinor ? v.minor : v.adult;

  const headerBg = isMinor
    ? 'linear-gradient(180deg,#F09B3E 0,#D97A11 100%)'
    : 'linear-gradient(180deg,#29ABCB 0,#0E7C9B 100%)';

  return (
    <div className="overlay">
      <div className="overlay-hdr" style={{ background: headerBg }}>
        <div className="overlay-statusbar">
          <span>2:48</span>
          <span style={{ fontSize: 11, opacity: .9 }}>▮▮▮ WiFi 84</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14 }}>
          <button type="button" className="hamburger" onClick={v.openDrawer} aria-label="Abrir menú">
            <span /><span />
          </button>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ font: '400 19px Ubuntu,sans-serif' }}>Hola, {d.first}</div>
            <div style={{ font: '400 12px Ubuntu,sans-serif', opacity: .8, marginTop: 2 }}>{d.role}</div>
          </div>
          <div className="overlay-avatar">{d.initials}</div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 22 }}>
          <div style={{ font: '400 12.5px Ubuntu,sans-serif', opacity: .85 }}>Mi saldo disponible</div>
          <div style={{ font: '700 40px Ubuntu,sans-serif', marginTop: 6 }}>{d.leftStr}</div>
          <div style={{ font: '400 12px Ubuntu,sans-serif', opacity: .8, marginTop: 6 }}>de {d.limitStr} asignados este mes</div>
        </div>
      </div>

      <div className="overlay-body">
        {!isMinor && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button type="button" className="as-button" onClick={v.adultCash}
              style={{ background: '#fff', borderRadius: 14, padding: '16px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9, boxShadow: '0 2px 8px rgba(11,42,102,.07)' }}>
              <IconAtm />
              <span style={{ font: '400 12px Ubuntu,sans-serif', color: '#334E7C' }}>Código Cash</span>
            </button>
            <button type="button" className="as-button" onClick={v.adultTransfer}
              style={{ background: '#fff', borderRadius: 14, padding: '16px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9, boxShadow: '0 2px 8px rgba(11,42,102,.07)' }}>
              <IconTransferSm />
              <span style={{ font: '400 12px Ubuntu,sans-serif', color: '#334E7C' }}>Transferir</span>
            </button>
          </div>
        )}

        <div style={{ background: '#fff', borderRadius: 16, padding: 16, boxShadow: '0 2px 10px rgba(11,42,102,.08)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <IconCard color={isMinor ? '#D97A11' : '#0E7C9B'} />
          <div style={{ flex: 1 }}>
            <div style={{ font: '500 13.5px Ubuntu,sans-serif', color: '#0B2A66' }}>Mi tarjeta {d.cardShort} ••{d.last4}</div>
            <div style={{ font: '400 11.5px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>{d.stateLabel}</div>
          </div>
        </div>

        <div style={{ font: '500 15px Ubuntu,sans-serif', color: '#0B2A66' }}>Mis movimientos</div>
        <div style={{ background: '#fff', borderRadius: 16, padding: '0 16px 6px', boxShadow: '0 2px 10px rgba(11,42,102,.08)' }}>
          {d.txns.map((t, i) => (
            <div key={i} style={{ padding: '15px 0', display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid #EDF0F6' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: t.circleBg, color: t.arrowColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flex: 'none' }}>
                {t.arrow}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ font: '400 13.5px Ubuntu,sans-serif', color: '#26364F', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.title}</div>
                <div style={{ font: '400 11.5px Ubuntu,sans-serif', color: '#8C9AB5', marginTop: 3 }}>{t.meta}</div>
              </div>
              <div style={{ font: '500 14px Ubuntu,sans-serif', color: t.color }}>{t.amount}</div>
            </div>
          ))}
        </div>

        {isMinor ? (
          <div style={{ background: '#FDF0E1', borderRadius: 16, padding: 16, font: '400 12.5px/1.5 Ubuntu,sans-serif', color: '#A85C08' }}>
            Tus papás administran tu monto y tus bloqueos.
          </div>
        ) : (
          <div style={{ background: '#E7F1F5', borderRadius: 16, padding: 16, font: '400 12.5px/1.5 Ubuntu,sans-serif', color: '#0A5E77' }}>
            Puedes transferir y generar Código Cash dentro de tu límite. El presupuesto, los bloqueos y los demás integrantes solo los administran los titulares.
          </div>
        )}
      </div>
    </div>
  );
}
