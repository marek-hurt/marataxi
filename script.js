// Rok v patičce
document.getElementById('rok').textContent = new Date().getFullYear();

// Poptávkový formulář -> otevře e-mailového klienta s předvyplněnou zprávou.
// Až budeme mít doménu, nahradíme to serverovým odesíláním (Formspree / vlastní API).
const EMAIL = 'info@marataxi.cz';

document.getElementById('poptavka').addEventListener('submit', (e) => {
  e.preventDefault();

  const f = e.target;
  const val = (name) => f.elements[name].value.trim();

  const kdy = val('kdy')
    ? new Date(val('kdy')).toLocaleString('cs-CZ', {
        dateStyle: 'long',
        timeStyle: 'short',
      })
    : 'co nejdříve';

  const radky = [
    `Jméno: ${val('jmeno')}`,
    `Telefon: ${val('telefon')}`,
    `Odkud: ${val('odkud')}`,
    `Kam: ${val('kam')}`,
    `Kdy: ${kdy}`,
  ];

  if (val('poznamka')) {
    radky.push('', `Poznámka: ${val('poznamka')}`);
  }

  const subject = encodeURIComponent(`Poptávka jízdy — ${val('jmeno')}`);
  const body = encodeURIComponent(radky.join('\n'));

  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
});
