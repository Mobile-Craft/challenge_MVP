/** Piezas reutilizables extraídas del diseño. */

export function Avatar({ initials, color, size = 42, font = '500 14px Ubuntu,sans-serif', style, children }) {
  return (
    <div
      className="avatar"
      style={{ width: size, height: size, font, background: color, ...style }}
    >
      {initials}
      {children}
    </div>
  );
}

export function Toggle({ on, onClick, big = false, onColor = '#0E7C9B', label }) {
  return (
    <button
      type="button"
      className={`toggle${big ? ' big' : ''}`}
      onClick={onClick}
      aria-pressed={on}
      aria-label={label}
      style={{ background: on ? onColor : '#D3DAE7', justifyContent: on ? 'flex-end' : 'flex-start' }}
    >
      <span className="knob" />
    </button>
  );
}

export function ProgressBar({ pct, color = '#0E7C9B', big = false }) {
  return (
    <div className={`progress-track${big ? ' big' : ''}`}>
      <div className="progress-fill" style={{ background: color, width: `${pct}%` }} />
    </div>
  );
}

export function Chevron({ size = 19 }) {
  return <span className="chev" style={{ fontSize: size }}>›</span>;
}

export function SectionTitle({ children }) {
  return <div style={{ font: '500 14.5px Ubuntu,sans-serif', color: '#0B2A66' }}>{children}</div>;
}

/** Slider con relleno naranja proporcional (usa la variable CSS --p). */
export function RangeInput({ min, max, step, value, onChange, pct, ariaLabel }) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={onChange}
      aria-label={ariaLabel}
      style={{ width: '100%', '--p': pct }}
    />
  );
}
