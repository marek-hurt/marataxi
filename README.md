# MaraTaxi

Jednoduchá webová vizitka taxislužby. Statický web — tři soubory, žádný build, žádné závislosti.

## Soubory

| Soubor | K čemu je |
| --- | --- |
| `index.html` | Veškerý obsah stránky (texty, ceník, kontakty) |
| `styles.css` | Vzhled — barvy, rozložení, mobilní zobrazení |
| `script.js` | Odeslání poptávkového formuláře a rok v patičce |

## Jak si stránku prohlédnout

Stačí otevřít `index.html` dvojklikem v prohlížeči.

## Co je potřeba doplnit

V souborech jsou zatím zástupné údaje. Před zveřejněním vyměnit:

- **Telefon** — `+420000000000` v `index.html` (na 4 místech: hlavička, hero, kontakt, patička)
- **E-mail** — `info@marataxi.cz` v `index.html` a v `script.js` (konstanta `EMAIL`)
- **Ceník** — sekce `#cenik` v `index.html`
- **Text „O mně“** — sekce `#o-mne` v `index.html`
- **Město / oblast působení** — hero a kontaktní karta

## Zveřejnění přes GitHub Pages

1. V repozitáři: **Settings → Pages**
2. *Source*: **Deploy from a branch**
3. *Branch*: `main`, složka `/ (root)` → **Save**

Za chvíli web poběží na `https://marek-hurt.github.io/marataxi/`.
