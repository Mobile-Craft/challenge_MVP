import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const InstallContext = createContext(null);

const DISMISSED_KEY = 'cf-install-dismissed';

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

/** iOS no expone beforeinstallprompt: ahí se instala a mano desde Compartir. */
const isIOS = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export function InstallProvider({ children }) {
  const [deferred, setDeferred] = useState(null);
  const [installed, setInstalled] = useState(isStandalone);
  const [open, setOpen] = useState(false);
  const autoShown = useRef(false);

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
      setOpen(false);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  // Se ofrece sola una vez por navegador; después, solo desde el menú.
  useEffect(() => {
    if (installed || autoShown.current) return;
    if (localStorage.getItem(DISMISSED_KEY)) return;
    if (!deferred && !isIOS()) return;
    const t = setTimeout(() => {
      autoShown.current = true;
      setOpen(true);
    }, 2500);
    return () => clearTimeout(t);
  }, [deferred, installed]);

  const openInstall = useCallback(() => setOpen(true), []);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      /* modo privado: no pasa nada, solo se volverá a ofrecer */
    }
  }, []);

  const install = useCallback(async () => {
    if (!deferred) return 'unavailable';
    deferred.prompt();
    const { outcome } = await deferred.userChoice;
    setDeferred(null);
    setOpen(false);
    return outcome;
  }, [deferred]);

  const value = useMemo(
    () => ({
      open,
      installed,
      openInstall,
      dismiss,
      install,
      // 'prompt': instalación en un toque · 'ios': instrucciones manuales · 'manual': resto
      mode: deferred ? 'prompt' : isIOS() ? 'ios' : 'manual',
    }),
    [open, installed, openInstall, dismiss, install, deferred]
  );

  return <InstallContext.Provider value={value}>{children}</InstallContext.Provider>;
}

export function useInstall() {
  const ctx = useContext(InstallContext);
  if (!ctx) throw new Error('useInstall debe usarse dentro de <InstallProvider>');
  return ctx;
}
