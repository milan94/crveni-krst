# Sajt Crvenog krsta Banja Luka

Statički sajt (Astro) za crvenikrstbanjaluka.org. Sadržaj se piše **samo ćirilicom**; latinična verzija (`/lat/...`) se pravi automatski (`src/middleware.js` + `src/lib/translit.js`).

## Pokretanje

```bash
npm install
npm run dev      # http://localhost:4321, izmjene se vide odmah
npm run build    # gotov sajt u dist/
```

## Šta se najčešće mijenja

| Šta | Gdje |
|---|---|
| Termini akcija davanja krvi | `src/data/akcije-krvi.json` (prošli termini se sami sakriju) |
| Adresa, telefon, račun, članarina, društvene mreže | `src/data/site.js` |
| Brojke „u godini“ (sekcija se ne prikazuje dok su `null`) | `src/data/statistika.json` |
| Donatori (logo u `public/img/donatori/`) | `src/data/donatori.json` |
| Dokumenti (PDF u `public/dokumenti/`) | `src/data/dokumenti.json` |
| Fotografije | `public/img/` |

Tekstovi strana su u `src/pages/[...s]/`. Folder `[...s]` znači da se svaka strana gradi dva puta: ćirilica i latinica.

## Objavljivanje

Preporuka: Cloudflare Pages (besplatno). Poveži Git repozitorijum, build komanda `npm run build`, izlazni folder `dist`. Svaki push na glavnu granu objavljuje sajt za minut. Domen crvenikrstbanjaluka.org se usmjeri na Cloudflare Pages.

Pregled za slanje linka: GitHub Pages, https://milan94.github.io/crveni-krst/ (`.github/workflows/pages.yml`, objavljuje se na svaki push na `main`). Ta verzija se gradi sa `BASE=/crveni-krst`, ima `noindex` i ne smeta pravom domenu.

## Otvorena pitanja (TODO u kodu)

- Provjeriti: žiro račun, iznos članarine, radno vrijeme, starosnu granicu za davaoce (stari tekst 18–60, prototip 18–65).
- dobrovoljno.ba trenutno ne odgovara; provjeriti tačnu adresu.
- Prijave (krv, volonteri): kad se napravi MailerLite/Brevo forma, upisati njenu action adresu u `site.js` → `servisi`. Do tada forma otvara poruku e-pošte.
- Instagram objave: napraviti besplatan Behold.so feed za @crvenikrst_banjaluka i upisati JSON adresu u `servisi.instagramFeed`. Objave se tada učitavaju same, bez ponovne izgradnje sajta.
- Nova fotografija za hero (sada je fotografija sa Nedjelje Crvenog krsta sa starog sajta).
