/* Page destinataire : lit la carte dans le lien (#c=...) et la joue */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const preview = new URLSearchParams(location.search).has('preview');
  if (preview) document.body.classList.add('preview');

  const DEMO = { t:'nuit', n:'Aïcha', m:"Que cette nouvelle année t'apporte la santé, la joie et tout ce que ton cœur désire.\nMerci d'être là, simplement.", s:'Ton ami Paul', l:'fr', f:'serif', fr:'round', a:false };
  let card = sanitizeCard(DEMO), cl = UILANG, opened = false, bad = false;
  const fx = createFX($('fx'));
  fx.onBurst(() => Sound.pop());

  /* ----- Affichage ----- */
  function render() {
    const S = I[cl];
    document.documentElement.lang = cl;
    applyTheme(card.t); fx.setCfg(THEMES[card.t]);
    document.body.classList.remove('f-serif', 'f-script', 'f-sans'); document.body.classList.add('f-' + card.f);

    $('k_kicker').textContent = S.k_kicker;
    $('k_h1').textContent = '';
    if (card.n) { $('k_h1').append(S.k_hello + ' '); const em = document.createElement('em'); em.textContent = card.n; $('k_h1').appendChild(em); }
    else $('k_h1').textContent = S.k_hello_anon;
    $('k_sub').textContent = S.k_sub; $('k_open').textContent = S.k_open;
    $('year').textContent = targetYear();
    $('to').textContent = card.n ? S.k_to(card.n) : ''; $('to').classList.toggle('hidden', !card.n);
    $('msg').textContent = card.m; $('sign').textContent = card.s; $('sign').classList.toggle('hidden', !card.s);
    $('k_count').textContent = S.k_count; $('k_d').textContent = S.k_d; $('k_h').textContent = S.k_h; $('k_m').textContent = S.k_m; $('k_s').textContent = S.k_s;
    $('k_replay').textContent = S.k_replay; $('k_create').textContent = S.k_create; $('k_foot').textContent = S.k_foot;
    $('done').textContent = S.k_done; $('soundTxt').textContent = S.k_sound; $('lang').textContent = S.other_lang;
    $('k_bad').textContent = S.k_bad; $('k_create2').textContent = S.k_create;

    const f = $('frame'), p = $('photo');
    f.className = card.fr === 'polaroid' ? 'polaroid' : 'medal';
    if (card.p) { p.textContent = ''; p.style.backgroundImage = `url("${card.p}")`; }
    else { p.textContent = '🥂'; p.style.backgroundImage = ''; }
    document.title = S.k_kicker + ' 🎆';
    tick();
  }

  /* ----- Compte à rebours ----- */
  const pad = n => String(n).padStart(2, '0');
  function tick() {
    const diff = new Date(targetYear(), 0, 1) - new Date();
    if (diff <= 0) { $('count').classList.add('hidden'); $('done').classList.remove('hidden'); return; }
    $('count').classList.remove('hidden'); $('done').classList.add('hidden');
    const s = Math.floor(diff / 1000);
    $('cd').textContent = pad(Math.floor(s / 86400)); $('ch').textContent = pad(Math.floor(s % 86400 / 3600));
    $('cm').textContent = pad(Math.floor(s % 3600 / 60)); $('cs').textContent = pad(s % 60);
  }
  setInterval(tick, 1000);

  /* ----- Navigation ----- */
  function openCard() {
    opened = true;
    $('s1').classList.add('hidden'); $('s2').classList.remove('hidden'); scrollTo(0, 0);
    fx.show(14000);
    if (!preview) {
      $('sound').classList.remove('hidden');
      if (card.a && Sound.start()) setSoundUI(true);
    }
  }
  function setSoundUI(on) {
    $('sound').setAttribute('aria-pressed', on); $('soundIcon').textContent = on ? '🔊' : '🔇';
  }
  $('open').onclick = openCard;
  $('replay').onclick = () => fx.show(9000);
  $('sound').onclick = () => { if (Sound.on) { Sound.stop(); setSoundUI(false); } else setSoundUI(Sound.start()); };
  $('lang').onclick = () => { cl = cl === 'fr' ? 'en' : 'fr'; render(); };

  /* ----- Chargement de la carte ----- */
  function showBad() { bad = true; $('s1').classList.add('hidden'); $('s2').classList.add('hidden'); $('bad').classList.remove('hidden'); }

  async function load() {
    const m = location.hash.match(/^#c=(.+)$/);
    if (m) {
      try { card = sanitizeCard(await decodeCard(m[1])); cl = card.l; }
      catch (e) { render(); showBad(); return; }
    }
    render();
  }

  if (preview) {
    /* Aperçu dans le générateur : la carte arrive par postMessage */
    $('s1').classList.add('hidden'); $('s2').classList.remove('hidden');
    let first = true;
    addEventListener('message', e => {
      if (e.source !== parent || !e.data || e.data.type !== 'card') return;
      card = sanitizeCard(e.data.card); cl = card.l; render();
      if (first) { first = false; fx.show(7000); }
    });
    render();
    parent.postMessage({ type: 'ready' }, '*');
  } else {
    addEventListener('hashchange', () => { opened = false; $('s2').classList.add('hidden'); $('bad').classList.add('hidden'); $('s1').classList.remove('hidden'); load(); });
    load();
  }
})();
