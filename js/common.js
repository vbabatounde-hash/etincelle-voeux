/* Socle commun : thèmes, traductions, encodage du lien, utilitaires */
'use strict';

const THEMES = {
  nuit:      {fr:'Nuit argentée',      en:'Silver night',      bg:['#1b3f87','#0c2150','#030a1c'], acc:'#cfdcf5', acc2:'#7f9ad0',
              fw:['#cfdcf5','#8cb4ff','#6edcff','#ffffff','#beaaff','#f6d27a'], conf:['#cfdcf5','#8cb4ff','#6edcff','#ffffff','#beaaff','#f6d27a'], fwRate:.09, confRate:.35, snow:false},
  champagne: {fr:'Champagne & or',     en:'Champagne & gold',  bg:['#5a3a12','#2a1a08','#0d0804'], acc:'#f6d27a', acc2:'#e0a93b',
              fw:['#f6d27a','#ffe9a8','#e0a93b','#ffffff','#ffcf70'], conf:['#f6d27a','#ffe9a8','#e0a93b','#ffffff'], fwRate:.08, confRate:.4, snow:false},
  feu:       {fr:"Feux d'artifice",    en:'Fireworks',         bg:['#6a1b9a','#2a0f55','#0a0520'], acc:'#ffc2ec', acc2:'#c56bff',
              fw:['#ff7eb6','#ffd36e','#6edcff','#b6ff9e','#ffffff','#c56bff'], conf:['#ff7eb6','#ffd36e','#6edcff','#c56bff'], fwRate:.16, confRate:.2, snow:false},
  confettis: {fr:'Confettis',          en:'Confetti',          bg:['#273b9a','#1a1f66','#0a0c30'], acc:'#ffffff', acc2:'#ffdb4d',
              fw:['#ff5e7e','#ffd23f','#3ddc97','#4cc9f0','#b388ff'], conf:['#ff5e7e','#ffd23f','#3ddc97','#4cc9f0','#b388ff','#ffffff'], fwRate:.05, confRate:.95, snow:false},
  neige:     {fr:'Neige scintillante', en:'Sparkling snow',    bg:['#2e7da6','#12466b','#06182b'], acc:'#e8f6ff', acc2:'#9fd6f2',
              fw:['#e8f6ff','#9fd6f2','#ffffff','#cfeeff'], conf:['#ffffff','#cfeeff','#9fd6f2'], fwRate:.05, confRate:.1, snow:true},
  minuit:    {fr:'Minuit',             en:'Midnight',          bg:['#16324a','#0a1426','#02030a'], acc:'#b9f5d8', acc2:'#7be0b4',
              fw:['#b9f5d8','#7be0b4','#9ec5ff','#d9b8ff','#ffffff'], conf:['#b9f5d8','#9ec5ff','#d9b8ff','#ffffff'], fwRate:.08, confRate:.15, snow:false}
};
const FONTS = ['serif', 'script', 'sans'];
const FRAMES = ['round', 'polaroid'];

function applyTheme(id) {
  const th = THEMES[id] || THEMES.nuit, r = document.documentElement.style;
  r.setProperty('--bg1', th.bg[0]); r.setProperty('--bg2', th.bg[1]); r.setProperty('--bg3', th.bg[2]);
  r.setProperty('--acc', th.acc);   r.setProperty('--acc2', th.acc2);
}

