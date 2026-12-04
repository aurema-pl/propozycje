/* Propozycja 3 „Przepływ”: ruch po linii. Bez bibliotek.
   1. Linia postępu pod nagłówkiem: zmienna --postep-strony (0–1) na <html>.
   2. Strona główna: zmienna --postep (0–1) na [data-trasa]. Słońce na linii stoi wtedy zawsze na środku ekranu,
      a odcinek nad nim jest rudy. Stacje [data-stacja], do których słońce już dojechało, dostają klasę „zapalona”.
   3. Podstrony: dopisuje kartom, krokom i liczbom znacznik data-pokaz, żeby wchodziły spokojnie przy przewijaniu
      (robi to wspolne.js, dlatego ten plik musi być wczytany przed nim).
   Przy ograniczonym ruchu (prefers-reduced-motion) słońce stoi na początku, a linia zostaje cała granatowa. */
(() => {
  const html = document.documentElement;
  const spokojnie = matchMedia('(prefers-reduced-motion: reduce)');
  const $$ = (s, o = document) => [...o.querySelectorAll(s)];

  /* --- 3. Podstrony: spokojne wejście elementów (kolejne w grupie z małym opóźnieniem) --- */
  $$('.podstrona > section:not(.s-wstep):not(.s-prawne)').forEach((sekcja) => {
    $$('.s-glowka, .lancuch, .s-media, .tabela-ramka, .listy, .przedpo, .formularz, .faq, .faq-bok, .s-stopka', sekcja).forEach((el) => el.setAttribute('data-pokaz', ''));
    $$('.karty, .kroki, .liczby, .realizacje, .realizacje-skrot, .pliki, .osoby, .ramki, .kanaly', sekcja).forEach((grupa) => {
      [...grupa.children].forEach((el, i) => {
        el.setAttribute('data-pokaz', '');
        el.style.setProperty('--i', String(Math.min(i, 5)));
      });
    });
  });

  /* --- 1 i 2. Postęp przewijania --- */
  const trasy = $$('[data-trasa]').map((t) => ({ t, tor: t.querySelector('[data-tor]') })).filter((x) => x.tor);
  const stacje = $$('[data-stacja]').map((s) => ({ s, kolo: s.querySelector('.g3-kolo') })).filter((x) => x.kolo);
  let czeka = false;

  function licz() {
    czeka = false;
    const wys = innerHeight;
    const max = html.scrollHeight - wys;
    html.style.setProperty('--postep-strony', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : '0');
    if (spokojnie.matches) {
      trasy.forEach(({ t }) => { t.style.removeProperty('--postep'); t.classList.remove('jedzie'); });
      stacje.forEach(({ s }) => s.classList.remove('zapalona'));
      return;
    }
    const srodek = wys * 0.5;
    for (const { t, tor } of trasy) {
      const r = tor.getBoundingClientRect();
      // Gdzie na stronie jest słońce: na samej górze stoi w dużym słońcu, po pierwszych ruchach
      // przewijania dojeżdża do środka ekranu i dalej jedzie razem z nim.
      const start = r.top + scrollY;
      const rozbieg = wys * 0.6;
      let pozycja = scrollY + srodek;
      if (start < srodek && scrollY < rozbieg) pozycja = start + scrollY * (1 + (srodek - start) / rozbieg);
      const p = r.height > 0 ? Math.min(1, Math.max(0, (pozycja - start) / r.height)) : 0;
      t.style.setProperty('--postep', p.toFixed(4));
      // Małe słońce pokazujemy dopiero, gdy ruszy z dużego słońca na pierwszym ekranie
      t.classList.toggle('jedzie', p > 0.002 && p < 0.999);
    }
    for (const { s, kolo } of stacje) {
      const r = kolo.getBoundingClientRect();
      s.classList.toggle('zapalona', r.top + r.height / 2 <= srodek + 1);
    }
  }
  const zaplanuj = () => {
    if (!czeka) {
      czeka = true;
      requestAnimationFrame(licz);
    }
  };
  addEventListener('scroll', zaplanuj, { passive: true });
  addEventListener('resize', zaplanuj);
  spokojnie.addEventListener('change', zaplanuj);
  // Wysokość strony zmienia się, gdy dociągną się zdjęcia i czcionka
  addEventListener('load', zaplanuj);
  if ('ResizeObserver' in window) new ResizeObserver(zaplanuj).observe(document.body);
  licz();
})();
