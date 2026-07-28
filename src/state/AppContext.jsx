import { createContext, useContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { initialState } from '../data/mock.js';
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

  const startCode = useCallback(() => {
    const code = String(Math.floor(100000 + Math.random() * 899999));
    setState((s) => ({ atm: { ...s.atm, state: 'active', code, left: 300 } }));
    clearInterval(codeTimer.current);
    codeTimer.current = setInterval(() => {
      setState((s) => {
        const left = s.atm.left - 1;
        if (left <= 0) {
          clearInterval(codeTimer.current);
          return { atm: { ...s.atm, state: 'idle', left: 300 } };
        }
        return { atm: { ...s.atm, left } };
      });
    }, 1000);
  }, [setState]);

  const stopCode = useCallback(() => {
    clearInterval(codeTimer.current);
    setState((s) => ({ atm: { ...s.atm, state: 'idle', left: 300 } }));
  }, [setState]);

  const api = useMemo(
    () => ({ setState, flash, go, pop, startCode, stopCode }),
    [setState, flash, go, pop, startCode, stopCode]
  );

  const value = useMemo(() => ({ state, ...api, v: derive(state, api) }), [state, api]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de <AppProvider>');
  return ctx;
}
