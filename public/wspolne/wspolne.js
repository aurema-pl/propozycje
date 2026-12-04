/* Wspólne zachowania wszystkich propozycji: menu, filmy, zakładki, formularze, kalkulator, pojawianie się sekcji.
   Bez bibliotek. Każdy blok działa tylko wtedy, gdy znajdzie swoje elementy na stronie. */
(() => {
  const spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, o = document) => o.querySelector(s);
  const $$ = (s, o = document) => [...o.querySelectorAll(s)];

  /* --- Menu na telefonie i cień nagłówka po przewinięciu --- */
  const przelacznik = $('[data-menu-przelacznik]');
  const menu = $('[data-menu]');
  if (przelacznik && menu) {
    const ustaw = (otwarte) => {
      przelacznik.setAttribute('aria-expanded', String(otwarte));
      document.documentElement.classList.toggle('menu-otwarte', otwarte);
    };
    przelacznik.addEventListener('click', () => ustaw(przelacznik.getAttribute('aria-expanded') !== 'true'));
    addEventListener('keydown', (e) => { if (e.key === 'Escape') ustaw(false); });
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) ustaw(false); });
    matchMedia('(min-width: 62rem)').addEventListener('change', () => ustaw(false));
  }
  const naglowek = $('[data-naglowek]');
  if (naglowek) {
    const stan = () => naglowek.classList.toggle('przewiniety', scrollY > 8);
    addEventListener('scroll', stan, { passive: true });
    stan();
  }

  /* --- Filmy: przycisk [data-film] otwiera film w oknie; pętle [data-petla] grają tylko, gdy je widać --- */
  let okno, wideo, otwieracz;
  const zbudujOkno = () => {
    okno = document.createElement('dialog');
    okno.className = 'film-okno';
    okno.innerHTML = '<button type="button" class="film-zamknij" aria-label="Zamknij film"></button><video controls playsinline preload="metadata"></video>';
    document.body.append(okno);
    wideo = $('video', okno);
    $('.film-zamknij', okno).addEventListener('click', () => okno.close());
    okno.addEventListener('click', (e) => { if (e.target === okno) okno.close(); });
    okno.addEventListener('close', () => { wideo.pause(); wideo.removeAttribute('src'); wideo.load(); otwieracz?.focus(); });
  };
  document.addEventListener('click', (e) => {
    const p = e.target.closest('[data-film]');
    if (!p) return;
    e.preventDefault();
    if (!okno) zbudujOkno();
    otwieracz = p;
    wideo.src = p.dataset.film;
    okno.setAttribute('aria-label', p.getAttribute('aria-label') || 'Film');
    okno.showModal();
    wideo.play().catch(() => {});
  });
  $$('video[data-petla]').forEach((v) => {
    v.muted = true;
    if (spokojnie) { v.controls = true; return; }
    new IntersectionObserver(([w]) => {
      if (w.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    }, { rootMargin: '200px 0px' }).observe(v);
  });

  /* --- Zakładki: [data-zakladki] z przyciskami [role=tab] i panelami [role=tabpanel] --- */
  $$('[data-zakladki]').forEach((z) => {
    const karty = $$('[role="tab"]', z);
    const panele = $$('[role="tabpanel"]', z);
    const wybierz = (i, fokus) => {
      karty.forEach((k, j) => { k.setAttribute('aria-selected', String(i === j)); k.tabIndex = i === j ? 0 : -1; });
      panele.forEach((p, j) => { p.hidden = i !== j; });
      z.dataset.wybrana = String(i);
      if (fokus) karty[i].focus();
    };
    karty.forEach((k, i) => {
      k.addEventListener('click', () => wybierz(i));
      k.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); wybierz((i + d + karty.length) % karty.length, true); }
      });
    });
    wybierz(0);
  });

  /* --- Pytania: w jednej liście otwarte jest jedno naraz --- */
  $$('.faq').forEach((lista) => {
    const pozycje = $$('details', lista);
    pozycje.forEach((d) => d.addEventListener('toggle', () => { if (d.open) pozycje.forEach((o) => { if (o !== d) o.open = false; }); }));
  });

  /* --- Formularze: w podglądzie nic nie wysyłamy, pokazujemy tylko, jak zachowa się formularz --- */
  $$('[data-formularz]').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      let pierwszy = null;
      $$('[required]', f).forEach((pole) => {
        const pusty = !pole.value.trim();
        pole.setAttribute('aria-invalid', String(pusty));
        const blad = document.getElementById(pole.id + '-blad');
        if (blad) blad.hidden = !pusty;
        if (pusty && !pierwszy) pierwszy = pole;
      });
      const stan = $('[data-formularz-stan]', f);
      if (pierwszy) { pierwszy.focus(); if (stan) stan.hidden = true; return; }
      if (stan) stan.hidden = false;
    });
    f.addEventListener('input', (e) => {
      if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) {
        e.target.setAttribute('aria-invalid', 'false');
        const blad = document.getElementById(e.target.id + '-blad');
        if (blad) blad.hidden = true;
      }
    });
  });

  /* --- Pojawianie się: elementy [data-pokaz] dostają klasę „widac”, gdy wjadą na ekran --- */
  const doPokazania = $$('[data-pokaz]');
  if (doPokazania.length) {
    if (spokojnie || !('IntersectionObserver' in window)) doPokazania.forEach((el) => el.classList.add('widac'));
    else {
      const io = new IntersectionObserver((wpisy) => {
        wpisy.forEach((w) => { if (w.isIntersecting) { w.target.classList.add('widac'); io.unobserve(w.target); } });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
      doPokazania.forEach((el) => io.observe(el));
    }
  }

  /* --- Kalkulator potencjału automatyzacji. Punktacja 1:1 z obecnej strony aurema.pl (wytyczne z 3.12.2026):
         hala poniżej 6 m: kompletacja ze wskazaniem światłem lub wózki; hala od 6 m: magazyn pionowy Effimat. --- */
  $$('[data-kalkulator]').forEach((k) => {
    const form = $('form', k);
    const wynik = $('[data-kalk-wynik]', k);
    const pole = (n) => $(`[data-pole="${n}"]`, form);
    const liczba = (v) => { const s = String(v || '').replace(/[\s ]/g, '').replace(',', '.'); return s === '' ? NaN : Number(s); };
    const POLA = ['osoby', 'sku', 'zamowienia', 'pozycje', 'wysokosc'];
    const antresola = $('[data-antresola]', form);
    const pokazAntresole = () => { antresola.hidden = !(liczba(pole('wysokosc').value) >= 6); };
    pole('wysokosc').addEventListener('input', pokazAntresole);
    pokazAntresole();

    function ocen(osoby, sku, zamowieniaDziennie, pozycje, wysokosc, zAntresola) {
      const linieDziennie = zamowieniaDziennie * pozycje;
      const pobraniaNaGodzine = linieDziennie / 8; // 1 zmiana, 8 h
      if (sku > 15000 || (linieDziennie > 5000 && sku > 10000)) return { wynik: 'DOPRECYZUJMY_DANE', pobraniaNaGodzine };
      if (wysokosc < 6) {
        let p = 0;
        if (pobraniaNaGodzine >= 150) p += 40; else if (pobraniaNaGodzine >= 100) p += 30; else if (pobraniaNaGodzine >= 50) p += 20; else p += 5;
        if (osoby >= 6) p += 35; else if (osoby >= 3) p += 25; else if (osoby === 2) p += 15;
        if (sku >= 3000 || pozycje >= 3) p += 25; else if (sku >= 1000 || pozycje >= 2) p += 15; else p += 5;
        return { wynik: p >= 65 ? 'WYSOKI_POTENCJAL' : p >= 40 ? 'UMIARKOWANY_POTENCJAL' : 'NISKI_POTENCJAL', sciezka: 'ptl', punkty: p, pobraniaNaGodzine };
      }
      let p = 0;
      p += wysokosc >= 8 ? 15 : 10;
      p += zAntresola ? 5 : 15;
      if (sku < 1000 && pobraniaNaGodzine >= 100) p += 25;
      else if (sku >= 3000 && sku <= 8000) p += 25;
      else if (sku >= 1000 && sku < 3000) p += 18;
      else if (sku > 8000 && sku <= 15000) p += 12;
      else p += 3;
      if (pobraniaNaGodzine >= 150) p += 25; else if (pobraniaNaGodzine >= 100) p += 20; else if (pobraniaNaGodzine >= 50) p += 10;
      if (osoby >= 6) p += 20; else if (osoby >= 3) p += 14; else if (osoby === 2 && pobraniaNaGodzine >= 100) p += 12;
      return { wynik: p >= 65 ? 'WYSOKI_POTENCJAL' : p >= 40 ? 'UMIARKOWANY_POTENCJAL' : 'NISKI_POTENCJAL', sciezka: 'effimat', punkty: p, pobraniaNaGodzine };
    }

    const KIERUNEK = { ptl: 'kompletacja ze wskazaniem światłem lub wózki kompletacyjne', effimat: 'automatyczny magazyn pionowy Effimat' };
    const TEKST = {
      WYSOKI_POTENCJAL: ['Wysoki potencjał automatyzacji', {
        effimat: 'Wysokość hali, liczba pobrań i profil asortymentu przemawiają za automatycznym magazynem pionowym. Warto policzyć to dokładnie na Twoich danych.',
        ptl: 'Przy tej liczbie pobrań i osób przy kompletacji wskazywanie miejsc pobrania światłem lub wózki kompletacyjne zwykle wyraźnie skracają czas i ograniczają pomyłki.' }, 'wysoki'],
      UMIARKOWANY_POTENCJAL: ['Umiarkowany potencjał', 'Automatyzacja może się opłacić, ale wiele zależy od szczegółów: rotacji towaru, liczby zmian i planów wzrostu. Sprawdźmy je razem.', 'umiarkowany'],
      NISKI_POTENCJAL: ['Na razie niski potencjał', 'Przy tej skali pełna automatyzacja raczej się nie zwróci. Często więcej daje uporządkowanie procesu i rozmieszczenia towaru. Podpowiemy, od czego zacząć.', 'niski'],
      DOPRECYZUJMY_DANE: ['Doprecyzujmy dane', 'Przy takiej liczbie SKU i pobrań w grę wchodzą systemy dużej skali, np. shuttle lub miniload. To wymaga indywidualnej analizy, porozmawiajmy o szczegółach.', 'duzy'],
    };
    const tytul = $('[data-kalk-tytul]', wynik);
    const tekst = $('[data-kalk-tekst]', wynik);
    const meta = $('[data-kalk-meta]', wynik);
    const cta = $('[data-kalk-cta]', wynik);
    const fmt = (n) => Math.round(n).toLocaleString('pl-PL');

    form.addEventListener('input', (e) => { if (e.target.matches('[aria-invalid="true"]') && liczba(e.target.value) > 0) e.target.removeAttribute('aria-invalid'); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = {}, zle = [];
      for (const n of POLA) {
        const el = pole(n), x = liczba(el.value);
        if (!(x > 0)) { el.setAttribute('aria-invalid', 'true'); zle.push(el); } else { el.removeAttribute('aria-invalid'); v[n] = x; }
      }
      delete wynik.dataset.poziom;
      delete k.dataset.poziom;
      if (zle.length) {
        tytul.textContent = 'Uzupełnij parametry';
        tekst.textContent = zle.length === 1 ? 'Jedno pole jest puste lub ma niepoprawną wartość. Wpisz liczbę większą od zera.' : 'Kilka pól jest pustych lub ma niepoprawne wartości. Wpisz liczby większe od zera.';
        meta.hidden = true; cta.hidden = true;
        zle[0].focus();
        return;
      }
      const zAntresola = v.wysokosc >= 6 && pole('antresola').value === 'tak';
      const r = ocen(v.osoby, v.sku, v.zamowienia, v.pozycje, v.wysokosc, zAntresola);
      const [t, opis, poziom] = TEKST[r.wynik];
      tytul.textContent = t;
      tekst.textContent = typeof opis === 'string' ? opis : opis[r.sciezka];
      meta.textContent = `Ok. ${fmt(r.pobraniaNaGodzine)} pobrań na godzinę (1 zmiana, 8 h)` + (r.sciezka ? ` · kierunek: ${KIERUNEK[r.sciezka]}` : '');
      meta.hidden = false; cta.hidden = false;
      wynik.dataset.poziom = poziom;
      k.dataset.poziom = poziom;
      wynik.classList.remove('swiezy'); void wynik.offsetWidth; wynik.classList.add('swiezy');
      if (matchMedia('(max-width: 61.99rem)').matches) wynik.scrollIntoView({ behavior: spokojnie ? 'auto' : 'smooth', block: 'center' });
    });
  });
})();