/* ---------- Traductions de l'interface ---------- */
const I = {
fr: {
  site:'Étincelle', tagline:'Cartes de vœux animées',
  other_lang:'EN', home:'Accueil',
  h_kicker:'Nouvel An', h_title:'Des vœux qui <em>font briller</em> les yeux',
  h_sub:'Créez en 2 minutes une carte animée, avec feux d\'artifice, musique et photo, puis envoyez-la par simple lien. Sans compte, sans pub.',
  h_cta:'Créer ma carte', h_demo:'Voir un exemple',
  s1_t:'1. Choisissez', s1_d:'Un thème festif et un message prêt à l\'emploi, ou écrivez le vôtre.',
  s2_t:'2. Personnalisez', s2_d:'Prénom, signature, photo, police, musique. L\'aperçu se met à jour en direct.',
  s3_t:'3. Envoyez', s3_d:'Un lien unique à partager par WhatsApp, SMS ou e-mail. Il s\'ouvre sur tous les téléphones.',
  h_themes:'Six ambiances au choix',
  h_priv_t:'Vos données restent chez vous',
  h_priv_d:'Aucun compte, aucun serveur, aucun suivi : votre carte est contenue dans le lien lui-même.',
  f_priv:'Confidentialité',
  c_title:'Créer ma carte', st1:'Thème', st2:'Message', st3:'Détails', st4:'Partage',
  next:'Continuer', back:'Retour', preview:'Aperçu', close:'Fermer',
  theme_h:'Choisissez une ambiance',
  msg_h:'Votre message', dest_h:'Pour qui ?', tone_h:'Quel ton ?',
  d_famille:'Famille', d_amis:'Amis', d_collegues:'Collègues', d_couple:'Couple', d_clients:'Clients',
  t_touchant:'Touchant', t_drole:'Drôle', t_formel:'Formel',
  msg_ph:'Écrivez votre message, ou choisissez-en un ci-dessus…', other_msg:'Un autre message', sugg_h:'Suggestions (cliquez pour utiliser)',
  msg_err:'Écrivez ou choisissez un message pour continuer.',
  name_h:'Prénom du destinataire', name_ph:'ex. Aïcha', sign_h:'Votre signature', sign_ph:'ex. Ton ami Paul',
  cl_h:'Langue de la carte', font_h:'Style d\'écriture', f_serif:'Élégante', f_script:'Manuscrite', f_sans:'Moderne',
  photo_h:'Photo (facultative)', photo_add:'Ajouter une photo', photo_change:'Changer', photo_remove:'Retirer',
  photo_hint:'Traitée sur votre appareil, réduite et stockée dans le lien. Aucun envoi sur un serveur.',
  photo_err:'Impossible de lire cette image. Essayez un fichier JPG, PNG ou WebP.',
  frame_h:'Cadre de la photo', fr_round:'Médaillon', fr_polaroid:'Polaroid',
  snd_h:'Ambiance sonore', snd_chk:'Proposer une musique à l\'ouverture (le destinataire peut la couper)',
  share_h:'Votre carte est prête', share_hint:'Copiez le lien ou envoyez-le directement :',
  link_size:'Taille du lien', g_ok:'Court : fonctionne partout.', g_mid:'Long (photo incluse) : idéal pour WhatsApp et e-mail. Certains SMS peuvent le tronquer.',
  g_big:'Très long : préférez WhatsApp ou l\'e-mail, ou retirez la photo.',
  copy:'Copier le lien', copied:'Lien copié !', whatsapp:'WhatsApp', sms:'SMS', email:'E-mail', share:'Partager…', open_card:'Ouvrir la carte',
  share_text:'Une surprise pour toi 🎆', mail_subject:'Une carte de vœux pour toi 🎆',
  local_note:'Ce lien ne fonctionnera pour vos proches qu\'une fois le site mis en ligne.',
  restart:'Créer une autre carte',
  k_kicker:'Une surprise pour toi', k_hello:'Bonjour', k_hello_anon:'Une surprise t\'attend', k_sub:'Quelqu\'un pense à toi en cette fin d\'année.',
  k_open:'Ouvrir ma carte', k_to:n=>`Pour ${n},`, k_count:'Compte à rebours jusqu\'à minuit',
  k_d:'jours', k_h:'heures', k_m:'min', k_s:'sec', k_replay:'Revoir le feu d\'artifice', k_create:'Créer ma propre carte',
  k_done:'Bonne année !', k_sound:'Son', k_bad:'Ce lien de carte semble incomplet ou invalide.',
  k_foot:'Carte créée avec Étincelle',
  p_title:'Confidentialité',
  p_body:['Étincelle ne collecte aucune donnée personnelle. Il n\'y a ni compte, ni cookie de suivi, ni base de données.',
          'Votre carte (message, prénom, signature et photo) est encodée dans la partie du lien située après le symbole #. Cette partie n\'est jamais transmise au serveur du site : elle reste dans votre navigateur et celui de votre destinataire.',
          'Les photos sont réduites directement sur votre appareil. Rien n\'est téléversé.',
          'Attention : toute personne qui possède le lien peut lire la carte. Ne le publiez pas si le contenu est privé.'],
  back_home:'Retour à l\'accueil'
},
en: {
  site:'Étincelle', tagline:'Animated greeting cards',
  other_lang:'FR', home:'Home',
  h_kicker:'New Year', h_title:'Wishes that <em>make eyes sparkle</em>',
  h_sub:'Create an animated card in 2 minutes, with fireworks, music and a photo, then send it as a simple link. No account, no ads.',
  h_cta:'Create my card', h_demo:'See an example',
  s1_t:'1. Choose', s1_d:'A festive theme and a ready-made message, or write your own.',
  s2_t:'2. Personalise', s2_d:'Name, signature, photo, font, music. The preview updates live.',
  s3_t:'3. Send', s3_d:'One unique link to share by WhatsApp, SMS or email. It opens on any phone.',
  h_themes:'Six moods to choose from',
  h_priv_t:'Your data stays with you',
  h_priv_d:'No account, no server, no tracking: your card lives inside the link itself.',
  f_priv:'Privacy',
  c_title:'Create my card', st1:'Theme', st2:'Message', st3:'Details', st4:'Share',
  next:'Continue', back:'Back', preview:'Preview', close:'Close',
  theme_h:'Pick a mood',
  msg_h:'Your message', dest_h:'For whom?', tone_h:'Which tone?',
  d_famille:'Family', d_amis:'Friends', d_collegues:'Colleagues', d_couple:'Partner', d_clients:'Clients',
  t_touchant:'Heartfelt', t_drole:'Funny', t_formel:'Formal',
  msg_ph:'Write your message, or pick one above…', other_msg:'Another message', sugg_h:'Suggestions (click to use)',
  msg_err:'Write or choose a message to continue.',
  name_h:'Recipient\'s first name', name_ph:'e.g. Aïcha', sign_h:'Your signature', sign_ph:'e.g. Your friend Paul',
  cl_h:'Card language', font_h:'Writing style', f_serif:'Elegant', f_script:'Handwritten', f_sans:'Modern',
  photo_h:'Photo (optional)', photo_add:'Add a photo', photo_change:'Change', photo_remove:'Remove',
  photo_hint:'Processed on your device, shrunk and stored in the link. Nothing is uploaded.',
  photo_err:'Could not read this image. Try a JPG, PNG or WebP file.',
  frame_h:'Photo frame', fr_round:'Medallion', fr_polaroid:'Polaroid',
  snd_h:'Sound', snd_chk:'Offer music when the card opens (the recipient can mute it)',
  share_h:'Your card is ready', share_hint:'Copy the link or send it directly:',
  link_size:'Link size', g_ok:'Short: works everywhere.', g_mid:'Long (photo included): great for WhatsApp and email. Some SMS may cut it.',
  g_big:'Very long: prefer WhatsApp or email, or remove the photo.',
  copy:'Copy link', copied:'Link copied!', whatsapp:'WhatsApp', sms:'SMS', email:'Email', share:'Share…', open_card:'Open the card',
  share_text:'A surprise for you 🎆', mail_subject:'A greeting card for you 🎆',
  local_note:'This link will only work for your loved ones once the site is online.',
  restart:'Create another card',
  k_kicker:'A surprise for you', k_hello:'Hello', k_hello_anon:'A surprise is waiting', k_sub:'Someone is thinking of you at the end of the year.',
  k_open:'Open my card', k_to:n=>`For ${n},`, k_count:'Countdown to midnight',
  k_d:'days', k_h:'hours', k_m:'min', k_s:'sec', k_replay:'Replay the fireworks', k_create:'Create my own card',
  k_done:'Happy New Year!', k_sound:'Sound', k_bad:'This card link looks incomplete or invalid.',
  k_foot:'Card made with Étincelle',
  p_title:'Privacy',
  p_body:['Étincelle collects no personal data. There is no account, no tracking cookie and no database.',
          'Your card (message, name, signature and photo) is encoded in the part of the link after the # symbol. That part is never sent to the site\'s server: it stays in your browser and your recipient\'s.',
          'Photos are shrunk right on your device. Nothing is uploaded.',
          'Note: anyone who has the link can read the card. Do not post it publicly if the content is private.'],
  back_home:'Back to home'
}};

