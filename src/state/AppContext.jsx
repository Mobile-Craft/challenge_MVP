import { createContext, useContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { initialState, makeCode } from '../data/mock.js';
import { derive } from './derive.js';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setRaw] = useState(initialState);
  const toastTimer = useRef(null);
  const codeTimer = useRef(null);

  // setState compatible con la firma de la clase original: objeto parcial o updater.
  const setState = useCallback((patch) => {
    setRaw((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  }, []);

  useEffect(() => () => {
    clearTimeout(toastTimer.current);
    clearInterval(codeTimer.current);
  }, []);

  const flash = useCallback((msg) => {
    setState({ toast: msg });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setState({ toast: '' }), 2600);
  }, [setState]);

  const go = useCallback((screen) => {
    setState((s) => ({ screen, stack: [...s.stack, s.screen] }));
  }, [setState]);

  const pop = useCallback(() => {
    setState((s) => {
      const stack = [...s.stack];
      const prev = stack.pop() || 'app';
      return { screen: prev, stack };
    });
  }, [setState]);

  const generateCode = useCallback(() => {
    setState((s) => {
      const code = makeCode(s.atm.who, s.atm.amount);
      return { atm: { ...s.atm, codes: [code, ...s.atm.codes], viewing: code.id } };
    });
  }, [setState]);

  const cancelCode = useCallback((id) => {
    setState((s) => ({
      atm: {
        ...s.atm,
        viewing: s.atm.viewing === id ? null : s.atm.viewing,
        codes: s.atm.codes.map((c) => (c.id === id ? { ...c, status: 'cancelled' } : c)),
      },
    }));
  }, [setState]);

  const viewCode = useCallback((id) => {
    setState((s) => ({ atm: { ...s.atm, viewing: id } }));
  }, [setState]);

  // Con códigos de 24 h basta refrescar el reloj cada segundo mientras alguno
  // siga vigente; al expirar el último, el intervalo se apaga solo.
  const [now, setNow] = useState(() => Date.now());
  const codes = state.atm.codes;
  useEffect(() => {
    const anyActive = () => codes.some((c) => c.status === 'active' && c.expiresAt > Date.now());
    if (!anyActive()) return;
    codeTimer.current = setInterval(() => {
      setNow(Date.now());
      if (!anyActive()) clearInterval(codeTimer.current);
    }, 1000);
    return () => clearInterval(codeTimer.current);
  }, [codes]);

  const api = useMemo(
    () => ({ setState, flash, go, pop, generateCode, cancelCode, viewCode }),
    [setState, flash, go, pop, generateCode, cancelCode, viewCode]
  );

  const value = useMemo(() => ({ state, ...api, v: derive(state, api, now) }), [state, api, now]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de <AppProvider>');
  return ctx;
}
