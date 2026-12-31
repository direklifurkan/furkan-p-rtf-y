// Üst çubuk: kaydırınca çizgi ve gölge
const topbar = document.getElementById('topbar');
function ustCubuk() {
  topbar.classList.toggle('scrolled', window.scrollY > 8);
}
ustCubuk();
window.addEventListener('scroll', ustCubuk, { passive: true });

// Mobil menü
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  const acik = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', acik);
  menuBtn.setAttribute('aria-label', acik ? 'Menüyü kapat' : 'Menüyü aç');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Menüyü aç');
  });
});

// Hero kod kartı: dosya sekmeleri
const dosyalar = {
  html:
`<span class="c">&lt;!-- Her iş için ayrı hazırlanır --&gt;</span>
<span class="t">&lt;section</span> <span class="a">class</span>=<span class="s">"hero"</span><span class="t">&gt;</span>
  <span class="t">&lt;h1&gt;</span>Hoş geldiniz<span class="t">&lt;/h1&gt;</span>
  <span class="t">&lt;p&gt;</span>İşletmenizi kısaca anlatın.<span class="t">&lt;/p&gt;</span>
  <span class="t">&lt;a</span> <span class="a">href</span>=<span class="s">"tel:+90..."</span><span class="t">&gt;</span>Hemen Ara<span class="t">&lt;/a&gt;</span>
<span class="t">&lt;/section&gt;</span>

<span class="t">&lt;link</span> <span class="a">rel</span>=<span class="s">"stylesheet"</span> <span class="a">href</span>=<span class="s">"style.css"</span><span class="t">&gt;</span>
<span class="t">&lt;script</span> <span class="a">src</span>=<span class="s">"script.js"</span><span class="t">&gt;&lt;/script&gt;</span>`,
  css:
`<span class="c">/* Renkler tek yerden yönetilir */</span>
<span class="k">:root</span> {
  <span class="a">--ana-renk</span>: <span class="s">#1747D6</span>;
  <span class="a">--yazi</span>: <span class="s">#0E1B33</span>;
}

<span class="k">.hero</span> {
  <span class="a">padding</span>: <span class="s">80px 24px</span>;
  <span class="a">color</span>: <span class="s">var(--yazi)</span>;
}

<span class="c">/* Telefon için düzen */</span>
<span class="k">@media</span> (max-width: 600px) {
  <span class="k">.hero</span> { <span class="a">padding</span>: <span class="s">40px 16px</span>; }
}`,
  js:
`<span class="c">// Telefondaki menüyü açıp kapatır</span>
<span class="k">const</span> menu = document.<span class="t">getElementById</span>(<span class="s">'nav'</span>);
<span class="k">const</span> dugme = document.<span class="t">getElementById</span>(<span class="s">'menuBtn'</span>);

dugme.<span class="t">addEventListener</span>(<span class="s">'click'</span>, () =&gt; {
  menu.classList.<span class="t">toggle</span>(<span class="s">'open'</span>);
});`
};

const codeView = document.getElementById('codeView');
const tabs = document.querySelectorAll('.tab');

function dosyaGoster(ad) {
  codeView.innerHTML = dosyalar[ad];
  tabs.forEach(t => {
    const secili = t.dataset.file === ad;
    t.classList.toggle('is-on', secili);
    t.setAttribute('aria-selected', secili);
  });
}
tabs.forEach(t => t.addEventListener('click', () => dosyaGoster(t.dataset.file)));
dosyaGoster('html');

// Teklif formu -> WhatsApp
const form = document.getElementById('teklifForm');
const formErr = document.getElementById('formErr');

form.addEventListener('submit', e => {
  e.preventDefault();
  const ad = document.getElementById('ad').value.trim();
  const tur = document.getElementById('tur').value;
  const mesaj = document.getElementById('mesaj').value.trim();

  if (!ad) {
    formErr.textContent = 'Lütfen adınızı yazın.';
    document.getElementById('ad').focus();
    return;
  }
  formErr.textContent = '';

  let metin = `Merhaba Furkan, ben ${ad}. İhtiyacım: ${tur}.`;
  if (mesaj) metin += `\n${mesaj}`;

  const url = 'https://wa.me/905384355474?text=' + encodeURIComponent(metin);
  window.open(url, '_blank', 'noopener');
});

// Alt bilgi yılı
document.getElementById('yil').textContent = new Date().getFullYear();
