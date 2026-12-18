import podaci from '../data/akcije-krvi.json';

const fmtDan = new Intl.DateTimeFormat('sr-Cyrl', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Sarajevo' });

/** Термини од данас надаље, сортирани. Прошле термине додатно крије и скрипта у прегледачу. */
export function terminiKrvi() {
  const danas = new Date().toISOString().slice(0, 10);
  return podaci.termini
    .filter((t) => t.datum >= danas)
    .sort((a, b) => a.datum.localeCompare(b.datum))
    .map((t) => ({ ...t, datumTekst: fmtDan.format(new Date(t.datum + 'T12:00:00')) }));
}
