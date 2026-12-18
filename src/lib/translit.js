// Ćirilica → latinica. Sadržaj sajta se piše samo ćirilicom,
// a latinična verzija (/lat/...) se pravi automatski iz gotovog HTML-a.

const MAP = {
  А: 'A', Б: 'B', В: 'V', Г: 'G', Д: 'D', Ђ: 'Đ', Е: 'E', Ж: 'Ž', З: 'Z', И: 'I',
  Ј: 'J', К: 'K', Л: 'L', Љ: 'Lj', М: 'M', Н: 'N', Њ: 'Nj', О: 'O', П: 'P', Р: 'R',
  С: 'S', Т: 'T', Ћ: 'Ć', У: 'U', Ф: 'F', Х: 'H', Ц: 'C', Ч: 'Č', Џ: 'Dž', Ш: 'Š',
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'đ', е: 'e', ж: 'ž', з: 'z', и: 'i',
  ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', ћ: 'ć', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'č', џ: 'dž', ш: 'š',
};
const DIGRAPH = { Љ: 'LJ', Њ: 'NJ', Џ: 'DŽ' };
const isUpper = (c) => !!c && c !== c.toLowerCase() && c === c.toUpperCase();

export function toLatin(text) {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (DIGRAPH[ch]) {
      // У ријечима писаним великим словима: ЉУБАВ → LJUBAV, а не LjUBAV
      const next = text[i + 1];
      const prev = text[i - 1];
      out += isUpper(next) || (isUpper(prev) && !(next && next !== next.toUpperCase())) ? DIGRAPH[ch] : MAP[ch];
    } else {
      out += MAP[ch] ?? ch;
    }
  }
  return out;
}

const ATTRS = /\s(alt|title|aria-label|placeholder|content|value|data-lat)="([^"]*)"/g;

/** Preslovljava tekst i vidljive atribute u HTML-u, a interne linkove usmjerava na /lat/. */
export function htmlToLatin(html) {
  const parts = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/i);
  return parts
    .map((part) => {
      if (!part) return part;
      if (/^<(script|style)/i.test(part)) return part;
      if (part.startsWith('<')) {
        let tag = part.replace(ATTRS, (_, name, val) => ` ${name}="${toLatin(val)}"`);
        if (!tag.includes('data-pismo')) tag = tag.replace(/\shref="\/(?!lat\/|lat"|_astro|img\/|dokumenti\/|favicon|apple-touch-icon)([^"]*)"/g, ' href="/lat/$1"');
        tag = tag.replace(/<html([^>]*)lang="sr-Cyrl"/, '<html$1lang="sr-Latn"');
        return tag;
      }
      return toLatin(part);
    })
    .join('');
}
