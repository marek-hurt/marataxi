# Nasazení Mára Taxi na server

Návod pro správce serveru. Nahrazuje WordPress běžící na **marataxi.cz**
statickým webem.

Zdroj: **https://github.com/marek-hurt/marataxi** (tlačítko *Code → Download ZIP*,
nebo `git clone`).

## Co se nasazuje

Šest statických souborů. **Žádné PHP, žádná databáze, žádné závislosti.**

```
index.html        celá stránka (obsah, CSS i strukturovaná data v jednom)
robots.txt
sitemap.xml
llms.txt
llms-full.txt
README.md         dokumentace, na web se nahrávat nemusí
```

Poběží na čemkoliv, co umí servírovat soubory. Apache, nginx, cokoliv.

---

## ⚠️ Nejdřív záloha

WordPress se má smazat úplně, takže **bez zálohy ani krok**. Smazané se nevrátí.

```bash
# soubory
tar -czf ~/wp-zaloha-$(date +%F).tar.gz /cesta/k/webrootu

# databáze (údaje jsou ve wp-config.php)
mysqldump -u UZIVATEL -p NAZEV_DB > ~/wp-db-$(date +%F).sql
```

Stáhnout obě zálohy k sobě, ne je nechat na serveru.

### Než se maže, prosím ověřit

- **Neběží na té databázi ještě něco jiného?** Sdílené hostingy mívají víc webů
  v jedné DB.
- **Nevisí na doméně e-maily?** Smazání webu by jim nemělo vadit, ale ať je to
  vědomé rozhodnutí.
- **Není v `wp-content/uploads/` něco, co se bude hodit?** Fotky aut by se nám
  šikly, zatím na stránce žádné nejsou.

---

## Postup

### 1. Smazat WordPress

Celý obsah web rootu včetně `wp-admin/`, `wp-includes/`, `wp-content/`,
`wp-config.php`, `index.php` **a hlavně `.htaccess`**.

Ten `.htaccess` je důležitý: WordPress v něm má přepisovací pravidla, která
posílají všechny požadavky na `index.php`. Kdyby tam zůstal, statický web
se bude chovat podivně.

Databázi a jejího uživatele je pak taky možné zrušit, pokud na nich opravdu
nic jiného neběží.

### 2. Nahrát nové soubory

Do kořene webu, bez podsložky:

```
/index.html
/robots.txt
/sitemap.xml
/llms.txt
/llms-full.txt
```

### 3. Zkontrolovat

| Co otevřít | Co se má stát |
| --- | --- |
| `/` | Načte se stránka, nahoře žlutá telefonní čísla |
| `/robots.txt` | Vypíše se text, ne chybová stránka |
| `/llms.txt` | Totéž |
| `/sitemap.xml` | Zobrazí se XML |

Na mobilu klepnout na číslo - má naskočit volání.

Pokud `/` hlásí 403 nebo vypíše seznam souborů, chybí `index.html`
v `DirectoryIndex`. Řeší to jeden řádek v konfiguraci:

```apache
DirectoryIndex index.html
```

### 4. HTTPS

Mělo by jet na `https://`. Když certifikát chybí, Let's Encrypt přes certbot.

---

## Doména: www i bez www

Soubory odkazují na **`https://www.marataxi.cz`**, protože server už dnes
přesměrovává apex na www. Tohle nastavení prosím zachovat:

- `marataxi.cz` → **301** → `www.marataxi.cz`
- obě varianty musí odpovídat, ať návštěvník napíše cokoliv
- certifikát musí pokrývat obě

Kdyby se mělo přesměrování někdy otočit na verzi bez www, je potřeba
zároveň přepsat adresy v souborech - jinak si Google bude myslet, že jde
o dva weby se stejným obsahem, a rozdělí mezi ně hodnocení. Stačí dát vědět.

## ⚠️ Číslo 797 351 507 na web nepatří

Na stávajícím WordPressu je uvedené telefonní číslo **797 351 507**, které
už neexistuje. Při nasazení se nesmí nikam přenést.

Platná čísla jsou pouze **737 526 664** a **776 295 860**.

---

## Aktualizace později

Změny chodí do repozitáře na GitHubu. Nová verze se nasazuje přepsáním
`index.html`, nic jiného. Žádný build, žádné `npm install`.

Pokud je na serveru git, nejjednodušší je:

```bash
cd /cesta/k/webrootu
git pull
```
