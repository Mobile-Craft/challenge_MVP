import { useState } from 'react';
import { useApp } from '../state/AppContext.jsx';
import { IconDoc } from '../components/Icons.jsx';

const field = {
  border: '1px solid #E2E7F0',
  borderRadius: 10,
  padding: 13,
  font: '400 14px Ubuntu,sans-serif',
  color: '#26364F',
  outline: 'none',
  width: '100%',
};

export default function AddMemberScreen() {
  const { v, flash } = useApp();
  const [form, setForm] = useState({ name: '', doc: '', birth: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="screen">
      <div style={{ textAlign: 'center', color: 'rgba(255,255,255,.85)', font: '400 13px/1.5 Ubuntu,sans-serif', paddingBottom: 14, maxWidth: 270, margin: '0 auto' }}>
        Elige el tipo de integrante. Los co-titulares administran la cuenta; los dependientes solo usan su monto.
      </div>

      <div className="card-soft" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ font: '400 13px Ubuntu,sans-serif', color: '#54648A' }}>Tipo de integrante</div>
        {v.newKinds.map((k) => (
          <button type="button" key={k.key} className="as-button" onClick={k.select}
            style={{ border: `1.5px solid ${k.border}`, background: k.bg, borderRadius: 14, padding: 14, display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', border: `1.5px solid ${k.dotBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', marginTop: 2 }}>
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: k.dot }} />
            </div>
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ font: '500 13.5px Ubuntu,sans-serif', color: '#0B2A66' }}>{k.label}</div>
              <div style={{ font: '400 11.5px/1.45 Ubuntu,sans-serif', color: '#6B7A99', marginTop: 3 }}>{k.hint}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="card-soft" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ font: '500 14.5px Ubuntu,sans-serif', color: '#0B2A66' }}>Datos del integrante</div>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ font: '400 12px Ubuntu,sans-serif', color: '#54648A' }}>Nombre completo</span>
          <input type="text" placeholder="Ej. Laura Méndez" value={form.name} onChange={set('name')} style={field} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ font: '400 12px Ubuntu,sans-serif', color: '#54648A' }}>{v.docLabel}</span>
          <input type="text" placeholder={v.docPlaceholder} value={form.doc} onChange={set('doc')} style={field} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ font: '400 12px Ubuntu,sans-serif', color: '#54648A' }}>Fecha de nacimiento</span>
          <input type="text" placeholder="DD / MM / AAAA" value={form.birth} onChange={set('birth')} style={field} />
        </label>
      </div>

      <div className="card-soft" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ font: '500 14.5px Ubuntu,sans-serif', color: '#0B2A66' }}>Documento aval</div>
        <div style={{ font: '400 11.5px/1.5 Ubuntu,sans-serif', color: '#6B7A99' }}>{v.avalHint}</div>
        {v.avalDocs.map((d) => (
          <button type="button" key={d.label} className="as-button" onClick={() => flash(`${d.label}: carga simulada completada.`)}
            style={{ border: '1.5px dashed #C9D3E4', borderRadius: 12, padding: 14, display: 'flex', alignItems: 'center', gap: 12, background: 'none' }}>
            <IconDoc />
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ font: '400 13px Ubuntu,sans-serif', color: '#0B2A66' }}>{d.label}</div>
              <div style={{ font: '400 11px Ubuntu,sans-serif', color: '#8C9AB5', marginTop: 2 }}>{d.note}</div>
            </div>
            <span style={{ font: '500 12.5px Ubuntu,sans-serif', color: '#0E7C9B' }}>Subir</span>
          </button>
        ))}
      </div>

      <div className="card-soft" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ font: '500 14.5px Ubuntu,sans-serif', color: '#0B2A66' }}>Tarjeta</div>
        <div style={{ display: 'flex', gap: 10 }}>
          {v.newCards.map((c) => (
            <button type="button" key={c.label} className="as-button" onClick={c.select}
              style={{ flex: 1, textAlign: 'center', padding: '13px 6px', borderRadius: 12, font: '500 13px Ubuntu,sans-serif', border: `1.5px solid ${c.border}`, background: c.bg, color: c.color, justifyContent: 'center' }}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <button type="button" className="btn-primary bold" onClick={v.submitMember}>{v.submitLabel}</button>
      <div className="hint">La validación del documento puede tomar hasta 24 horas hábiles.</div>
    </div>
  );
}