let UILANG = 'fr';
try { UILANG = localStorage.getItem('lang') || (navigator.language || 'fr').slice(0,2); } catch (e) {}
if (!I[UILANG]) UILANG = 'fr';
const t = k => I[UILANG][k];

function applyI18n(root) {
  root = root || document;
  const S = I[UILANG];
  document.documentElement.lang = UILANG;
  root.querySelectorAll('[data-i18n]').forEach(e => { const v = S[e.dataset.i18n]; if (typeof v === 'string') e.textContent = v; });
  root.querySelectorAll('[data-i18n-html]').forEach(e => { e.innerHTML = S[e.dataset.i18nHtml]; }); // textes statiques internes uniquement
  root.querySelectorAll('[data-i18n-ph]').forEach(e => { e.placeholder = S[e.dataset.i18nPh]; });
  root.querySelectorAll('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', S[e.dataset.i18nAria]); });
  if (document.body.dataset.title) document.title = S.site + ' — ' + S[document.body.dataset.title];
}
function setUILang(l) { UILANG = l; try { localStorage.setItem('lang', l); } catch (e) {} applyI18n(); }

/* ---------- Année et date cible ---------- */
function targetYear() { const n = new Date(); return (n.getMonth() === 0 && n.getDate() <= 10) ? n.getFullYear() : n.getFullYear() + 1; }

