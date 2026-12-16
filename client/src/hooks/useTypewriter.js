import { useEffect, useState } from 'react';

export default function useTypewriter(length, interval = 72) {
  const [visible, setVisible] = useState(1);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let count = 1;
    let timer;

    function showFullText() {
      if (!preference.matches) return;
      window.clearInterval(timer);
      setVisible(length);
    }

    if (preference.matches) {
      showFullText();
    } else {
      timer = window.setInterval(() => {
        count += 1;
        setVisible(count);
        if (count === length) window.clearInterval(timer);
      }, interval);
    }

    preference.addEventListener('change', showFullText);
    return () => {
      window.clearInterval(timer);
      preference.removeEventListener('change', showFullText);
    };
  }, [length, interval]);

  return visible;
}
