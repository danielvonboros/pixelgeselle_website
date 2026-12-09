import { useEffect, useState } from "react";

// Zählt alle `interval` ms von 0 bis count-1, solange `running` true ist.
// Hebt einen Punkt nach dem anderen hervor, bis der Besucher mit der Maus übernimmt.
export const useAutoCycle = (count: number, interval: number, running: boolean) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!running || count < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), interval);
    return () => window.clearInterval(timer);
  }, [count, interval, running]);

  return [index, setIndex] as const;
};