/* ---------- Encodage du lien (sans serveur) ---------- */
const b64u = {
  enc(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
            return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  dec(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
           const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
};
async function pipeBytes(u8, stream) { return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(stream)).arrayBuffer()); }

async function encodeCard(o) {
  const u8 = new TextEncoder().encode(JSON.stringify(o));
  if (typeof CompressionStream !== 'undefined') {
    try { return 'z' + b64u.enc(await pipeBytes(u8, new CompressionStream('deflate-raw'))); } catch (e) {}
  }
  return 'u' + b64u.enc(u8);
}
async function decodeCard(code) {
  if (!code || code.length > 120000) throw new Error('size');
  const kind = code[0], raw = b64u.dec(code.slice(1));
  const u8 = kind === 'z' ? await pipeBytes(raw, new DecompressionStream('deflate-raw')) : raw;
  return JSON.parse(new TextDecoder().decode(u8));
}

/* Nettoie toute carte venant d'un lien : on ne fait jamais confiance au contenu. */
function sanitizeCard(o) {
  o = (o && typeof o === 'object') ? o : {};
  const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
  const c = {
    t: THEMES[o.t] ? o.t : 'nuit',
    n: str(o.n, 40).trim(), m: str(o.m, 600), s: str(o.s, 60).trim(),
    l: I[o.l] ? o.l : 'fr',
    f: FONTS.includes(o.f) ? o.f : 'serif',
    fr: FRAMES.includes(o.fr) ? o.fr : 'round',
    a: o.a === 1 || o.a === true,
    p: null
  };
  if (typeof o.p === 'string' && /^[wjp]:[A-Za-z0-9+/=]{20,80000}$/.test(o.p)) {
    const mime = { w:'image/webp', j:'image/jpeg', p:'image/png' }[o.p[0]];
    c.p = `data:${mime};base64,${o.p.slice(2)}`;
  }
  return c;
}
