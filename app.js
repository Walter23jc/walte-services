// Navigation, démos, ticket de projet et envoi des demandes.
{
  const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const C = window.CONFIG, offert = C.placesRestantes > 0;
  const net = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Les prix de départ, en euros. Pour changer un prix, modifie seulement le nombre.
  const SERVICES = [
    { id: 'sites', nom: 'Sites et applis', court: 'Sites, applis, automatisation', phrase: 'Un site clair, rapide et beau sur téléphone, que tes clients comprennent tout de suite.', types: [['Site d’une page', 'Ton activité, tes infos, ton contact', 80], ['Site de plusieurs pages', 'Une page par service, plus de contenu', 150], ['Boutique en ligne', 'Tes produits, le panier, le paiement', 250], ['Application', 'App web ou mobile sur mesure', 200], ['Automatisation', 'Scripts, workflows, Excel', 40], ['Mise en ligne', 'Ton site existe déjà, je le publie', 25]] },
    { id: 'creation', nom: 'Vidéo et création', court: 'Montage, logo, affiche, photo', phrase: 'Du montage à l’affiche, je donne à tes images le rythme et le style qu’il leur faut.', types: [['Vidéo courte', 'TikTok, Reels, Shorts', 15], ['Clip ou interview', 'Clip de rap, interview, vidéo longue', 40], ['Logo', 'Créé pour toi, prêt à utiliser partout', 35], ['Affiche ou miniature', 'Affiche, bannière, miniature de vidéo', 20], ['Photo et retouche', 'Couleurs, nettoyage, détourage', 10], ['Audio et podcast', 'Montage et nettoyage du son', 20], ['Sous-titres et traduction', 'Transcription, traduction', 15]] },
    { id: 'reparation', nom: 'Réparation', court: 'Téléphone, PC, console', phrase: 'Tu déposes ton appareil sur rendez-vous. Je regarde, je t’explique et je te donne le prix des pièces avant de réparer.', types: [['Téléphone', 'Écran, batterie, diagnostic. Pièce en plus', 25], ['Ordinateur', 'Dépannage, installation. Pièce en plus', 35], ['Console', 'Consoles et petit matériel. Pièce en plus', 30], ['Aide à distance', 'Je t’aide sans que tu te déplaces', 15]] },
    { id: 'documents', nom: 'Documents', court: 'CV, textes, mise en page', phrase: 'Un CV, un texte ou un dossier propre, prêt à envoyer.', types: [['CV', 'Moderne et facile à lire', 15], ['Rédaction', 'Articles, fiches produit', 15], ['Mise en page', 'Documents, transcription', 20]] },
    { id: 'formation', nom: 'Formation', court: 'Sites web, n8n, IA', phrase: 'Tu apprends en faisant, sur ton propre projet, jusqu’à te débrouiller seul.', types: [['Créer un site web', 'De débutant à autonome. Prix par séance', 25], ['Automatiser avec n8n', 'Construire tes propres workflows. Prix par séance', 25], ['Utiliser l’IA', 'La comprendre et s’en servir. Prix par séance', 25]] },
  ];
  const SITES = ['Site d’une page', 'Site de plusieurs pages', 'Boutique en ligne', 'Application'];
  const DEMOS = [
    ['sites', 'Nori', 'Restaurant de ramen', 'demo-nori', SITES[1]], ['sites', 'Maison Lenoir', 'Barbier', 'demo-lenoir', SITES[0]], ['sites', 'Grès', 'Boutique de céramique', 'demo-gres', SITES[2]],
    ['sites', 'Atelier Copeau', 'Menuisier', 'demo-copeau', SITES[0]], ['sites', 'Fonte', 'Coach sportif', 'demo-fonte', SITES[0]], ['sites', 'Sillon', 'Artiste et producteur', 'demo-sillon', SITES[1]],
    ['creation', 'Nuit Violette', 'Affiche de concert', 'demo-affiche', 'Affiche ou miniature', 1], ['creation', 'Fonte', 'Miniature de vidéo', 'demo-miniature', 'Affiche ou miniature'], ['creation', 'Avant et après', 'Retouche des couleurs', 'demo-retouche', 'Photo et retouche'],
    ['documents', 'CV moderne', 'Une page, lisible en dix secondes', 'demo-cv', 'CV', 1], ['documents', 'Carte de restaurant', 'Mise en page', 'demo-carte', 'Mise en page', 1],
    ['formation', 'Un workflow n8n', 'Ce que tu sauras construire', 'demo-n8n', 'Automatiser avec n8n'],
  ].map(d => ({ s: d[0], nom: d[1], quoi: d[2], img: d[3], type: d[4], haute: !!d[5] }));
  const mini = s => Math.min(...s.types.map(t => t[2])), MIN = Math.min(...SERVICES.map(mini));
  const tarif = n => offert ? `<span class="prix"><s>Dès ${n} €</s> <b>Offert</b></span>` : `<span class="prix"><b>Dès ${n} €</b></span>`;
  const serv = id => SERVICES.find(s => s.id === id);

  // --- Contenu commun
  document.body.classList.toggle('complet', !offert);
  const FORMES = ['128,250 226,250 322,462 281,566', '287,570 415,262 415,402 342,570', '421,262 512,474 506,634 421,402', '518,474 622,240 744,232 570,556 512,634'];
  const boites = ['110 230 230 350', '270 245 160 340', '405 245 125 405', '495 215 265 435'];
  const dessin = i => i < 4 ? `<svg viewBox="${boites[i]}"><polygon points="${FORMES[i]}" fill="#dfe7f6"/></svg>` : '<svg viewBox="0 0 200 110"><ellipse cx="100" cy="55" rx="90" ry="28" transform="rotate(-14 100 55)" fill="none" stroke="#1e6bff" stroke-width="9"/></svg>';
  $('#choix').innerHTML = SERVICES.map((s, i) => `<a href="#${s.id}" data-i="${i}"><span class="slot">${dessin(i)}</span><span><b>${s.nom}</b><small>${s.court}</small>${tarif(mini(s))}</span></a>`).join('');
  $('#volets').innerHTML = SERVICES.map((s, i) => `<section class="volet service" id="${s.id}" hidden aria-labelledby="t-${s.id}"><div class="haut"><a class="retour" href="#accueil">Retour</a></div>
    <div class="corps"><div class="foyer"></div><div><h2 id="t-${s.id}">${s.nom}</h2><p>${s.phrase}</p>
    <ul class="liste">${s.types.map(t => `<li><button type="button" data-s="${s.id}" data-t="${net(t[0])}"><b>${t[0]}</b><span>${t[1]}</span>${tarif(t[2])}</button></li>`).join('')}</ul>
    <div class="actions">${DEMOS.some(d => d.s === s.id) ? `<a class="bouton second" href="#demos-${s.id}">Voir les démos</a>` : ''}<button class="bouton" type="button" data-s="${s.id}">${offert ? 'Lancer mon projet' : 'Demander un devis'}</button></div></div></div></section>`).join('');
  const ICONES = { TikTok: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z', Instagram: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077' };
  $$('.reseaux').forEach(r => r.innerHTML = [['TikTok', C.tiktok], ['Instagram', C.instagram]].map(([n, u]) => {
    const v = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONES[n]}"/></svg>`;
    return /^https:\/\//.test(u) ? `<a href="${net(u)}" target="_blank" rel="noopener">${v}<span>${n}</span></a>` : `<span class="tot">${v}<span>${n}, bientôt</span></span>`;
  }).join(''));
  const places = Array.from({ length: C.placesTotal }, (_, i) => `<i${i < C.placesRestantes ? '' : ' class="pris"'}></i>`).join('');
  $('.sieges').innerHTML = places;
  $('.offre s').textContent = `Dès ${MIN} €`;
  $('.tarifs').innerHTML = SERVICES.map(s => `<section><h3>${s.nom}</h3><ul>${s.types.map(t => `<li><button type="button" data-s="${s.id}" data-t="${net(t[0])}"><b>${t[0]}</b>${tarif(t[2])}</button></li>`).join('')}</ul></section>`).join('');
  $('.reste').textContent = C.placesRestantes === 1 ? 'Il reste 1 place' : `Il reste ${C.placesRestantes} places sur ${C.placesTotal}`;

  $('.plein').textContent = `Dès ${MIN} € selon le projet. Voir tous les prix`;

  // --- Une seule case pour te joindre, avec un menu pour choisir le moyen
  const MOYENS = {
    Mail: ['email', 'email', 'nom@mail.fr'], Téléphone: ['tel', 'tel', '06 12 34 56 78'], WhatsApp: ['tel', 'tel', '06 12 34 56 78'],
    Instagram: ['text', 'text', '@ton.compte'], TikTok: ['text', 'text', '@ton.compte'], Snapchat: ['text', 'text', 'ton pseudo'], Facebook: ['text', 'text', 'ton nom ou ton lien'],
  };
  const joindre = (id, moyen = 'Mail', val = '', nom = '') => { const m = MOYENS[moyen] || MOYENS.Mail; return `<label for="${id}-nom">Ton prénom <small>(facultatif)</small><input id="${id}-nom" autocomplete="given-name" maxlength="60" value="${net(nom)}"></label>
    <div class="champ"><label for="${id}-joindre">Ton contact</label><div class="duo"><select id="${id}-moyen" aria-label="Moyen de te joindre">${Object.keys(MOYENS).map(k => `<option${k === moyen ? ' selected' : ''}>${k}</option>`).join('')}</select><input id="${id}-joindre" type="${m[0]}" inputmode="${m[1]}" placeholder="${m[2]}" autocomplete="${m[0] === 'text' ? 'off' : m[0]}" autocapitalize="none" maxlength="120" value="${net(val)}"></div></div>`; };
  $$('.joindre').forEach(d => d.innerHTML = joindre(d.dataset.id));
  const adapter = e => { const c = $('#' + e.id.replace('moyen', 'joindre')), m = MOYENS[e.value]; c.type = m[0]; c.inputMode = m[1]; c.placeholder = m[2]; c.autocomplete = m[0] === 'text' ? 'off' : m[0]; faute(c, ''); return c; };
  document.addEventListener('change', e => { if (!/-moyen$/.test(e.target.id)) return; if (e.target.id === 'p-moyen') P.moyen = e.target.value; adapter(e.target).focus(); });

  // --- Navigation : chaque écran a son adresse, le bouton retour du téléphone marche
  let scene = null, courant = null, dernier = null;
  const PAGES = ['offre', 'projet', 'contact', ...SERVICES.map(s => s.id)];
  function aller() {
    let h = location.hash.slice(1), page = null, filtre = null;
    if (/^demos(-|$)/.test(h)) { page = 'demos'; filtre = h.slice(6) || 'sites'; } else if (PAGES.includes(h)) page = h;
    if (page && !courant) dernier = document.activeElement;
    $$('.volet').forEach(v => v.hidden = v.id !== page);
    const i = SERVICES.findIndex(s => s.id === page), v = page && $('#' + page);
    document.body.classList.toggle('ouvert', !!page);
    $('main').inert = !!page; $('header').inert = !!page || !/logo|menu/.test(document.body.className);
    if (page === 'demos') montrer(filtre);
    if (page) finMerci();
    if (page !== 'projet') $('#projet').classList.remove('parti');
    if (page === 'projet') etape();
    if (scene) { scene.poser(i >= 0 ? v : document.body); scene.ouvrir(i); scene.marche(!page || i >= 0); if (page) scene.fini(); }
    if (v && page !== courant) { v.scrollTop = 0; const f = $('h2', v); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); } }
    if (!page && courant && dernier && dernier.isConnected) dernier.focus({ preventScroll: true });
    courant = page; if (!page && attente) merci(); reprise();
  }
  addEventListener('hashchange', aller);
  addEventListener('keydown', e => { if (e.key === 'Escape' && courant) location.hash = 'accueil'; });

  // --- Démos
  const NOMS = { sites: 'Sites', creation: 'Création', documents: 'Documents', formation: 'Formation' };
  function montrer(f) {
    if (!NOMS[f]) f = 'sites';
    $('.onglets').innerHTML = Object.entries(NOMS).map(([k, n]) => `<button type="button" data-f="${k}" aria-pressed="${k === f}">${n}</button>`).join('');
    $('.rail').innerHTML = DEMOS.map((d, i) => d.s === f ? `<figure class="${d.haute ? 'haute' : ''}"><img src="${d.img}.jpg" width="${d.haute ? 960 : 1600}" height="${d.haute ? 1200 : 1000}" alt="Démo : ${net(d.nom)}, ${net(d.quoi.toLowerCase())}" loading="lazy"><figcaption><span><b>${d.nom}</b><span>${d.quoi}, démo</span></span><button class="bouton" type="button" data-d="${i}">Je veux ce style</button></figcaption></figure>` : '').join('');
    $('.rail').scrollLeft = 0;
    $('#demos .retour').href = courant && serv(courant) ? '#' + courant : $('#demos .retour').getAttribute('href');
  }
  const glisse = s => { const r = $('.rail'), f = $$('figure', r); if (!f.length) return; const c = r.scrollLeft + r.clientWidth / 2; let k = 0, m = 1e9; f.forEach((x, i) => { const e = Math.abs(x.offsetLeft - r.offsetLeft + x.offsetWidth / 2 - c); if (e < m) { m = e; k = i; } }); const x = f[Math.max(0, Math.min(f.length - 1, k + s))]; r.scrollTo({ left: x.offsetLeft - r.offsetLeft - (r.clientWidth - x.offsetWidth) / 2, behavior: 'smooth' }); };
  $('.fleches').addEventListener('click', e => { const b = e.target.closest('button'); b && glisse(+b.dataset.f); });
  $('.rail').addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); glisse(e.key === 'ArrowRight' ? 1 : -1); } });

  // --- Ticket de projet
  const FLOU = 'Je ne sais pas encore';
  const vide = () => ({ s: null, t: null, style: null, styleTxt: '', f: null, q: null, date: '', mode: null, txt: '', nom: '', moyen: 'Mail', joindre: '', n: 0 });
  let P = vide(), ouvertA = Date.now(), neuf = null, attente = null;
  const garde = () => { try { sessionStorage.setItem('projet', JSON.stringify({ ...P, joindre: '', nom: '' })); } catch { } };
  try { const j = JSON.parse(sessionStorage.getItem('projet')); if (j && (!j.s || serv(j.s)) && (!j.t || j.t === FLOU || serv(j.s).types.some(t => t[0] === j.t))) P = { ...vide(), ...j }; } catch { }
  const A_STYLE = [...SITES, 'Vidéo courte', 'Clip ou interview', 'Logo', 'Affiche ou miniature', 'Photo et retouche', 'CV', 'Mise en page'];
  const styles = () => DEMOS.filter(d => d.s === P.s && (d.type === P.t || SITES.includes(P.t) && SITES.includes(d.type)));
  const suite = () => ['s', 't', ...(offert ? ['f'] : []), ...(A_STYLE.includes(P.t) ? ['style'] : []), 'q', 'txt', 'fin'];
  const base = () => { const t = P.s && serv(P.s).types.find(t => t[0] === P.t); return t ? t[2] : P.s ? mini(serv(P.s)) : MIN; };
  const gratuit = () => offert && P.f !== 'devis';
  const jour = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  const QUESTIONS = { s: 'De quoi <span class="nb">as-tu</span> besoin ?', t: 'Quel type de projet ?', f: 'Offert ou devis normal ?', style: 'Quel style aimes-tu ?', q: 'C’est pour quand ?', txt: 'Parle-moi de ton projet', fin: 'Où je te réponds ?' };
  const bouton = (k, v, b, sous, img, prix) => `<button type="button" data-k="${k}" data-v="${net(v)}" aria-pressed="${P[k] === v}">${img ? `<img src="${img}.jpg" width="1600" height="1000" alt="" loading="lazy">` : ''}<b>${b}</b>${sous ? `<span>${sous}</span>` : ''}${prix || ''}</button>`;
  function etape() {
    const L = suite(); P.n = Math.max(0, Math.min(P.n, L.length - 1)); const k = L[P.n], z = $('.etape');
    $('.avance').textContent = `Étape ${P.n + 1} sur ${L.length}`; $('.jauge i').style.width = (P.n + 1) / L.length * 100 + '%';
    let h = `<h2 id="t-projet" tabindex="-1">${QUESTIONS[k]}</h2>`;
    if (k === 's') h += `<div class="reponses">${SERVICES.map(s => bouton('s', s.id, s.nom, s.court)).join('')}</div>`;
    if (k === 't') h += `<div class="reponses">${serv(P.s).types.map(t => bouton('t', t[0], t[0], t[1], '', tarif(t[2]))).join('')}${bouton('t', FLOU, FLOU, 'On en parle ensemble')}</div>`;
    if (k === 'f') h += `<div class="reponses">${bouton('f', 'offert', 'Projet offert', `${C.placesRestantes > 1 ? `Il reste ${C.placesRestantes} places` : 'Il reste 1 place'}. ${P.s === 'reparation' ? 'La main-d’œuvre est offerte, la pièce reste à ta charge. ' : ''}En échange, je montre le résultat dans mon portfolio.`, '', tarif(base()))}
      ${bouton('f', 'devis', 'Devis normal', 'Le résultat reste privé. Tu reçois ton devis gratuit et tu décides ensuite.', '', `<span class="prix"><b>Dès ${base()} €</b></span>`)}</div>`;
    if (k === 'style') h += `<label for="p-style">Décris le style que tu aimes, ou colle le lien d’un exemple<textarea id="p-style" rows="3" maxlength="1500" placeholder="Exemple : sombre et élégant, comme www.site-que-jaime.fr">${net(P.styleTxt)}</textarea></label>
      <div class="actions serre"><button class="bouton" type="button" data-ok="style">Continuer avec mon style</button></div>
      <h3>Pas d’idée précise ?</h3><div class="reponses">${bouton('style', 'Je te fais confiance', 'Je te fais confiance', 'Je te propose un style, tu me dis ce que tu en penses.')}</div>
      ${styles().length ? `<h3>Ou pars d’un de mes exemples</h3><div class="reponses styles">${styles().map(d => bouton('style', d.nom, d.nom, '', d.img)).join('')}</div>` : ''}`;
    if (k === 'q') h += `<div class="reponses">${['Le plus vite possible', 'Dans le mois', 'Je ne suis pas pressé'].map(x => bouton('q', x, x)).join('')}</div>
      <div class="champ"><label for="p-date">Ou choisis une date</label><div class="duo date"><input id="p-date" type="date" min="${jour()}" value="${net(P.date)}"><button class="bouton second" type="button" data-ok="date">Valider la date</button></div></div>`;
    if (k === 'txt') h += `<label for="p-txt">Écris ou colle ta description<textarea id="p-txt" rows="6" maxlength="3000" placeholder="Exemple : je suis fleuriste, je voudrais un site avec mes bouquets et mes horaires.">${net(P.txt)}</textarea></label><div class="actions serre"><button class="bouton" type="button" data-ok="ecrit">Continuer</button></div>
      <h3>Tu préfères en parler ?</h3><div class="reponses"><button type="button" data-ok="direct" aria-pressed="${P.mode === 'direct'}"><b>Contacte-moi pour en parler en direct</b><span>Je garde tes choix comme base, et on voit le reste ensemble.</span></button></div>`;
    if (k === 'fin') h += `<form id="f-projet" novalidate>${joindre('p', P.moyen, P.joindre, P.nom)}
      <button class="bouton" type="submit">${gratuit() ? 'Envoyer ma demande gratuite' : 'Demander mon devis gratuit'}</button><p class="petit">Tes coordonnées servent seulement à te répondre. <a href="mentions-legales.html#donnees">En savoir plus</a></p></form>`;
    z.innerHTML = h; ticket();
  }
  const court = t => (t = t.trim(), t.length > 60 ? t.slice(0, 60) + '…' : t);
  function ticket() {
    const L = [['Service', P.s && serv(P.s).nom, 's'], ['Projet', P.t, 't'], ...(offert ? [['Formule', P.f && (P.f === 'devis' ? 'Devis normal' : 'Projet offert'), 'f']] : []), ...(A_STYLE.includes(P.t) ? [['Style', P.style === 'Mon style' ? court(P.styleTxt) : P.style, 'style']] : []), ['Délai', P.q, 'q'], ['Détails', P.mode === 'direct' ? 'On en parle en direct' : court(P.txt), 'txt']];
    $('.ticket').innerHTML = `<div class="papier"><h3>Ton ticket de projet</h3><dl>${L.map(x => `<div><dt>${x[0]}</dt><dd class="${x[1] ? '' : 'vide'}${x[2] === neuf ? ' neuf' : ''}">${x[1] ? net(x[1]) : 'à choisir'}</dd></div>`).join('')}</dl>
      <div class="talon">${gratuit() ? `<span class="prix"><s>Dès ${base()} €</s> <b>Offert</b></span><small>${P.s === 'reparation' ? 'Main-d’œuvre offerte, pièces à ta charge.' : 'En échange, je montre le résultat dans mon portfolio.'}</small>` : `<span class="prix"><b>Dès ${base()} €</b></span><small>${P.s === 'reparation' ? 'Pièces en plus. ' : ''}Prix de départ. Tu ne paies rien avant d’avoir accepté le devis.</small>`}</div></div>`;
    const M = [P.s && serv(P.s).nom, P.t, P.style === 'Mon style' ? '' : P.style, P.q].filter(Boolean);
    $('.ticket').insertAdjacentHTML('beforeend', `<p class="mini"><span>${M.length ? net(M.slice(-2).join(', ')) : 'Ton ticket de projet'}</span>${gratuit() ? `<span class="prix"><s>${base()} €</s> <b>Offert</b></span>` : `<span class="prix"><b>Dès ${base()} €</b></span>`}</p>`);
    neuf = null;
  }
  function choisir(o, page) {
    if ('s' in o && o.s !== P.s) { P.t = P.style = null; }
    if ('t' in o && o.t !== P.t) P.style = null; if (!offert) P.f = 'devis';
    Object.assign(P, o); neuf = Object.keys(o).pop(); garde();
    if (page) { const L = suite(); P.n = L.findIndex(k => k === 'txt' ? !P.mode : k === 'fin' ? true : !P[k]); location.hash === '#projet' ? etape() : location.hash = 'projet'; }
  }
  const pas = d => { document.body.classList.toggle('recule', d < 0); P.n += d; garde(); etape(); $('#projet').scrollTop = 0; $('#t-projet').focus({ preventScroll: true }); };
  $('.etape').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) { choisir({ ...(b.dataset.k === 'q' ? { date: '' } : {}), [b.dataset.k]: b.dataset.v }); pas(1); }
    const ok = b.dataset.ok;
    if (ok === 'style') { const z = $('#p-style'); if (z.value.trim().length < 3) return faute(z, 'Écris quelques mots ou colle un lien. Sans idée, choisis « Je te fais confiance ».'), z.focus(); choisir({ styleTxt: z.value, style: 'Mon style' }); pas(1); }
    if (ok === 'date') { const z = $('#p-date'); if (!z.value || z.value < jour()) return faute(z, 'Choisis une date à partir d’aujourd’hui.'); choisir({ date: z.value, q: 'Avant le ' + new Date(z.value + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) }); pas(1); }
    if (ok === 'ecrit' || ok === 'direct') {
      const z = $('#p-txt'); P.txt = z.value;
      if (ok === 'ecrit' && z.value.trim().length < 10) return faute(z, 'Écris au moins une phrase, ou choisis « Contacte-moi pour en parler en direct ».'), z.focus();
      P.mode = ok; neuf = 'txt'; pas(1);
    }
  });
  $('.etape').addEventListener('input', e => {
    const m = { 'p-txt': 'txt', 'p-nom': 'nom', 'p-joindre': 'joindre', 'p-style': 'styleTxt' }[e.target.id]; if (!m) return;
    P[m] = e.target.value; if (m === 'txt') P.mode = null; if (m === 'styleTxt') P.style = P.styleTxt.trim() ? 'Mon style' : null;
    if (m === 'txt' || m === 'styleTxt') { ticket(); garde(); }
  });
  $('#arriere').addEventListener('click', () => { if (P.n === 0) location.hash = 'accueil'; else pas(-1); });
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.f && b.closest('.onglets')) location.hash = 'demos-' + b.dataset.f;
    else if (b.dataset.d) { const d = DEMOS[b.dataset.d]; choisir({ s: d.s, t: d.type, style: d.nom }, 1); }
    else if (b.dataset.s) choisir(b.dataset.t ? { s: b.dataset.s, t: b.dataset.t } : { s: b.dataset.s }, 1);
  });
  document.addEventListener('click', e => { if (e.target.closest('a')) document.body.classList.toggle('recule', !!e.target.closest('.retour')); });
  $('.ticket').addEventListener('pointermove', e => { const p = $('.papier'), r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; p.style.setProperty('--ry', (x - .5) * 14 + 'deg'); p.style.setProperty('--rx', (.5 - y) * 10 + 'deg'); p.style.setProperty('--lx', 100 - x * 100 + '%'); });
  $('.ticket').addEventListener('pointerleave', () => ['--rx', '--ry', '--lx'].forEach(v => $('.papier').style.removeProperty(v)));
  function reprise() { const r = $('#reprendre'); r.hidden = !(P.s && !courant && !document.body.classList.contains('merci')); r.textContent = 'Reprendre mon ticket' + (P.s ? ' : ' + (P.t && P.t !== FLOU ? P.t : serv(P.s).nom) : ''); }

  // --- Vérification et envoi
  const mailOk = v => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim());
  const telOk = v => { const n = v.replace(/[^\d+]/g, ''); return /^(0[1-9]\d{8}|(\+|00)\d{9,14})$/.test(n); };
  function faute(champ, msg) {
    const l = champ.closest('.champ') || champ.closest('label') || champ.parentElement; $('.erreur', l)?.remove(); champ.removeAttribute('aria-invalid');
    if (!msg) return true;
    champ.setAttribute('aria-invalid', 'true'); const s = document.createElement('span'); s.className = 'erreur'; s.id = champ.id + '-e'; s.textContent = msg; l.append(s); champ.setAttribute('aria-describedby', s.id);
    return false;
  }
  const REGLES = {
    joindre: (v, c) => { const m = $('#' + c.id.replace('joindre', 'moyen')).value; return m === 'Mail' ? (mailOk(v) ? '' : 'Ce mail semble incomplet. Exemple : nom@mail.fr') : /Tél|What/.test(m) ? REGLES.tel(v) : v.trim().length > 1 ? '' : `Écris ton nom de compte ${m}.`; },
    tel: v => telOk(v) ? '' : 'Ce numéro semble incomplet. Exemple : 06 12 34 56 78',
    'm-txt': v => v.trim().length > 4 ? '' : 'Écris ton message avant de l’envoyer.',
  };
  const regle = c => REGLES[c.id] || REGLES[(c.id || '').split('-')[1]];
  const verifier = L => { let ko = null; L.forEach(id => { const c = $('#' + id); if (!faute(c, regle(c)(c.value, c)) && !ko) ko = c; }); ko && ko.focus(); return !ko; };
  // l'erreur s'affiche en quittant le champ (avec un petit délai, pour ne pas décaler le bouton sous le doigt) et s'efface dès que c'est corrigé
  document.addEventListener('focusout', e => { const r = regle(e.target); if (r && e.target.value) setTimeout(() => e.target.isConnected && faute(e.target, r(e.target.value, e.target)), 250); });
  document.addEventListener('input', e => { const r = regle(e.target); if (e.target.getAttribute('aria-invalid') && (!r || !r(e.target.value, e.target))) faute(e.target, ''); });

  // dans l'aperçu Claude, les envois sont bloqués : on montre quand même la suite, en le disant
  const apercu = /claude/.test(location.hostname) || /[?&]apercu/.test(location.search);
  async function envoyer(form, titre, nom, mail, texte) {
    const b = $('button[type=submit]', form), avant = b.textContent; $('.fait', form)?.remove();
    if ($('.pot input', form)?.value || Date.now() - ouvertA < 2500) return false;         // robot
    b.disabled = true; b.textContent = 'Envoi en cours…';
    let ok = apercu, code = 'pas de réponse';
    if (!apercu) try {
      const a = new AbortController(), m = setTimeout(() => a.abort(), 15000);
      const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', signal: a.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ service_id: C.emailjs.service, template_id: C.emailjs.modele, user_id: C.emailjs.cle, template_params: { name: nom, email: mail || 'pas-de-mail@example.com', title: titre, time: new Date().toLocaleString('fr-FR'), message: texte } }) });
      clearTimeout(m); ok = r.ok; if (!ok) code = r.status + ' ' + (await r.text()).slice(0, 140);
    } catch (e) { if (e.name === 'AbortError') code = 'trop long'; }
    b.disabled = false; b.textContent = avant;
    if (!ok) {
      const d = document.createElement('div'); d.className = 'fait'; d.setAttribute('role', 'alert');
      d.innerHTML = '<h3>Ta demande n’est pas partie</h3><p>Copie ta demande et envoie-la-moi sur TikTok ou Instagram, je te réponds là-bas.</p><div class="actions"><button class="bouton second" type="button">Copier ma demande</button></div><p class="petit">Raison technique : ' + net(code) + '</p>';
      $('button', d).addEventListener('click', async e => { try { await navigator.clipboard.writeText(titre + '\n' + texte); e.target.textContent = 'Demande copiée'; } catch { e.target.textContent = 'Copie impossible ici'; } });
      form.append(d);
    }
    return ok;
  }
  const pot = '<div class="pot" aria-hidden="true"><label>Ne remplis pas ce champ<input tabindex="-1" autocomplete="off"></label></div>';
  document.addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target;
    if (!$('.pot', f)) f.insertAdjacentHTML('beforeend', pot);
    const lire = i => ({ nom: $(`#${i}-nom`).value.trim(), moyen: $(`#${i}-moyen`).value, val: $(`#${i}-joindre`).value.trim() });
    const fini = x => { attente = x; const t = f.id === 'f-projet'; if (!t) { f.reset(); $$('select', f).forEach(adapter); } setTimeout(() => { document.body.classList.add('recule'); location.hash = 'accueil'; }, t ? 750 : 0); };
    if (f.id === 'f-projet') {
      if (!verifier(['p-joindre'])) return;
      const x = lire('p'), prix = gratuit() ? `offert (prix normal : dès ${base()} €)` : `dès ${base()} €`, titre = `${gratuit() ? 'Projet offert' : 'Demande de devis'} : ${P.t}`;
      const t = [`Service : ${serv(P.s).nom}`, `Projet : ${P.t}`, `Formule : ${gratuit() ? 'projet offert' : 'DEVIS NORMAL, le résultat reste privé'}`, P.style && P.style !== 'Mon style' && `Style : ${P.style}`, P.styleTxt.trim() && `Le style qu'il aime : ${P.styleTxt.trim()}`, `Délai : ${P.q}`, `Prix annoncé : ${prix}`, x.nom && `Prénom : ${x.nom}`, `Répondre par ${x.moyen} : ${x.val}`, P.mode === 'direct' && 'Il veut en parler en direct : recontacte-le.', P.txt.trim() && 'Description : ' + P.txt.trim()].filter(Boolean).join('\n');
      if (await envoyer(f, titre, x.nom || 'Un visiteur', x.moyen === 'Mail' ? x.val : '', t)) { P = vide(); try { sessionStorage.removeItem('projet'); } catch { } $('#projet').classList.add('parti'); fini(x); }
    }
    if (f.id === 'c-rappel' && verifier(['r-tel'])) {
      const q = $('[name=r-quand]:checked')?.value || 'Peu importe', v = $('#r-tel').value.trim();
      if (await envoyer(f, 'À rappeler', 'Un visiteur', '', `Téléphone : ${v}\nMoment : ${q}`)) fini({ nom: '', moyen: 'Téléphone' });
    }
    if (f.id === 'c-message' && verifier(['m-txt', 'm-joindre'])) {
      const x = lire('m');
      if (await envoyer(f, 'Message', x.nom || 'Un visiteur', x.moyen === 'Mail' ? x.val : '', `${x.nom ? `Prénom : ${x.nom}\n` : ''}Répondre par ${x.moyen} : ${x.val}\n\n${$('#m-txt').value}`)) fini(x);
    }
  });
  // après l'envoi : le W se reforme et remercie
  function merci() {
    const x = attente; attente = null; scrollTo(0, 0);
    $('#merci h2').textContent = x.nom ? `Merci ${x.nom} !` : 'Merci pour ta demande !';
    $('#merci p').textContent = `Ta demande est bien partie. Je te réponds ${x.moyen === 'Mail' ? 'par mail' : x.moyen === 'Téléphone' ? 'par téléphone' : 'sur ' + x.moyen} dans les plus brefs délais.`;
    $('#merci .apercu').hidden = !apercu;
    document.body.classList.add('merci'); $('#merci').inert = false; mettre('logo'); if (scene) scene.reformer();
    $('#retourner').focus({ preventScroll: true });
  }
  function finMerci() { document.body.classList.remove('merci'); $('#merci').inert = true; }
  $('.contacts').addEventListener('click', e => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    $$('[data-c]').forEach(x => { const o = x === b && x.getAttribute('aria-expanded') !== 'true'; x.setAttribute('aria-expanded', o); $('#c-' + x.dataset.c).hidden = !o; });
    const c = $('input', $('#c-' + b.dataset.c)); if (c && !c.closest('[hidden]')) c.focus();
  });

  // --- Entrée en 3D, avec une version simple si l'appareil ne sait pas l'afficher
  const mettre = n => {
    document.body.classList.remove('noir', 'nom', 'logo', 'menu'); document.body.classList.add(n);
    $$('#choix,.offre,.qui,main footer').forEach(e => e.inert = n !== 'menu'); $('#ouvrir').disabled = n !== 'logo' || document.body.classList.contains('merci'); $('header').inert = !!courant || !/logo|menu/.test(n);
  };
  // la question attend sous le W, puis monte à sa place quand le logo se disperse
  const caler = () => { const h = $('h1'), m = $('main'), v = innerHeight; h.style.setProperty('--bas', Math.round(v * (innerWidth < 760 ? .64 : .73) - (m.offsetTop + h.offsetTop)) + 'px'); };
  let large = 0; const recaler = () => { if (innerWidth !== large) { large = innerWidth; caler(); } }; recaler(); addEventListener('resize', recaler);
  const disperser = () => { finMerci(); if (scene) scene.disperser(); mettre('menu'); reprise(); $('#choix a').focus({ preventScroll: true }); $('#choix a').blur(); };
  $('#ouvrir').addEventListener('click', disperser); $('#retourner').addEventListener('click', disperser);
  const simple = () => { document.body.classList.add('plat'); $('#scene').hidden = true; mettre('menu'); };
  const charge = u => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = ko; document.head.append(s); });
  const slots = () => SERVICES.map((s, i) => { const v = $('#' + s.id); if (courant && serv(courant)) return courant === s.id ? $('.foyer', v).getBoundingClientRect() : null; return $$('.slot')[i].getBoundingClientRect(); });
  let secours = setTimeout(() => { if (!scene) mettre('menu'); }, 6000);
  (async () => {
    aller();
    if (courant) mettre('menu');
    try {
      await charge('three-kit.js'); await charge('scene.js?v=4');
      scene = await window.Scene3D.creer($('#scene'), { onEtape: n => { if (!(courant && n !== 'menu')) mettre(n); }, slots });
      clearTimeout(secours);
      window.__scene = scene;
      if (courant) aller();
      $('#passer').addEventListener('click', () => scene.passer());
      $('#scene').addEventListener('click', () => document.body.classList.contains('logo') && disperser());
      $('#rejouer').addEventListener('click', () => { scrollTo(0, 0); finMerci(); scene.rejouer(); });
      $$('#choix a').forEach(a => { const i = +a.dataset.i; for (const [n, v] of [['pointerenter', i], ['pointerleave', -1], ['focus', i], ['blur', -1]]) a.addEventListener(n, () => scene.survoler(v)); });
      $('#scene').addEventListener('webglcontextlost', simple);
    } catch (e) { clearTimeout(secours); console.warn('3D indisponible', e); simple(); }
  })();
}
