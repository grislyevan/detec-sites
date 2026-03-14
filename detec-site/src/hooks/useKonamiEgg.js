import { useEffect, useState } from 'react';

const KONAMI = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A

export function useKonamiEgg(onTrigger) {
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    let sequence = [];

    const handleKeyDown = (e) => {
      sequence = [...sequence.slice(-(KONAMI.length - 1)), e.keyCode];
      if (sequence.length === KONAMI.length && sequence.every((k, i) => k === KONAMI[i])) {
        setTriggered(true);
        onTrigger?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onTrigger]);

  return triggered;
}
