/* Propozycja 6: rysunek hali na pierwszym ekranie. Po wczytaniu strony operator raz przechodzi całą drogę
   w hali „Przed”, potem widok sam przechodzi w „Po”. Przyciski pozwalają wrócić do każdego z widoków. */
(() => {
  const hala = document.querySelector('[data-hala]');
  if (!hala) return;
  const przyciski = [...hala.querySelectorAll('[data-hala-stan]')];
  const drogaPrzed = hala.querySelector('.hala-droga-przed');
  let reczenie = false;
  let czekanie;

  const ustaw = (stan) => {
    hala.dataset.stan = stan;
    przyciski.forEach((p) => p.setAttribute('aria-pressed', String(p.dataset.halaStan === stan)));
  };
  przyciski.forEach((p) =>
    p.addEventListener('click', () => {
      reczenie = true;
      clearTimeout(czekanie);
      ustaw(p.dataset.halaStan);
    }),
  );
  ustaw(hala.dataset.stan);

  // Jedno automatyczne przejście: gdy operator skończy obchód, pokazujemy halę po automatyzacji.
  drogaPrzed?.addEventListener('animationend', () => {
    if (reczenie) return;
    czekanie = setTimeout(() => !reczenie && ustaw('po'), 700);
  });
})();
