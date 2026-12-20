# Sklep z produktami cyfrowymi — Netlify + naffy

Gotowy, kompletny sklep (katalog + koszyk nie potrzebny — każdy produkt ma własny link
płatniczy wystawiony przez **naffy**). Cała oferta opisana jest w jednym pliku:
`data/products.json`. Okładki generują się automatycznie przy buildzie.

## Struktura

```
index.html            – szkielet strony (treść wstawiana z danych)
css/styles.css        – wygląd (mobile-first, ciemny motyw)
js/app.js             – renders katalogu z data/products.json
data/products.json     – ⭐ Jedyne miejsce do edycji: marka, kategorie, produkty, linki naffy
scripts/make-covers.mjs– generuje okładki SVG (build na Netlify)
scripts/serve.mjs      – lokalny podgląd: node scripts/serve.mjs → http://localhost:8080
netlify.toml           – konfiguracja builda i publikacji
```

## Krok 1 — Podgląd lokalny (opcjonalnie)

```powershell
node scripts/make-covers.mjs   # wygeneruj okładki
node scripts/serve.mjs         # http://localhost:8080
```

## Krok 2 — GitHub + Netlify (hosting strony)

1. Załóż konto na [github.com](https://github.com) i utwórz puste repozytorium, np. `moj-sklep`.
2. Wgraj zawartość tego katalogu do repo (przez github.com → *Upload files*, easiest way:
   ZIP seluruh plików — bez `node_modules`, ich nie ma).
3. Załóż konto na [netlify.com](https://www.netlify.com) → **Add new site** → **Import an existing project**
   → wybierz GitHub i repozytorium `moj-sklep`.
4. Netlify sam odczyta `netlify.toml`: build = `node scripts/make-covers.mjs`, publikacja = katalog główny.
   Kliknij **Deploy site**. Strona działa pod adresem `nazwa.netlify.app` (HTTPS za darmo).

## Krok 3 — naffy (płatności i dostawa)

1. Załóż darmowe konto na [naffy.io](https://www.naffy.io/pl) (hosting plików i płatności
   obsługuje naffy; płacisz prowizję 6% netto tylko od sprzedaży).
2. W panelu naffy dodaj produkty cyfrowe (e-booki, pliki, kursy), ustaw ceny i metody
   płatności (np. BLIK) — szczegóły: [help.naffy.io](https://help.naffy.io/pl/jak-dziala-naffy).
3. Skopiuj **link zakupu** każdego produktu z panelu naffy.

## Krok 4 — Podłącz swoje produkty i linki do sklepu

Edytuj `data/products.json`:

- `site` → nazwa sklepu, hasło, opis, e-mail kontaktowy,
- `products[]` → tytuły, opisy, ceny (`price` w zł), kolory okładek (`coverFrom`/`coverTo`)
  oraz **`naffyUrl`** = link zakupu skopiowany z panelu naffy (zastąp placeholder
  `https://naffy.io/WKLEJ-LINK-DO PRODUKTU`),
- dodaj/usuń kategorie i produkty dowolnie — okładki i nawigacja generują się same.

Zmień w repo → Netlify redeployuje stronę automatycznie (~1 min).

## Krok 5 (opcjonalnie) — własna domena

Netlify → *Domain management* → dodaj domenę (np. `twoj-sklep.pl`) i Follow its DNS instructions.
