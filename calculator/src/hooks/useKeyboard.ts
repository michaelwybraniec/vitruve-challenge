import { useEffect } from 'react';

export const useKeyboard = (
  onKeyPress: (key: string) => void,
  onEnter: () => void,
  onEscape: () => void,
  onBackspace: () => void
) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { key } = event;

      if (key === 'Enter') {
        event.preventDefault();
        onEnter();
      } else if (key === 'Escape') {
        event.preventDefault();
        onEscape();
      } else if (key === 'Backspace') {
        event.preventDefault();
        onBackspace();
      } else if (/[0-9+\-*/().%]/.test(key) || key === 'r' || key === '^') {
        event.preventDefault();
        onKeyPress(key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onKeyPress, onEnter, onEscape, onBackspace]);
};

