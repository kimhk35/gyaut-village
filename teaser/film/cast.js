// 배우와 소품
import * as T from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { mat, mesh, group, ball, caps, moa, HOUSE, tree, letter, scatter, rnd, cl, C } from '../kit.js';
import { heroLayer, noise3 } from './engine.js';
const V = (...a) => new T.Vector3(...a);
export const glow = (c, k = 4) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k) });
export const glass = (c = '#fff', o = {}) => new T.MeshPhysicalMaterial({ color: c, transparent: true, opacity: .22, roughness: .06, metalness: 0, envMapIntensity: 2.2, side: 2, depthWrite: false, ...o });
export const gold = (c = '#ffb02e', o = {}) => new T.MeshPhysicalMaterial({ color: c, metalness: 1, roughness: .2, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 1.7, ...o });
export const lerpS = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };

// 모아: 큰 눈과 눈썹, 바람에 날리는 목도리를 더한 영화판
export function hero() {
  const m = moa(), H = m.head.children[0], E = [H.children[1], H.children[2]];
  const shell = new T.MeshPhysicalMaterial({ color: '#fadba4', roughness: .38, clearcoat: .55, clearcoatRoughness: .25, sheen: .4, sheenColor: new T.Color('#ffd9a0') });
  m.traverse(q => { if (q.isMesh && q.material.color?.getHexString() === 'fff3cf') q.material = shell; });
  const wm = new T.MeshPhysicalMaterial({ color: '#fffdf6', roughness: .12, clearcoat: 1 });
  const iris = new T.ShaderMaterial({
    uniforms: { g: { value: 0 } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;uniform float g;void main(){vec2 c=u-.5;float r=length(c)*2.;float a=atan(c.y,c.x);
      vec3 k=mix(vec3(.20,.075,.02),vec3(.75,.33,.07),smoothstep(.3,-.75,c.y*2.)*.95);k*=.8+.2*sin(a*34.+sin(a*9.)*2.);k*=smoothstep(1.02,.8,r);
      k=mix(vec3(.008,.006,.006),k,smoothstep(.46,.56,r));k+=vec3(1.,.55,.12)*g*smoothstep(.95,.25,r)*(.35+.65*smoothstep(.5,-.6,c.y*2.));gl_FragColor=vec4(k,1.);}` });
  const disc = new T.CircleGeometry(1, 48), hi = glow('#fff', 2.2); m.pup = []; m.brows = [];
  E.forEach(e => {
    e.clear(); const w = ball(C.ink, [0, 0, 0], [.215, .255, .1]); w.material = wm;
    const rim = mesh(new T.TorusGeometry(1, .07, 10, 48), '#4a3226', [0, 0, .012], [.215, .255, .3]);
    const p = new T.Group(), ir = new T.Mesh(disc, iris), h1 = new T.Mesh(disc, hi), h2 = new T.Mesh(disc, hi);
    h1.position.set(.052, .07, .012); h1.scale.setScalar(.044); h2.position.set(-.05, -.062, .012); h2.scale.setScalar(.02);
    p.add(ir, h1, h2); p.position.z = .103; e.add(w, rim, p); m.pup.push(p); e.traverse(q => { q.castShadow = false; });
    const b = caps('#6b4a34', [0, .36, .03], .026, .16); b.rotation.z = Math.PI / 2; const bg = group(b); m.brows.push(bg); H.add(bg);
  });
  const col = new T.MeshPhysicalMaterial({ color: '#17848f', roughness: .85, sheen: 1, sheenColor: new T.Color('#7fe0e0'), side: 2 });
  const ring = mesh(new T.TorusGeometry(.36, .13, 14, 40), col, [0, 1.86, 0], [1, 1, .8]); ring.rotation.x = Math.PI / 2; m.children[0].add(ring);
  const N = 26, tails = [0, 1].map(() => { const k = new T.Mesh(new T.PlaneGeometry(1, 1, N, 4), col); k.castShadow = k.receiveShadow = true; k.frustumCulled = false; m.children[0].add(k); return k; });
  m.scarf = (t, w = [0, .1, -1], len = 1.9, amp = 1) => {
    const d = V(...w), sp = d.length(); d.normalize(); const side = V(d.z, 0, -d.x); if (side.lengthSq() < .01) side.set(1, 0, 0); side.normalize(); const up = V().crossVectors(side, d).normalize();
    tails.forEach((k, q) => {
      const p = k.geometry.attributes.position, L = len * (q ? .78 : 1);
      for (let i = 0; i <= N; i++) for (let j = 0; j < 5; j++) {
        const u = i / N, v = (j / 4 - .5) * (.3 + u * .12), ph = u * 7 - t * (9 + sp * 3) + q * 1.7, a = u * amp * .26;
        const c = V(-.26 * (q ? .2 : 1), 1.84 - q * .04, -.33).addScaledVector(d, u * L * Math.min(1, .35 + sp * .65)).addScaledVector(up, Math.sin(ph) * a + v * (q ? .8 : 1)).addScaledVector(side, Math.cos(ph * .8 + 1) * a * .8 + Math.sin(ph + v * 5) * .03);
        c.y -= (1 - Math.min(1, sp)) * u * u * L * .9; p.setXYZ(j * (N + 1) + i, c.x, c.y, c.z);
      }
      p.needsUpdate = true; k.geometry.computeVertexNormals();
    });
  };
  const base = m.pose;
  m.pose = (t, p = {}) => {
    base(t, p); const lk = p.look || [0, 0], bl = p.blink === undefined ? 1 - Math.max(0, 1 - Math.abs((t + .3) % 3.1 - 1.3) * 12) * .95 : p.blink, s = p.wide ? 1 + p.wide * .16 : 1;
    E.forEach((e, i) => {
      const d = i ? 1 : -1, x = d * .33, y = .02, z = Math.sqrt(1 - (x / .98) ** 2 - (y / .84) ** 2) * .86;
      e.position.set(x, y, z - .012); e.rotation.y = d * .34; e.scale.set(s, Math.max(.06, bl) * s, 1);
      m.pup[i].position.x = lk[0] * .05; m.pup[i].position.y = lk[1] * .06; m.pup[i].children[0].scale.set(.148, .172, 1);
      const b = m.brows[i], br = p.brow || 0; b.position.set(x * 1.02, y + br * .1 + (s - 1) * .4, z - .03 - br * .03); b.rotation.set(-.35, d * .34, d * (p.worry || 0) * -.35);
    });
    m.scarf(t, p.wind || [.15, -.1, -.35], p.scarf || 1.7, p.flap ?? 1); iris.uniforms.g.value = p.eyeGlow || 0;
  };
  m.pose(0); heroLayer(m); return m;
}

// 답을 묻는 편지: 스스로 빛난다
export function spark() {
  const paper = new T.MeshPhysicalMaterial({ color: '#fff0cf', roughness: .6, emissive: '#ffb347', emissiveIntensity: .55 }), g = letter(), q = text3('?', .3, .05, glow('#ff8a2a', 5));
  g.children[0].material = g.children[1].material = paper; g.children[2].visible = false; q.position.set(0, -.03, .06);
  const wg = new T.MeshBasicMaterial({ color: new T.Color('#ffc86a').multiplyScalar(2.2), side: 2 });
  const wings = [-1, 1].map(s => { const sh = new T.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(.15, .35, .5, .5, .75, .42); sh.bezierCurveTo(.6, .3, .62, .2, .5, .14); sh.bezierCurveTo(.42, .02, .2, -.05, 0, -.1); const p = group(new T.Mesh(new T.ShapeGeometry(sh, 10), wg)); p.position.set(s * .33, .05, 0); p.scale.x = s; return p; });
  const li = new T.PointLight('#ffa640', 14, 14, 1.8), r = group(g, q, wings, li); r.traverse(m => { m.castShadow = false; }); r.light = li;
  r.fly = (t, k = 1) => { wings.forEach((w, i) => { w.rotation.y = (i ? 1 : -1) * (Math.sin(t * 26) * .85 * k + .2); }); q.rotation.y = Math.sin(t * 3) * .25; }; return r;
}

// 빛 부스러기: 지나간 자리를 따라 흩날린다
const dot = new T.IcosahedronGeometry(1, 1), tc = new T.Color();
// 초점에서 벗어난 알갱이는 그만큼 크고 옅게: 겹쳐 그린 자국이 점무늬로 보이지 않게 한다
const blob = (st, I, i, o, s) => { const d = o.position.distanceTo(st.camera.position), c = st.ap * Math.abs(d - st.focus) / st.focus * .5, r = Math.hypot(s, c); o.scale.setScalar(r); o.updateMatrix(); I.setMatrixAt(i, o.matrix); I.setColorAt(i, tc.setScalar(Math.max(.05, Math.min(1, (s / r) ** 2 * 1.6)))); };
const done = I => { I.instanceMatrix.needsUpdate = true; I.instanceColor.needsUpdate = true; };
export function trail(st, path, n = 150, life = 1.3, c = '#ffb24d', size = .035, sp = .7) {
  const I = new T.InstancedMesh(dot, glow(c, 7), n), o = new T.Object3D(); I.frustumCulled = false; st.add(I);
  return t => { for (let i = 0; i < n; i++) { const x = t / life + i / n, k = ((x % 1) + 1) % 1, s = i * 3.7 + Math.floor(x) * 17.3, p = path(t - k * life); o.position.set(p[0] + (rnd(s) - .5) * sp * (.3 + k), p[1] + (rnd(s + 1) - .5) * sp * (.3 + k) - k * k * .5, p[2] + (rnd(s + 2) - .5) * sp * (.3 + k)); blob(st, I, i, o, size * (1 - k) * (.4 + rnd(s + 4)) + 1e-4); } done(I); };
}
// 공기 속 먼지와 반딧불
export function dust(st, n, [w, h, d], at, c = '#ffd9a0', k = 1.6, size = .018, v = .25) {
  const I = new T.InstancedMesh(dot, glow(c, k), n), o = new T.Object3D(), f = a => ((a % 1) + 1) % 1; I.frustumCulled = false; st.add(I);
  return t => { for (let i = 0; i < n; i++) { o.position.set(at[0] + (f(rnd(i) + t * .013 * (rnd(i + 5) - .5)) - .5) * w + Math.sin(t * .7 + i) * .15, at[1] + f(rnd(i + 1) + t * .03 * v * (rnd(i + 6) + .3)) * h, at[2] + (rnd(i + 2) - .5) * d + Math.cos(t * .5 + i) * .15); blob(st, I, i, o, size * (.4 + rnd(i + 3) * 1.3) * (.65 + .35 * Math.sin(t * 2.4 + i * 2)) + 1e-4); } done(I); };
}
// 빛줄기
export function beam(a, b, r0, r1, c, k = .5) {
  const A = V(...a), B = V(...b), L = A.distanceTo(B), m = new T.Mesh(new T.CylinderGeometry(r0, r1, L, 40, 1, true), new T.ShaderMaterial({
    transparent: true, depthWrite: false, side: 2, blending: T.AdditiveBlending, uniforms: { c: { value: new T.Color(c) }, k: { value: k }, N: { value: noise3 } },
    vertexShader: 'varying vec3 n,e,w;varying vec2 u;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;e=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'precision highp sampler3D;varying vec3 n,e,w;varying vec2 u;uniform vec3 c;uniform float k;uniform sampler3D N;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),2.2);float a=smoothstep(0.,.25,u.y)*smoothstep(1.,.9,u.y)*(.25+u.y*.75);float s=.55+.9*texture(N,w*.07).r;gl_FragColor=vec4(c*k*f*a*s,1.);}' }));
  m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), A.clone().sub(B).normalize()); m.frustumCulled = false; m.renderOrder = 5; return m;
}

// 입체 글자
let G; export const loadGlyphs = async () => { G = await (await fetch('/film/glyphs.json')).json(); };
const cache = {};
export function text3(s, size, depth, material, bevel = .035) {
  const k = size / G.em, e = G.em, r = new T.Group(); let x = 0;
  const all = [...s].map(c => {
    const [w, d] = G.g[c], g = new T.Group();
    if (d) {
      const key = c + '|' + depth / size + '|' + bevel; let ge = cache[key];
      if (!ge) { const sh = SVGLoader.createShapes(new SVGLoader().parse(`<svg><path d="${d}"/></svg>`).paths[0]); ge = cache[key] = new T.ExtrudeGeometry(sh, { depth: depth / size * e, bevelEnabled: true, bevelThickness: bevel * e, bevelSize: bevel * .72 * e, bevelOffset: -bevel * .2 * e, bevelSegments: 6, curveSegments: 10 }); ge.translate(-w / 2, -e * .38, -depth / size * e / 2); }
      const m = new T.Mesh(ge, material); m.scale.setScalar(k); m.castShadow = m.receiveShadow = true; g.add(m);
    }
    g.position.x = (x + w / 2) * k; x += w; r.add(g); return g;
  });
  all.forEach(g => { g.position.x -= x * k / 2; g.userData.x = g.position.x; }); r.width = x * k; r.ch = all; return r;
}

// 떠 있는 섬
export function island(kind, i, o = {}) {
  const g = new T.IcosahedronGeometry(1, 24), p = g.attributes.position, c = new Float32Array(p.count * 3), v = V(), col = new T.Color(), A = new T.Color(o.rock || '#6f5a73'), B = new T.Color('#3d3252'), g1 = new T.Color('#7fb158'), g2 = new T.Color('#a9c96a');
  const n = (x, y, z) => Math.sin(x * 3.1 + i) * Math.cos(z * 2.7 + i * 2) + .5 * Math.sin(x * 7.3 + y * 5) * Math.cos(z * 6.1 + y * 3 + i) + .28 * Math.sin(x * 15 + z * 13 + y * 11);
  for (let q = 0; q < p.count; q++) {
    v.fromBufferAttribute(p, q); const a = n(v.x, v.y, v.z), top = v.y > -.02;
    if (v.y < 0) { const d = -v.y, s = 1 - d * .72 + a * .11 * (1 - d * .3); v.x *= s; v.z *= s; v.y = -d * (1.35 + a * .28) - (1 - Math.min(1, Math.hypot(v.x, v.z))) * d * .7; } else { v.y *= .1; const s = 1 + a * .06; v.x *= s; v.z *= s; }
    p.setXYZ(q, v.x, v.y, v.z); if (top) col.copy(g1).lerp(g2, cl(a * .5 + .3)); else col.copy(A).lerp(B, cl(-v.y * .7 + a * .18)); c.set([col.r, col.g, col.b], q * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3)); g.computeVertexNormals();
  const R = o.r || 3.4, rock = new T.Mesh(g, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .92 })); rock.scale.setScalar(R); rock.castShadow = rock.receiveShadow = true;
  const r = group(rock), h = HOUSE[kind](); h.position.y = R * .09; h.rotation.y = o.ry || 0; r.add(h);
  for (let q = 0; q < 9; q++) { const a = q * 2.4 + i, d = R * (.62 + rnd(q + i * 9) * .24); if (Math.sin(a) > .35 && Math.abs(Math.cos(a)) < .8) continue; const tr = tree(q + i, .72); tr.position.set(Math.cos(a) * d, R * .05, Math.sin(a) * d); r.add(tr); }
  const gg = new T.ConeGeometry(.03, .22, 4); gg.translate(0, .1, 0);
  r.add(scatter(gg, mat('#93c468'), 420, (o, q) => { const a = rnd(q + i) * 6.28, d = Math.sqrt(rnd(q * 3 + i)) * R * .92; o.position.set(Math.cos(a) * d, R * .1 * Math.sqrt(Math.max(0, 1 - (d / R) ** 2)), Math.sin(a) * d); o.scale.setScalar(.7 + rnd(q) * .9); }));
  return r;
}
