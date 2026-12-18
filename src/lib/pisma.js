// Свака страна се гради два пута: ћирилица (/strana) и латиница (/lat/strana).
export function pisma() {
  return [{ params: { s: undefined } }, { params: { s: 'lat' } }];
}
