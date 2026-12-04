// Dzieli napis na dwa zdania po pierwszej kropce, np. „Najpierw proces. Potem technologia.”
// -> ['Najpierw proces.', 'Potem technologia.']. Tekst się nie zmienia, zmienia się tylko sposób pokazania
// (drugie zdanie składamy kursywą).
export function dwaZdania(tekst: string): [string, string] {
  const i = tekst.indexOf('. ');
  if (i < 0) return [tekst, ''];
  return [tekst.slice(0, i + 1), tekst.slice(i + 2)];
}
