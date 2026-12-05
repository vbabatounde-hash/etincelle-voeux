/* Générateur de carte en 4 étapes */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const st = { t:'nuit', n:'', m:'', s:'', l:UILANG, f:'serif', fr:'round', a:false, p:null };
  let step = 1, dest = 'amis', tone = 'touchant', link = '', frameReady = false;

  /* ----- Segments génériques ----- */
  function seg(boxId, options, get, set) {
    const box = $(boxId); box.textContent = '';
    options.forEach(([val, label]) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
      b.setAttribute('aria-pressed', get() === val);
      b.onclick = () => { set(val); seg(boxId, options, get, set); sync(); };
      box.appendChild(b);
    });
  }

  /* ----- Étape 1 : thèmes ----- */
  function drawThemes() {
    const box = $('themes'); box.textContent = '';
    Object.keys(THEMES).forEach(k => {
      const th = THEMES[k], b = document.createElement('button');
      b.type = 'button'; b.className = 'th'; b.textContent = th[UILANG];
      b.style.background = `radial-gradient(ellipse at 50% 130%,${th.bg[0]},${th.bg[1]} 55%,${th.bg[2]})`;
      b.setAttribute('aria-pressed', st.t === k);
      b.onclick = () => { st.t = k; drawThemes(); sync(); };
      box.appendChild(b);
    });
  }

  /* ----- Étape 2 : messages ----- */
  function fillSelect(id, keys, prefix, cur) {
    const s = $(id); s.textContent = '';
    keys.forEach(k => { const o = document.createElement('option'); o.value = k; o.textContent = t(prefix + k); o.selected = k === cur; s.appendChild(o); });
  }
  function drawMsgControls() {
    fillSelect('dest', Object.keys(MSG.fr), 'd_', dest);
    fillSelect('tone', Object.keys(MSG.fr.amis), 't_', tone);
    drawChips();
  }
  function drawChips() {
    const box = $('chips'); box.textContent = '';
    MSG[st.l][dest][tone].forEach(txt => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = txt;
      b.onclick = () => { $('msg').value = txt; st.m = txt; $('msgErr').textContent = ''; counter(); sync(); };
      box.appendChild(b);
    });
  }
  $('dest').onchange = e => { dest = e.target.value; drawChips(); };
  $('tone').onchange = e => { tone = e.target.value; drawChips(); };
  $('other').onclick = () => {
    const pool = Object.values(MSG[st.l][dest]).flat().filter(x => x !== st.m);
    const txt = pool[Math.random() * pool.length | 0]; $('msg').value = txt; st.m = txt; $('msgErr').textContent = ''; counter(); sync();
  };
  function counter() { $('count').textContent = $('msg').value.length + '/400'; }
  $('msg').oninput = e => { st.m = e.target.value; $('msgErr').textContent = ''; counter(); sync(); };

  /* ----- Étape 3 : détails ----- */
  $('name').oninput = e => { st.n = e.target.value; sync(); };
  $('sign').oninput = e => { st.s = e.target.value; sync(); };
  $('music').onchange = e => { st.a = e.target.checked; sync(); };

  function drawSegs() {
    seg('segLang', [['fr', 'Français'], ['en', 'English']], () => st.l, v => { st.l = v; drawChips(); });
    seg('segFont', [['serif', t('f_serif')], ['script', t('f_script')], ['sans', t('f_sans')]], () => st.f, v => st.f = v);
    seg('segFrame', [['round', t('fr_round')], ['polaroid', t('fr_polaroid')]], () => st.fr, v => st.fr = v);
  }
  function drawPhoto() {
    const th = $('thumb');
    $('photoBtn').textContent = st.p ? t('photo_change') : t('photo_add');
    $('photoDel').classList.toggle('hidden', !st.p);
    $('frameBox').classList.toggle('hidden', !st.p);
    if (st.p) { th.textContent = ''; th.style.backgroundImage = `url("data:${st.p.m === 'w' ? 'image/webp' : 'image/jpeg'};base64,${st.p.b64}")`; }
    else { th.textContent = '🥂'; th.style.backgroundImage = ''; }
  }
  $('photoBtn').onclick = () => $('photoFile').click();
  $('photoDel').onclick = () => { st.p = null; $('photoFile').value = ''; drawPhoto(); sync(); };
  $('photoFile').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    $('photoErr').textContent = '';
    try { st.p = await processPhoto(f); drawPhoto(); sync(); }
    catch (err) { $('photoErr').textContent = t('photo_err'); }
  };
  /* Recadrage carré au centre, puis compression jusqu'à ~14 Ko : la photo vit dans le lien. */
  async function processPhoto(file) {
    const bmp = await createImageBitmap(file);
    const side = Math.min(bmp.width, bmp.height), sx = (bmp.width - side) / 2, sy = (bmp.height - side) / 2;
    let best = null;
    for (const size of [320, 260, 200]) {
      const c = document.createElement('canvas'); c.width = c.height = size;
      c.getContext('2d').drawImage(bmp, sx, sy, side, side, 0, 0, size, size);
      for (const q of [.7, .55, .4, .3]) {
        let url = c.toDataURL('image/webp', q), m = 'w';
        if (!url.startsWith('data:image/webp')) { url = c.toDataURL('image/jpeg', q); m = 'j'; }
        best = { m, b64: url.split(',')[1] };
        if (best.b64.length <= 19000) return best;
      }
    }
    return best;
  }

  /* ----- Carte -> lien ----- */
  function cardObj() {
    const o = { t: st.t, l: st.l, f: st.f, fr: st.fr };
    if (st.n.trim()) o.n = st.n.trim(); if (st.m.trim()) o.m = st.m; if (st.s.trim()) o.s = st.s.trim();
    if (st.a) o.a = 1; if (st.p) o.p = st.p.m + ':' + st.p.b64;
    return o;
  }
  let timer = null, seq = 0;
  function sync() {
    const o = cardObj();
    if (frameReady) $('frame').contentWindow.postMessage({ type: 'card', card: o }, '*');
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const my = ++seq, code = await encodeCard(o);
      if (my !== seq) return;
      link = new URL('carte.html', location.href).href + '#c=' + code;
      updateShare();
    }, 250);
  }
  $('frame').addEventListener('load', () => {});
  addEventListener('message', e => { if (e.source === $('frame').contentWindow && e.data && e.data.type === 'ready') { frameReady = true; sync(); } });

  function updateShare() {
    $('link').value = link;
    const n = link.length; $('size').textContent = n.toLocaleString(UILANG === 'fr' ? 'fr-FR' : 'en-US');
    const pct = Math.min(100, n / 300), bar = $('gbar');
    bar.style.width = Math.max(4, pct) + '%';
    bar.style.background = n < 2000 ? '#6be3a0' : n < 24000 ? '#ffc857' : '#ff7b7b';
    $('gtxt').textContent = n < 2000 ? t('g_ok') : n < 24000 ? t('g_mid') : t('g_big');
    const text = t('share_text') + ' ' + link;
    $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(text);
    $('smsb').href = 'sms:?&body=' + encodeURIComponent(text);
    $('mail').href = 'mailto:?subject=' + encodeURIComponent(t('mail_subject')) + '&body=' + encodeURIComponent(text);
    $('openCard').href = link;
    $('localNote').classList.toggle('hidden', !/^(file:|http:\/\/(localhost|127\.))/.test(location.href));
  }
  $('copy').onclick = async () => {
    try { await navigator.clipboard.writeText(link); } catch (e) { $('link').select(); document.execCommand('copy'); }
    const b = $('copy'); b.textContent = t('copied'); setTimeout(() => b.textContent = t('copy'), 1800);
  };
  if (navigator.share) { $('native').classList.remove('hidden'); $('native').onclick = () => navigator.share({ title: t('mail_subject'), text: t('share_text'), url: link }).catch(() => {}); }
  $('restart').onclick = () => location.reload();

  /* ----- Navigation entre étapes ----- */
  function go(n) {
    if (n > step && step === 2 && !st.m.trim()) { $('msgErr').textContent = t('msg_err'); $('msg').focus(); return; }
    step = Math.max(1, Math.min(4, n));
    document.querySelectorAll('.step').forEach(s => s.classList.toggle('on', +s.dataset.step === step));
    drawNav(); scrollTo({ top: 0, behavior: 'smooth' });
    if (step === 4) sync();
  }
  document.querySelectorAll('[data-next]').forEach(b => b.onclick = () => go(step + 1));
  document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => go(step - 1));
  function drawNav() {
    const nav = $('stepsNav'); nav.textContent = '';
    ['st1', 'st2', 'st3', 'st4'].forEach((k, i) => {
      const b = document.createElement('button'); b.type = 'button';
      b.className = 'stp' + (i + 1 === step ? ' on' : i + 1 < step ? ' done' : '');
      const num = document.createElement('b'); num.textContent = i + 1; b.append(num, t(k));
      b.onclick = () => go(i + 1); nav.appendChild(b);
    });
  }

  /* ----- Aperçu mobile ----- */
  $('pvOpen').onclick = () => $('pv').classList.add('open');
  $('pvClose').onclick = () => $('pv').classList.remove('open');

  /* ----- Langue de l'interface ----- */
  function refresh() {
    applyI18n(); $('lang').textContent = t('other_lang');
    drawThemes(); drawMsgControls(); drawSegs(); drawPhoto(); drawNav();
    $('other').textContent = t('other_msg'); $('copy').textContent = t('copy');
    $('wa').textContent = t('whatsapp'); $('smsb').textContent = t('sms'); $('mail').textContent = t('email');
    $('native').textContent = t('share'); $('openCard').textContent = t('open_card'); $('restart').textContent = t('restart');
    $('localNote').textContent = t('local_note');
    if (link) updateShare();
  }
  $('lang').onclick = () => { setUILang(UILANG === 'fr' ? 'en' : 'fr'); refresh(); };

  refresh(); counter();
})();
