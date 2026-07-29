import { useApp } from '../state/AppContext.jsx';
import { RangeInput } from '../components/ui.jsx';

/** Detalle de un código vigente: dígitos, cuenta regresiva y acciones. */
function CodeDetail({ c, onClose }) {
  return (
    <div className="screen">
      <div className="card-soft" style={{ padding: '26px 18px', textAlign: 'center' }}>
        <div style={{ font: '400 12.5px Ubuntu,sans-serif', color: '#6B7A99' }}>
          Código Cash para {c.first} · {c.amountStr}
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', margin: '18px 0 14px' }}>
          {c.digits.map((d, i) => (
            <div key={i} style={{ width: 44, height: 56, borderRadius: 12, background: '#0B2A66', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: '700 24px Ubuntu,sans-serif' }}>
              {d}
            </div>
          ))}
        </div>
        <div style={{ font: '500 14px Ubuntu,sans-serif', color: '#F07E13' }}>Expira en {c.countdown}</div>
        <div style={{ height: 6, borderRadius: 99, background: '#EDF0F6', margin: '14px 40px 0', overflow: 'hidden' }}>
          <div style={{ height: 6, background: '#F07E13', width: `${c.pct}%` }} />
        </div>
        <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
          <button type="button" className="as-button" onClick={c.cancel}
            style={{ flex: 1, border: '1.5px solid #C9D3E4', borderRadius: 12, padding: 13, font: '500 13.5px Ubuntu,sans-serif', color: '#0B2A66', background: 'none', justifyContent: 'center' }}>
            Cancelar
          </button>
          <button type="button" className="as-button" onClick={c.share}
            style={{ flex: 1, background: '#0B2A66', color: '#fff', borderRadius: 12, padding: 13, font: '500 13.5px Ubuntu,sans-serif', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#fff" strokeWidth="1.7"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 13V2.6M6.6 6 10 2.6 13.4 6" />
              <path d="M4.4 11v5.4a1 1 0 0 0 1 1h9.2a1 1 0 0 0 1-1V11" />
            </svg>
            Compartir
          </button>
        </div>
      </div>

      <div style={{ background: '#EEF3FA', borderRadius: 16, padding: 16, font: '400 12.5px/1.5 Ubuntu,sans-serif', color: '#334E7C' }}>
        Válido para un solo retiro en cualquier cajero de la red. El monto se descuenta del límite del integrante y recibirás la notificación al momento del cobro.
      </div>

      <button type="button" className="as-button" onClick={onClose}
        style={{ textAlign: 'center', font: '500 13.5px Ubuntu,sans-serif', color: '#0E7C9B', padding: '4px 0' }}>
        Volver a Código Cash
      </button>
    </div>
  );
}

function GenerateForm() {
  const { v } = useApp();
  return (
    <>
      <div className="card-soft" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ font: '400 13px Ubuntu,sans-serif', color: '#54648A' }}>Desde cuenta:</div>
        <div style={{ border: '1px solid #E2E7F0', borderRadius: 12, padding: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1 }}>
            <div style={{ font: '700 14px Ubuntu,sans-serif', color: '#0B2A66' }}>Cuenta Familia · 801960832</div>
            <div style={{ font: '400 11.5px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 3 }}>Disponible {v.budgetLeftStr}</div>
          </div>
          <span className="chev" style={{ fontSize: 20 }}>›</span>
        </div>

        <div style={{ font: '400 13px Ubuntu,sans-serif', color: '#54648A', marginTop: 2 }}>¿Para quién es el código?</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {v.members.map((m) => (
            <button type="button" key={m.id} className="as-button" onClick={m.select}
              style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 14px 9px 9px', borderRadius: 99, border: `1.5px solid ${m.selBorder}`, background: m.selBg, width: 'auto' }}>
              <div className="avatar" style={{ width: 26, height: 26, background: m.color, font: '500 10.5px Ubuntu,sans-serif' }}>{m.initials}</div>
              <span style={{ font: '400 13px Ubuntu,sans-serif', color: '#0B2A66' }}>{m.first}</span>
            </button>
          ))}
        </div>

        <div style={{ font: '400 13px Ubuntu,sans-serif', color: '#54648A', marginTop: 2 }}>Monto a retirar:</div>
        <div style={{ border: '1px solid #E2E7F0', borderRadius: 12, padding: 18, textAlign: 'center', font: '400 26px Ubuntu,sans-serif', color: '#26364F' }}>
          {v.atmAmountStr}
        </div>
        <RangeInput min={200} max={10000} step={100} value={v.atmAmount} onChange={v.setAtmAmount} pct={v.atmPct}
          ariaLabel="Monto a retirar" />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <div style={{ font: '700 12.5px Ubuntu,sans-serif', color: '#0B2A66' }}>Límite mínimo</div>
            <div style={{ font: '400 12px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>RD$200</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ font: '700 12.5px Ubuntu,sans-serif', color: '#0B2A66' }}>Límite máximo</div>
            <div style={{ font: '400 12px Ubuntu,sans-serif', color: '#6B7A99', marginTop: 2 }}>RD$10,000</div>
          </div>
        </div>
      </div>

      <button type="button" className="btn-primary bold" onClick={v.generateCode}>Generar Código Cash</button>
      <div className="hint">El código es válido por 24 horas y sirve para un solo retiro.</div>
    </>
  );
}

function ActiveList() {
  const { v } = useApp();
  if (v.activeCodes.length === 0) {
    return (
      <div className="card-soft" style={{ textAlign: 'center', padding: '30px 20px' }}>
        <div style={{ font: '400 13px/1.6 Ubuntu,sans-serif', color: '#6B7A99' }}>{v.activeEmpty}</div>
        <button type="button" className="as-button" onClick={v.cashTabs[0].select}
          style={{ marginTop: 14, textAlign: 'center', font: '500 13.5px Ubuntu,sans-serif', color: '#0E7C9B' }}>
          Generar uno ›
        </button>
      </div>
    );
  }

  return (
    <div className="card-soft" style={{ padding: '6px 18px' }}>
      {v.activeCodes.map((c, i) => (
        <button type="button" key={c.id} className="as-button" onClick={c.open}
          style={{ padding: '15px 0', display: 'flex', alignItems: 'center', gap: 12, borderBottom: i === v.activeCodes.length - 1 ? 0 : '1px solid #EDF0F6' }}>
          <div className="avatar" style={{ width: 38, height: 38, background: c.color, font: '500 12px Ubuntu,sans-serif' }}>{c.initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ font: '400 13.5px Ubuntu,sans-serif', color: '#26364F' }}>{c.who}</div>
            <div style={{ font: '500 13px Ubuntu,sans-serif', color: '#0B2A66', letterSpacing: '1.5px', marginTop: 3 }}>{c.code}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ font: '500 14px Ubuntu,sans-serif', color: '#26364F' }}>{c.amountStr}</div>
            <div style={{ font: '400 11px Ubuntu,sans-serif', color: '#F07E13', marginTop: 3 }}>{c.leftLabel}</div>
          </div>
          <span className="chev" style={{ fontSize: 18 }}>›</span>
        </button>
      ))}
    </div>
  );
}

function HistoryList() {
  const { v } = useApp();
  return (
    <>
      <div className="card-soft" style={{ padding: '6px 18px' }}>
        {v.cashList.map((c, i) => (
          <div key={i} style={{ padding: '15px 0', display: 'flex', alignItems: 'center', gap: 12, borderBottom: i === v.cashList.length - 1 ? 0 : '1px solid #EDF0F6' }}>
            <div className="avatar" style={{ width: 38, height: 38, background: c.color, font: '500 12px Ubuntu,sans-serif' }}>{c.initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ font: '400 13.5px Ubuntu,sans-serif', color: '#26364F' }}>{c.who}</div>
              <div style={{ font: '400 11.5px Ubuntu,sans-serif', color: '#8C9AB5', marginTop: 3 }}>{c.meta}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ font: '500 14px Ubuntu,sans-serif', color: '#26364F' }}>{c.amount}</div>
              <div style={{ font: '500 10.5px Ubuntu,sans-serif', letterSpacing: '.4px', color: c.stColor, marginTop: 3 }}>{c.state}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', font: '400 12px/1.6 Ubuntu,sans-serif', color: '#6B7A99', padding: '0 20px' }}>{v.cashEmpty}</div>
    </>
  );
}

export default function CashScreen() {
  const { v } = useApp();

  if (v.viewingCode) return <CodeDetail c={v.viewingCode} onClose={v.closeCode} />;

  return (
    <div className="screen">
      <div className="cash-tabs">
        {v.cashTabs.map((t) => (
          <button type="button" key={t.label} className="as-button cash-tab" onClick={t.select}
            style={{ background: t.bg, color: t.color, borderColor: t.border }}>
            {t.label}
            {t.count > 0 && <span className="cash-tab-count">{t.count}</span>}
          </button>
        ))}
      </div>

      {v.cashTab === 'Generar' && <GenerateForm />}
      {v.cashTab === 'Activos' && <ActiveList />}
      {(v.cashTab === 'Utilizados' || v.cashTab === 'Cancelados') && <HistoryList />}
    </div>
  );
}
