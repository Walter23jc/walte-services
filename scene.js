// Scène 3D de Walter Digital.
// Les points de lumière écrivent le nom, deviennent le W du logo, puis le W se sépare en cinq morceaux : un par service.
// Chaque morceau suit un emplacement de la page (.slot), ce qui garde la mise en page en HTML.
{
  const T = window.T3;
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const petit = () => innerWidth < 760;
  const lisse = t => (t = Math.max(0, Math.min(1, t)), t * t * t * (t * (t * 6 - 15) + 10));
  const entre = (t, a, b) => lisse((t - a) / (b - a));

  async function creer(canvas, { onEtape, slots }) {
    const rendu = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    rendu.toneMapping = T.ACESFilmicToneMapping;
    rendu.toneMappingExposure = 1.05;
    const scene = new T.Scene();
    scene.background = new T.Color('#03050e');
    const leger = petit();                             // téléphone : pas d'effet de halo, il fait ramer
    const cam = new T.PerspectiveCamera(32, 1, 0.1, 120);
    const DIST = 14;
    cam.position.z = DIST;

    // --- Lumière : un studio sombre avec des bandes blanches, cyan et violettes, pour les reflets du métal
    {
      const st = new T.Scene();
      const bande = (c, f, w, h, x, y, z) => {
        const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(f), side: T.DoubleSide }));
        m.position.set(x, y, z); m.lookAt(0, 0, 0); st.add(m);
      };
      st.background = new T.Color('#060a18');
      bande('#ffffff', 9, 9, 1.6, 0, 7, 3); bande('#dfe9ff', 5, 2, 7, -6, 2, 6); bande('#ffffff', 3.5, 1.2, 8, 5, 3, 7);
      bande('#00e5ff', 7, 3, 6, -8, -2, 0); bande('#7c3aff', 9, 3, 6, 8, -2, 0); bande('#1e6bff', 5, 10, 2, 0, -7, 2);
      bande('#f3f7ff', 1.15, 16, 5, 0, 3.4, 10); bande('#7fa6ff', 0.55, 16, 4, 0, -2.2, 10); bande('#ffffff', 5, 0.7, 9, -2.6, 1, 9);
      const p = new T.PMREMGenerator(rendu);
      scene.environment = p.fromScene(st, 0.03).texture; p.dispose();
    }

    // --- Les cinq morceaux, dessinés d'après le logo (repère : 800 x 800)
    const CX = 435, CY = 440, U = 100;
    const P = (x, y) => [(x - CX) / U, -(y - CY) / U];
    const formes = [
      [[128, 250], [226, 250], [322, 462], [281, 566]],
      [[287, 570], [415, 262], [415, 402], [342, 570]],
      [[421, 262], [512, 474], [506, 634], [421, 402]],
      [[518, 474], [622, 240], [744, 232], [570, 556], [512, 634]],
    ];
    const teintes = [['#ffffff', '#aebfdc'], ['#f2f6ff', '#00cfff'], ['#f2f6ff', '#1e6bff'], ['#ffffff', '#8a4bff']];
    const metal = () => new T.MeshPhysicalMaterial({ metalness: 1, roughness: 0.2, clearcoat: 0.6, clearcoatRoughness: 0.12, vertexColors: true, envMapIntensity: 1.25, emissive: new T.Color('#1e6bff'), emissiveIntensity: 0 });
    const morceaux = [];
    const tronc = new T.Group(); scene.add(tronc);
    formes.forEach((f, i) => {
      const pts = f.map(q => P(...q));
      const c = pts.reduce((s, q) => [s[0] + q[0] / pts.length, s[1] + q[1] / pts.length], [0, 0]);
      const s = new T.Shape(); pts.forEach((q, k) => s[k ? 'lineTo' : 'moveTo'](q[0] - c[0], q[1] - c[1])); s.closePath();
      const g = new T.ExtrudeGeometry(s, { depth: 0.62, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.06, bevelOffset: -0.06, bevelSegments: 4 });
      g.translate(0, 0, -0.31); g.computeBoundingBox();
      const b = g.boundingBox, pos = g.attributes.position, col = new Float32Array(pos.count * 3), a = new T.Color(teintes[i][0]), z = new T.Color(teintes[i][1]), t = new T.Color();
      for (let k = 0; k < pos.count; k++) { const u = 1 - (pos.getY(k) - b.min.y) / (b.max.y - b.min.y); t.copy(a).lerp(z, Math.pow(u, 1.6)); col.set([t.r, t.g, t.b], k * 3); }
      g.setAttribute('color', new T.BufferAttribute(col, 3));
      const m = new T.Mesh(g, metal());
      morceaux.push({ m, base: new T.Vector3(c[0], c[1], 0), h: b.max.y - b.min.y, l: b.max.x - b.min.x, rx: 0, ry: 0, rz: 0 });
    });
    // L'orbite du logo : cinquième morceau
    {
      const R = 3.3, seg = petit() ? 160 : 260, cot = 14, pos = [], col = [], idx = [];
      const cy = new T.Color('#00e5ff'), bl = new T.Color('#1e6bff'), vi = new T.Color('#a24bff'), t = new T.Color();
      for (let i = 0; i <= seg; i++) {
        const a = i / seg * Math.PI * 2, e = 0.35 + 0.65 * Math.pow(0.5 - 0.5 * Math.sin(a), 0.8);
        const x = Math.cos(a) * 0.5 + 0.5;
        x < 0.5 ? t.copy(cy).lerp(bl, x * 2) : t.copy(bl).lerp(vi, x * 2 - 1);
        for (let j = 0; j <= cot; j++) {
          const b = j / cot * Math.PI * 2, r = R + Math.cos(b) * 0.07 * e, y = Math.sin(b) * 0.2 * e;
          pos.push(Math.cos(a) * r, y, -Math.sin(a) * r); col.push(t.r, t.g, t.b);
          if (i < seg && j < cot) { const k = i * (cot + 1) + j; idx.push(k, k + cot + 1, k + 1, k + 1, k + cot + 1, k + cot + 2); }
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(col), 3));
      g.setIndex(idx); g.computeVertexNormals();
      const mat = metal(); mat.roughness = 0.28; mat.side = T.DoubleSide; mat.emissive.set('#3a6bff'); mat.emissiveIntensity = 0.35; mat.userData.repos = 0.35;
      const m = new T.Mesh(g, mat); m.rotation.order = 'XZY';
      morceaux.push({ m, base: new T.Vector3(0, -0.55, 0), h: 3.2, l: 6.6, rx: 0.32, ry: 0, rz: 0.3, anneau: true, n: idx.length });
    }
    morceaux.forEach((q, i) => { q.i = i; q.pos = new T.Vector3(); q.ech = 1; q.sur = 0; q.tour = 0; tronc.add(q.m); });
    const l1 = new T.DirectionalLight('#ffffff', 2.2); l1.position.set(2, 5, 8); scene.add(l1);
    const passe = new T.PointLight('#cfe6ff', 0, 30, 1.2); scene.add(passe);

    // --- Vague de points du logo, au sol
    const temps = { value: 0 }, force = { value: 0 }, dpr = { value: 1 };
    {
      const nx = petit() ? 110 : 210, nz = petit() ? 46 : 74, a = new Float32Array(nx * nz * 3);
      for (let i = 0, k = 0; i < nx; i++) for (let j = 0; j < nz; j++) { a[k++] = (i / (nx - 1) - 0.5) * 46; a[k++] = 0; a[k++] = -j / nz * 26 + 5; }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3));
      const v = new T.Points(g, new T.ShaderMaterial({
        transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { t: temps, f: force, d: dpr },
        vertexShader: `uniform float t,d;varying float h;varying float x;varying float z;void main(){vec3 p=position;h=sin(p.x*.32+t*.5)*.8+sin(p.x*.17-p.z*.35+t*.36)*.9+sin(p.z*.6+t*.7)*.25;p.y+=h;x=p.x;z=p.z;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=d*(1.1+max(0.,h)*.9)*20./-m.z;}`,
        fragmentShader: `uniform float f;varying float h;varying float x;varying float z;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;vec3 c=mix(vec3(0.,.55,1.),vec3(.42,.16,1.),smoothstep(-9.,11.,x+h*2.));float a=smoothstep(.5,.1,r)*(.22+.5*smoothstep(-.4,1.8,h))*smoothstep(-21.,-4.,z)*f*1.5;gl_FragColor=vec4(c*1.3,a);}`,
      }));
      v.position.y = -4.6; v.frustumCulled = false; scene.add(v);
    }

    // --- Points de lumière : nuage, nom, W, poussière
    const N = petit() ? 6500 : 20000;
    let points, U1;
    async function particules() {
      const im = new Image(); im.src = 'nom.webp'; await im.decode();
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
      const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height).data, ok = [];
      for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) { const k = (j * c.width + i) * 4; if (d[k + 3] > 140) ok.push([i, j, d[k] / 255, d[k + 1] / 255, d[k + 2] / 255]); }
      const coupe = c.width * 0.513, deux = cadre.w < 9.5;                         // sur téléphone : WALTER au-dessus de DIGITAL
      const large = deux ? cadre.w * 0.86 : Math.min(cadre.w * 0.74, 13), u = large / (deux ? coupe : c.width);
      const A = new Float32Array(N * 3), B = A.slice(), C = A.slice(), D = A.slice(), K = A.slice(), S = new Float32Array(N * 2);
      // surface des quatre branches, en proportion de leur taille
      const tri = [];
      morceaux.slice(0, 4).forEach(q => { const p = q.m.geometry.attributes.position; for (let k = 0; k < p.count; k += 3) { const v = [0, 1, 2].map(n => new T.Vector3().fromBufferAttribute(p, k + n).add(q.base)); const s = v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).length(); tri.push([v, s]); } });
      let tot = 0; const cum = tri.map(q => tot += q[1]);
      const v = new T.Vector3();
      for (let i = 0; i < N; i++) {
        const o = ok[Math.random() * ok.length | 0], r = 5 + Math.random() * 11, a = Math.random() * 6.283, h = (Math.random() - 0.5) * 9;
        A.set([Math.cos(a) * r, h, Math.sin(a) * r - 5], i * 3);
        const bas = deux && o[0] > coupe, ox = deux ? (bas ? o[0] - coupe - (c.width - coupe) / 2 : o[0] - coupe / 2) : o[0] - c.width / 2;
        B.set([(ox + Math.random() - 0.5) * u, -(o[1] - c.height / 2 + Math.random() - 0.5) * u + (deux ? (bas ? -0.62 : 0.62) * c.height * u : 0), (Math.random() - 0.5) * 0.12], i * 3);
        K.set([o[2], o[3], o[4]], i * 3);
        const s = Math.random() * tot; let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = lo + hi >> 1; cum[m] < s ? lo = m + 1 : hi = m; }
        let e = Math.random(), f = Math.random(); if (e + f > 1) { e = 1 - e; f = 1 - f; }
        const w = tri[lo][0]; v.copy(w[0]).multiplyScalar(1 - e - f).addScaledVector(w[1], e).addScaledVector(w[2], f).multiplyScalar(cadre.k);
        C.set([v.x, v.y + cadre.y, v.z], i * 3);
        D.set([(Math.random() - 0.5) * 26, (Math.random() - 0.5) * 13, Math.random() * -12 + 4], i * 3);
        S.set([Math.random(), Math.random()], i * 2);
      }
      const g = new T.BufferGeometry();
      for (const [n, q] of [['position', A], ['b', B], ['c', C], ['e', D], ['k', K]]) g.setAttribute(n, new T.BufferAttribute(q, 3));
      g.setAttribute('s', new T.BufferAttribute(S, 2));
      U1 = { t: temps, d: dpr, m1: { value: 0 }, m2: { value: 0 }, m3: { value: 0 }, al: { value: 0 }, bal: { value: -20 } };
      points = new T.Points(g, new T.ShaderMaterial({
        transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: U1,
        vertexShader: `attribute vec3 b,c,e,k;attribute vec2 s;uniform float t,d,m1,m2,m3,bal;varying vec3 q;varying float a;
float E(float m,float r){float x=clamp((m-r*.35)/.65,0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}
void main(){float x=E(m1,s.x),y=E(m2,s.y),z=E(m3,s.x);vec3 p=mix(position,b,x);float w=x*(1.-x)*4.;p+=vec3(sin(s.y*40.+t*2.),cos(s.x*37.+t*1.7),sin(s.x*29.))*w*1.1;
p=mix(p,c,y);w=y*(1.-y)*4.;p+=vec3(sin(s.x*50.+p.y),cos(s.y*44.+p.x),1.4*sin(s.y*31.))*w*.9;
p=mix(p,e+vec3(sin(t*.1+s.x*20.),cos(t*.13+s.y*20.),0.)*.6,z);
float l=exp(-pow((p.x+p.y*.4-bal)*.9,2.))*(1.-y);q=mix(k,mix(vec3(.75,.85,1.),vec3(.25,.6,1.),s.x),max(y*.6,z));q+=l*.75;a=mix(mix(.35,.8,x),.16+.4*step(.93,s.y),z)*(z>.5?step(.82,s.x):1.);
vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=d*(1.+s.y*1.1+l*1.6+z*s.x)*22./-v.z;}`,
        fragmentShader: `uniform float al;varying vec3 q;varying float a;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(q,smoothstep(.5,.0,r)*a*al);}`,
      }));
      points.frustumCulled = false; scene.add(points);
    }

    // --- Taille et qualité
    const compo = new T.EffectComposer(rendu, new T.WebGLRenderTarget(64, 64, { samples: leger ? 0 : 4, type: T.HalfFloatType }));
    compo.addPass(new T.RenderPass(scene, cam));
    const halo = new T.UnrealBloomPass(new T.Vector2(256, 256), 0.42, 0.6, 0.9); compo.addPass(halo);
    compo.addPass(new T.OutputPass()); if (leger) halo.enabled = false;
    const cadre = { w: 1, h: 1, k: 1, y: 0, pw: 1, ph: 1 };
    let qualite = Math.min(devicePixelRatio || 1, leger ? 1.5 : 2);
    let vuW = 0, vuH = 0, vuQ = 0;
    function taille() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h || (w === vuW && h === vuH && qualite === vuQ)) return;   // rien n'a changé : on ne reconstruit pas l'image
      vuW = w; vuH = h; vuQ = qualite; const vis = Math.min(1, innerHeight / h);
      cadre.pw = w; cadre.ph = h; cam.aspect = w / h; cam.updateProjectionMatrix();
      cadre.h = 2 * Math.tan(cam.fov * Math.PI / 360) * DIST; cadre.w = cadre.h * cam.aspect;
      cadre.k = Math.min(cadre.w * 0.8 / 6.6, cadre.h * vis * 0.44 / 4.1); cadre.y = cadre.h * (0.5 - vis * (cadre.w < cadre.h ? 0.38 : 0.4));
      rendu.setPixelRatio(qualite); rendu.setSize(w, h, false); if (!leger) { compo.setPixelRatio(qualite); compo.setSize(w, h); }
      dpr.value = qualite * h / 900 * (petit() ? 1.25 : 1);
    }
    taille(); addEventListener('resize', taille);
    await particules();

    // --- Chronologie
    const FIN = 6.2, PAUSE = 4.6;                     // à PAUSE, le W reste entier et attend le clic
    let parti = false, rentre = false, eclat = 9, tp = calme ? FIN : 0;
    let t0 = 0, ch = calme ? PAUSE : 0, etape = '', ouvert = -1, actif = true, survol = -1, sx = 0, sy = 0, px = 0, py = 0, av = performance.now(), lent = 0;
    addEventListener('pointermove', e => { sx = e.clientX / innerWidth * 2 - 1; sy = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    let spin = 0; const but = new T.Vector3(), noir = new T.Color();
    const dire = n => { if (etape !== n) { etape = n; onEtape(n); } };

    function image(now) {
      requestAnimationFrame(image);
      const dt = Math.min(0.05, (now - av) / 1000); const brut = now - av; av = now;
      if (!actif || document.hidden) return;
      if (rentre) { ch = Math.max(PAUSE, ch - dt * 1.15); if (ch <= PAUSE) { rentre = false; eclat = 0; morceaux.forEach(q => q.pret = false); } } else ch = Math.min(parti ? FIN : PAUSE, ch + dt); eclat += dt; tp = Math.min(FIN, tp + dt);
      if (!calme) t0 += dt;
      temps.value = t0;
      // si l'appareil peine, on allège au lieu de saccader
      if (tp >= FIN && brut < 400 && ouvert < 0) { lent = lent * 0.96 + brut * 0.04; if (lent > 30 && qualite > 1) { qualite = Math.max(1, qualite - 0.4); taille(); lent = 16; } else if (lent > 34 && halo.enabled) { halo.enabled = false; lent = 16; } }

      px += (sx - px) * 0.05; py += (sy - py) * 0.05;
      force.value = entre(ch, 0.6, 3) * (ouvert < 0 ? 1 : 0.55);
      U1.m1.value = Math.min(1, ch / 1.7); U1.m2.value = Math.max(0, Math.min(1, (ch - 2.6) / 1.15)); U1.m3.value = Math.max(0, Math.min(1, (tp - 3.75) / 1.6));
      U1.al.value = entre(ch, 0, 0.6); U1.bal.value = -9 + Math.max(0, ch - 1.5) * 17;
      const plein = entre(ch, 3.45, 3.8), sep = entre(ch, 4.6, 5.9), tour = Math.max(0, Math.min(1, (ch - 3.5) / 0.95));
      cam.position.z = DIST + (1 - entre(ch, 0, 3)) * 5 - Math.sin(entre(tp, 3.3, 5.2) * Math.PI) * 1.1;
      cam.position.x = (1 - entre(ch, 0, 2.4)) * -2.2; cam.lookAt(cam.position.x * 0.4, 0, 0);
      passe.intensity = 34 * Math.sin(Math.PI * Math.max(0, Math.min(1, (tp - 3.6) / 1.1))); passe.position.set(-7 + Math.max(0, tp - 3.6) * 13, 1.5, 4.5);
      if (eclat < 1.3) { passe.intensity = 40 * Math.sin(Math.PI * eclat / 1.3); passe.position.x = -7 + eclat * 11; }   // le W vient de se reformer
      dire(ch < 0.9 ? 'noir' : ch < 4.2 ? 'nom' : parti ? 'menu' : 'logo');

      const ens = 1 - sep;                              // le W entier bouge d'un seul bloc
      tronc.rotation.set(py * 0.1 * ens, ens * (px * 0.3 + (1 - entre(ch, 3.4, 4.6)) * -0.5 + (calme ? 0 : Math.sin(t0 * 0.55) * 0.13 * entre(tp, 4.2, 6))), 0);
      if (tour >= 1 && !calme) spin += dt * (0.32 + 0.5 * sep + (parti && ch < FIN ? 2.4 : 0));
      const rects = slots(), cr = canvas.getBoundingClientRect();   // tout est mesuré par rapport au dessin, qui défile avec la page
      for (const q of morceaux) {
        const m = q.m, i = q.i; m.visible = q.anneau ? tour > 0 : plein > 0;
        if (q.anneau) m.geometry.setDrawRange(0, Math.floor(lisse(tour) * q.n / 6) * 6);
        const r = rects[i];
        // but à l'écran : son emplacement, ou le grand emplacement s'il est ouvert, ou loin s'il ne l'est pas
        let e2 = 1, seul = ouvert === i;
        if (r) {
          but.set((r.x - cr.x + r.width / 2) / cadre.pw * cadre.w - cadre.w / 2, cadre.h / 2 - (r.y - cr.y + r.height / 2) / cadre.ph * cadre.h, 0);
          e2 = Math.min(r.height / cadre.ph * cadre.h / q.h, r.width / cadre.pw * cadre.w / q.l) * (q.anneau ? 0.92 : seul ? 0.9 : 0.8);
        } else { but.set((i - 2) * cadre.w * 0.5, cadre.h * 1.15 + (i % 2) * 2, -10); e2 = 0.8; }
        const v = q.pret ? 1 - Math.exp(-dt * (ouvert < 0 ? 6.5 : 5)) : 1;
        q.pos.lerp(but, v); q.ech += (e2 - q.ech) * v; if (ch > 4.6) q.pret = true;
        q.sur += ((survol === i ? 1 : 0) - q.sur) * Math.min(1, dt * 8);
        const flot = calme ? 0 : Math.sin(t0 * 0.9 + i * 1.3) * 0.05;
        const s = sep;
        m.position.set(q.base.x * cadre.k * (1 - s) + q.pos.x * s, (q.base.y * cadre.k + cadre.y) * (1 - s) + (q.pos.y + flot) * s, Math.sin(s * Math.PI) * (2.2 + (i % 2) * 1.6) + q.pos.z * s);
        m.scale.setScalar(cadre.k * (1 - s) + q.ech * s * (1 + q.sur * 0.09));
        // chaque morceau tourne sur place, sans s'arrêter ; il revient de face quand le W se reforme
        if (!calme && sep > 0 && !rentre) q.tour = (q.tour + dt * (seul ? 0.6 : 0.8 + q.sur * 1.6)) % (Math.PI * 2);
        if (sep === 0) q.tour = 0;
        const rot = (q.tour > Math.PI ? q.tour - Math.PI * 2 : q.tour) * (rentre ? sep : 1) + (seul ? 0 : i * 0.75 * sep), prec = t0 * 0.9;
        const libre = rot + px * 0.3 * s;
        if (q.anneau) m.rotation.set(q.rx + py * 0.12 + s * (0.33 + 0.3 * Math.sin(prec)), spin, q.rz * (1 - s) + s * 0.42 * Math.cos(prec));
        else m.rotation.set((py * 0.22 + (seul ? Math.sin(t0 * 0.37) * 0.16 : 0)) * s, libre + Math.sin(s * Math.PI) * (i - 1.5) * 1.5, 0);
        const flash = (1 - entre(tp, 3.6, 4.5)) * plein;
        m.material.emissiveIntensity = (m.material.userData.repos || 0) + flash * 0.22 + q.sur * 0.22;
      }
      halo.enabled ? compo.render() : rendu.render(scene, cam);
    }
    // on prépare toutes les matières avant de lancer l'intro, sinon la première image de chaque élément saccade
    {
      const v = morceaux.map(q => q.m.visible); morceaux.forEach(q => q.m.visible = true); U1.al.value = 0;
      halo.enabled ? compo.render() : rendu.render(scene, cam);
      morceaux.forEach((q, i) => q.m.visible = v[i]); await new Promise(r => setTimeout(r, 60)); av = performance.now();
    }
    requestAnimationFrame(image);
    return {
      poser(p) {
        if (canvas.parentNode === p) return;
        const avant = canvas.getBoundingClientRect().y; p.prepend(canvas);
        const d = (canvas.getBoundingClientRect().y - avant) / cadre.ph * cadre.h; morceaux.forEach(q => q.pos.y += d);
      },
      passer() { if (ch < PAUSE) { ch = PAUSE; tp = Math.max(tp, 4.4); } },
      disperser() { parti = true; rentre = false; if (ch < PAUSE) ch = PAUSE; },
      reformer() { parti = false; ouvert = -1; tp = FIN; if (calme) ch = PAUSE; else { ch = FIN; rentre = true; } },
      rejouer() { rentre = false; if (!calme) { ch = tp = 0; parti = false; morceaux.forEach(q => q.pret = false); } },
      ouvrir(i) { ouvert = i; if (i >= 0) { parti = true; ch = tp = FIN; } },
      survoler(i) { survol = i; },
      marche(b) { actif = b; av = performance.now(); },
      fini() { parti = true; rentre = false; ch = tp = FIN; },
      placer(t) { ch = tp = t; parti = t > PAUSE; morceaux.forEach(q => q.pret = false); },
    };
  }
  window.Scene3D = { creer };
}
