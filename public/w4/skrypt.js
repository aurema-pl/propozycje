/* Propozycja 4 „Nocna zmiana”: paralaksa osi strony, jedyny efekt ruchu, którego nie ma we wspólnym skrypcie.
   Sekcja [data-g4-paralaksa] dostaje zmienną --p od -1 (sekcja nad środkiem ekranu) do 1 (pod środkiem),
   a CSS przesuwa według niej słońce i tytuł w przeciwne strony.
   Wschód słońca w zamknięciu strony robi sam CSS: scena ma [data-pokaz] i dostaje klasę „widac” ze wspólnego skryptu.
   Przy ograniczeniu ruchu w systemie nic się tu nie dzieje. */
(() => {
  const spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const paralaksy = [...document.querySelectorAll('[data-g4-paralaksa]')];
  if (spokojnie || !paralaksy.length) return;

  // Liczymy raz na klatkę i tylko dla sekcji blisko ekranu
  let czeka = false;
  const licz = () => {
    czeka = false;
    const wys = innerHeight;
    paralaksy.forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.bottom < -wys || r.top > wys * 2) return;
      const srodek = r.top + r.height / 2;
      const p = Math.max(-1, Math.min(1, (srodek - wys / 2) / wys));
      s.style.setProperty('--p', p.toFixed(3));
    });
  };
  addEventListener('scroll', () => { if (!czeka) { czeka = true; requestAnimationFrame(licz); } }, { passive: true });
  addEventListener('resize', licz);
  licz();
})();
