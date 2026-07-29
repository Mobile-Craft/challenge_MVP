import { useInstall } from '../state/InstallContext.jsx';

const BENEFITS = [
  'Ábrela desde tu pantalla de inicio, sin buscar el enlace.',
  'Pantalla completa, sin la barra del navegador.',
  'Con su propio icono, como cualquier otra app.',
];

function IosSteps() {
  return (
    <ol className="install-steps">
      <li>
        Toca <strong>Compartir</strong> en la barra de Safari
        <svg width="15" height="17" viewBox="0 0 15 17" fill="none" stroke="#0E7C9B" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7.5 10.5V1.8M4.6 4.4 7.5 1.5l2.9 2.9" />
          <path d="M3.4 7.2H2.2v8h10.6v-8h-1.2" />
        </svg>
      </li>
      <li>Elige <strong>Añadir a pantalla de inicio</strong>.</li>
      <li>Confirma con <strong>Añadir</strong>.</li>
    </ol>
  );
}

function ManualSteps() {
  return (
    <p className="install-note">
      Abre el menú de tu navegador y busca <strong>Instalar aplicación</strong> o{' '}
      <strong>Añadir a pantalla de inicio</strong>. Si no aparece, prueba con Chrome o Edge.
    </p>
  );
}

export default function InstallPrompt() {
  const { open, mode, install, dismiss } = useInstall();
  if (!open) return null;

  return (
    <>
      <button type="button" className="backdrop install-backdrop" onClick={dismiss} aria-label="Cerrar" />
      <div className="install-sheet" role="dialog" aria-modal="true" aria-labelledby="install-title">
        <div className="install-head">
          <img src="/icons/icon-192.png" alt="" width="56" height="56" className="install-icon" />
          <div>
            <div id="install-title" className="install-title">Instala Cuenta Familia</div>
            <div className="install-sub">Tenla como una app más en tu teléfono.</div>
          </div>
        </div>

        {mode === 'prompt' && (
          <ul className="install-list">
            {BENEFITS.map((b) => (
              <li key={b}>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#0E7C9B" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 10.5l4 4 8-9" />
                </svg>
                {b}
              </li>
            ))}
          </ul>
        )}
        {mode === 'ios' && <IosSteps />}
        {mode === 'manual' && <ManualSteps />}

        {mode === 'prompt' ? (
          <button type="button" className="btn-primary bold" onClick={install}>Instalar</button>
        ) : (
          <button type="button" className="btn-primary bold" onClick={dismiss}>Entendido</button>
        )}

        {mode === 'prompt' && (
          <button type="button" className="install-later as-button" onClick={dismiss}>Ahora no</button>
        )}
      </div>
    </>
  );
}
