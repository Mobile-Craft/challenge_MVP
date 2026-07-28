import { useApp } from '../state/AppContext.jsx';
import { BENEFITS } from '../data/mock.js';
import { IconCheck } from '../components/Icons.jsx';

export default function OfferScreen() {
  const { v } = useApp();

  return (
    <div className="screen">
      <div style={{ textAlign: 'center', color: '#fff', paddingBottom: 16 }}>
        <div style={{ font: '700 22px Ubuntu,sans-serif' }}>Cuenta de Administración Familiar</div>
        <div style={{ font: '400 13px/1.5 Ubuntu,sans-serif', color: 'rgba(255,255,255,.85)', marginTop: 8, maxWidth: 280, marginLeft: 'auto', marginRight: 'auto' }}>
          Un producto que se activa sobre tu cuenta corriente. Sin abrir otra cuenta.
        </div>
      </div>

      <div className="card-soft" style={{ padding: '6px 18px' }}>
        {BENEFITS.map((b, i) => (
          <div key={b.t} style={{ padding: '14px 0', display: 'flex', gap: 12, alignItems: 'flex-start', borderBottom: i === BENEFITS.length - 1 ? 0 : '1px solid #EDF0F6' }}>
            <IconCheck />
            <div style={{ flex: 1 }}>
              <div style={{ font: '500 13.5px Ubuntu,sans-serif', color: '#0B2A66' }}>{b.t}</div>
              <div style={{ font: '400 11.5px/1.5 Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>{b.d}</div>
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="btn-primary" onClick={v.activate}>Activar Cuenta Familia</button>
      <div className="hint">Sin costo de apertura. La primera tarjeta digital se emite al instante.</div>
    </div>
  );
}
