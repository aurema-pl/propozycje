/* Propozycja 5 „Plakat”: delikatna paralaksa dużych kół (słońc).
   Element z atrybutem data-paralaksa="0.2" przesuwa się wolniej niż treść sekcji, w której leży.
   Liczba ujemna (np. "-0.3") działa odwrotnie: koło dojeżdża na miejsce, gdy sekcja wjeżdża na środek ekranu
   (tak wschodzi słońce w ostatniej sekcji). Skrypt ustawia tylko zmienną CSS --p (w pikselach);
   jak ją wykorzystać, decyduje arkusz public/w5/styl.css. Przy ograniczonym ruchu nic się nie dzieje. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const kola = [...document.querySelectorAll('[data-paralaksa]')];
  if (!kola.length) return;

  let czeka = false;
  const licz = () => {
    czeka = false;
    const h = innerHeight;
    for (const k of kola) {
      const sekcja = k.closest('section, footer') || k.parentElement;
      const r = sekcja.getBoundingClientRect();
      // Sekcji daleko poza ekranem nie liczymy
      if (r.bottom < -h || r.top > 2 * h) continue;
      // Ile środek sekcji jest od środka ekranu (dodatnio: sekcja jest niżej)
      const odSrodka = r.top + Math.min(r.height, h) / 2 - h / 2;
      const sila = parseFloat(k.dataset.paralaksa || '0.2');
      let p = -odSrodka * sila;
      // Wschodzące słońce zatrzymuje się na swoim miejscu i dalej nie jedzie w górę
      if (sila < 0) p = Math.max(0, p);
      k.style.setProperty('--p', p.toFixed(1));
    }
  };
  const naPrzewiniecie = () => {
    if (!czeka) {
      czeka = true;
      requestAnimationFrame(licz);
    }
  };
  addEventListener('scroll', naPrzewiniecie, { passive: true });
  addEventListener('resize', naPrzewiniecie);
  licz();
})();
