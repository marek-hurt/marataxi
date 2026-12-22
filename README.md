# Mára Taxi

Webová vizitka taxislužby pro Lovosice - rodinná firma s třicetiletou
tradicí. Jeden soubor, žádný build, žádné externí požadavky; stránka
se načte okamžitě.

## Soubory

| Soubor | K čemu je |
| --- | --- |
| `index.html` | Celá stránka - obsah, vzhled i strukturovaná data pohromadě |
| `robots.txt` | Povoluje vyhledávačům i AI robotům indexaci, odkazuje na sitemapu |
| `sitemap.xml` | Seznam stránek pro Google Search Console |
| `llms.txt` | Vizitka pro AI asistenty (ChatGPT, Perplexity, Claude) |
| `llms-full.txt` | Totéž podrobně - vozy, oblast, provozní doba, časté dotazy |

## Telefonní čísla

Na stránce jsou dvě: **737 526 664** a **776 295 860**. Když se některé mění,
je potřeba ho opravit všude - v titulku, v `description`, v obou tlačítkách,
v patičce a v poli `telephone` ve strukturovaných datech. Stejné číslo musí
být i v Google Business Profile a v katalozích, jinak si je Google nespáruje.

## Ještě zkontrolovat

- **Adresa** v `address` - PSČ `410 02` je obecné pro Lovosice; upravit
  podle skutečné provozovny
- **Doména** `marataxi.cz` - v `canonical`, `og:url`, `sitemap.xml`, `robots.txt`
  a ve strukturovaných datech

Ceník na stránce záměrně není - cena se říká do telefonu.

## Soubory pro AI asistenty

`llms.txt` a `llms-full.txt` jsou textové vizitky pro ChatGPT, Perplexity
a Claude - když se jich někdo zeptá na taxi v Lovosicích, čerpají odtud.
Konkurence je má taky, tak ať nezaostáváme.

**Když se změní telefon, vozy nebo oblast, je potřeba je upravit i tady** -
ne jen v `index.html`.

## Fotky

Největší zbývající vizuální vylepšení jsou **vlastní fotky obou vozů**.
Stačí je nahrát do repozitáře a vložit do sekce „Čím vozíme“. Zároveň
pomůžou v Business Profilu, kde fotky přímo ovlivňují pořadí.

---

# Jak se dostat v Googlu nahoru

Pořadí u dotazu „taxi Lovosice“ rozhoduje z větší části **Google Business
Profile**, ne web. Následující kroky jsou seřazené podle toho, co má největší
dopad.

## 1. Google Business Profile - největší páka

Mapový zápis se zobrazuje **nad** běžnými výsledky. Bez něj se na první místo
dostat nedá.

1. Založit na [business.google.com](https://business.google.com) zápis „Mára Taxi“
2. Kategorie: **Taxislužba** (hlavní), vedlejší *Letištní přeprava*
3. Oblast působení: Lovosice, Terezín, Libochovice, Třebenice, Roudnice nad Labem
4. Otevírací doba: **podle skutečnosti** (ne nonstop)
5. Telefon a odkaz na web - stejná čísla jako na stránce
6. Nahrát 5-10 fotek auta (zvenku, interiér, čisté sedačky)
7. Ověřit zápis pohlednicí nebo telefonem

## 2. Recenze

Nejsilnější faktor po samotném zápisu. Po každé jízdě poprosit zákazníka
o hodnocení - stačí QR kód na kartičce ve voze odkazující na recenzní
formulář. Na každou recenzi odpovědět, i na tu špatnou.

## 3. Vlastní doména

`marataxi.cz` působí v hledání lépe než `marek-hurt.github.io/marataxi`
a dá se nastavit zdarma na GitHub Pages (Settings → Pages → Custom domain).

## 4. Google Search Console

Zaregistrovat web na [search.google.com/search-console](https://search.google.com/search-console),
vložit `sitemap.xml` a požádat o indexaci. Ukáže, na které dotazy se web
zobrazuje a kde je pořadí slabé.

## 5. Zápisy v katalozích

Stejné jméno, adresa a telefon (přesně ve stejném tvaru) na: Firmy.cz,
Mapy.cz, Zlaté stránky, Najisto.cz. Google si tyhle zmínky ověřuje mezi sebou -
nesrovnalosti v telefonu nebo adrese pozici zhoršují.

## Co už je hotové na stránce

- Titulek s městem i telefonem - konkurence cílí titulkem na dvě města naráz,
  tenhle míří jen na „taxi Lovosice“
- `LocalBusiness` strukturovaná data: telefon, oblast, provozní doba, platby
- Popisek (meta description) s městem, čísly a třicetiletou praxí
- Jeden soubor bez externích skriptů a fontů → maximální rychlost načtení
- Mobilní zobrazení s telefonem jako hlavním prvkem
- `canonical`, Open Graph, `robots.txt`, `sitemap.xml`

## Zveřejnění

**Settings → Pages** → *Source*: `Deploy from a branch` → branch `main`,
složka `/ (root)` → **Save**.
