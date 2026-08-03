import { useEffect } from 'react';

export function useVeskBodyTheme() {
  useEffect(() => {
    const prev = document.body.style.cssText;
    document.body.style.margin = '0';
    document.body.style.background = '#f7f4ec';
    document.body.style.color = '#262a22';
    return () => {
      document.body.style.cssText = prev;
    };
  }, []);
}
