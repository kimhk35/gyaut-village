// 그리는 장치: 한 장을 여러 번(시간·렌즈·빛의 자리를 조금씩 옮겨 가며) 그려 겹친다.
// 그래서 움직임 번짐, 초점 흐림, 부드러운 그림자가 모두 진짜 카메라처럼 나온다.
import * as T from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
export const W = 1920, H = 1080, FPS = 30;
export const R = new T.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }); R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.NoToneMapping; R.outputColorSpace = T.SRGBColorSpace; R.autoClear = true; R.setClearColor(0, 1);
const V = (...a) => new T.Vector3(...a), HF = T.HalfFloatType, FL = T.FloatType;
const RT = (w, h, type = HF, o = {}) => new T.WebGLRenderTarget(w, h, { type, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, ...o });
const main = RT(W, H, HF, { depthBuffer: true, depthTexture: new T.DepthTexture(W, H, T.UnsignedIntType) }), acc = RT(W, H, FL), rtM = RT(W, H, T.UnsignedByteType, { depthBuffer: true }), accM = RT(W, H, HF);

// 구름 무늬: 이어 붙는 3차원 뭉게 무늬
const noise3 = (() => { const N = 64, a = new Uint8Array(N ** 3 * 4), h = (x, y, z, s) => { const q = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s * 19.3) * 43758.5453; return q - Math.floor(q); };
  const wor = c => { const P = []; for (let i = 0; i < c ** 3; i++) { const x = i % c, y = (i / c | 0) % c, z = i / c / c | 0; P.push([h(x, y, z, c), h(x, y, z, c + 50), h(x, y, z, c + 90)]); } return (u, v, w) => { const X = u * c, Y = v * c, Z = w * c, x = Math.floor(X), y = Math.floor(Y), z = Math.floor(Z); let m = 9; for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const p = P[((x + i + c) % c) + ((y + j + c) % c) * c + ((z + k + c) % c) * c * c], dx = x + i + p[0] - X, dy = y + j + p[1] - Y, dz = z + k + p[2] - Z; m = Math.min(m, dx * dx + dy * dy + dz * dz); } return Math.max(0, 1 - Math.sqrt(m)); }; };
  const w4 = wor(4), w8 = wor(8), w16 = wor(16); let o = 0; for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N, v = y / N, w = z / N, a4 = w4(u, v, w), a8 = w8(u, v, w), a16 = w16(u, v, w); a[o++] = 255 * Math.min(1, a4 * .65 + a8 * .25 + a16 * .1); a[o++] = 255 * Math.min(1, a8 * .65 + a16 * .35); a[o++] = 255 * a16; a[o++] = 255; }
  const t = new T.Data3DTexture(a, N, N, N); t.format = T.RGBAFormat; t.minFilter = t.magFilter = T.LinearFilter; t.wrapS = t.wrapT = t.wrapR = T.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t; })();

const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fsq = (fs, un, o = {}) => { const m = new T.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: Object.fromEntries(Object.entries(un).map(([k, v]) => [k, { value: v }])), depthTest: false, depthWrite: false, ...o }), q = new FullScreenQuad(m); return { m, u: m.uniforms, to(rt, clear = true) { R.setRenderTarget(rt); const ac = R.autoClear; R.autoClear = clear; q.render(R); R.autoClear = ac; } }; };
const add = { transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendEquation: T.AddEquation, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor };
const air = fsq(`precision highp sampler3D;varying vec2 u;uniform sampler2D tC,tD;uniform sampler3D N;uniform mat4 iv;uniform vec3 ro,sd,sc,fc,cl,cs;uniform vec4 fg,ck,pt;uniform float T_,sj,w,cd;
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float D(vec3 p){vec2 q=p.xz*ck.z;float b=texture(N,vec3(q*.31,.3+T_*.003)).r,b2=texture(N,vec3(q*1.1+T_*.004,.71)).r;float top=ck.x+ck.y*(smoothstep(.28,.78,b)*1.25+b2*.55-.45);float e=texture(N,p*ck.z*2.7+vec3(T_*.006,0,0)).r,e2=texture(N,p*ck.z*8.).g;return clamp((top-p.y)/(ck.y*.55)-(1.-e)*.62-(1.-e2)*.24+.12,0.,1.);}
void main(){vec3 c=min(texture2D(tC,u).rgb,vec3(24.));float d=texture2D(tD,u).r;vec4 a=iv*vec4(u*2.-1.,d*2.-1.,1.);vec3 P=a.xyz/a.w,rd=P-ro;float L=length(rd);rd/=L;bool bg=d>.99999;
 if(pt.w>0.&&!bg){float r=length(P-pt.xyz)+(texture(N,P*.11).r-.5)*3.;float k=smoothstep(pt.w,pt.w-.9,r);float g=dot(c,vec3(.3,.55,.15));vec3 pa=vec3(.95,.93,.9)*(.16+g*.95);float ed=smoothstep(.9,0.,abs(r-pt.w+.4));c=mix(pa,c,k)+ed*vec3(1.,.62,.22)*.55;}
 float s=max(0.,dot(rd,sd));
 if(fg.x>0.){float l=bg?fg.z:min(L,fg.z);float y0=ro.y-fg.w,dy=rd.y*fg.y;float I=abs(dy)<1e-4?l*exp(-y0*fg.y):exp(-y0*fg.y)*(1.-exp(-l*dy))/dy;float f=1.-exp(-fg.x*max(0.,I));c=mix(c,fc+sc*pow(s,7.)*.35,f);}
 if(cd>0.){float ym=ck.x+ck.y*1.5,t0=0.,t1=min(L,260.);if(bg)t1=260.;bool go=true;if(ro.y>ym){if(rd.y>-.0005)go=false;else t0=(ym-ro.y)/rd.y;}else if(rd.y>0.)t1=min(t1,(ym-ro.y)/rd.y);
  if(go&&t0<t1){float j=fract(h1(gl_FragCoord.xy)+sj),tr=1.;vec3 o=vec3(0.);float pv=t0;const int S=34;float ph=.55+1.9*pow(s,10.)+.6*pow(s,2.);
   for(int i=0;i<S;i++){float t=t0+(t1-t0)*pow((float(i)+j)/float(S),1.9);float dt=max(.02,(t1-t0)*(pow((float(i)+1.)/float(S),1.9)-pow(float(i)/float(S),1.9)));vec3 p=ro+rd*t;float q=D(p);
    if(q>.003){float m=0.;float st=ck.y*.16;for(int k=1;k<5;k++)m+=D(p+sd*st*float(k)*float(k)*.55);float li=exp(-m*1.15)+.22*exp(-m*.3);float hy=clamp((p.y-ck.x+ck.y*.5)/(ck.y*1.6),0.,1.);vec3 e=sc*cl*li*ph*(1.-.55*exp(-q*5.))+cs*(.3+.9*hy);float fa=exp(-t*fg.x*.18);e=mix(fc+sc*pow(s,7.)*.35,e,fa);float al=1.-exp(-q*cd*dt);o+=tr*al*e;tr*=1.-al;if(tr<.01)break;}}
   c=c*tr+o;}}
 gl_FragColor=vec4(min(c,vec3(24.))*w,w);}`, { tC: main.texture, tD: main.depthTexture, N: noise3, iv: new T.Matrix4(), ro: V(), sd: V(0, 1, 0), sc: new T.Color(), fc: new T.Color(), cl: new T.Color(), cs: new T.Color(), fg: new T.Vector4(), ck: new T.Vector4(), pt: new T.Vector4(), T_: 0, sj: 0, w: 1, cd: 0 }, add);
const cpy = fsq('varying vec2 u;uniform sampler2D t;uniform float w;void main(){gl_FragColor=texture2D(t,u)*w;}', { t: null, w: 1 }, add);
// 빛 번짐
const LV = 7, dn = [], up = []; for (let i = 0; i < LV; i++) { const w = W >> (i + 1), h = H >> (i + 1); dn.push(RT(w, h)); up.push(RT(w, h)); } const st1 = RT(W >> 3, H >> 3), st2 = RT(W >> 3, H >> 3);
const down = fsq('varying vec2 u;uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 c=vec3(0.);for(int i=-1;i<3;i++)for(int j=-1;j<3;j++){vec3 q=texture2D(t,u+(vec2(i,j)-.5)*p).rgb;c+=q;}c/=16.;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(k,k*2.4,l);}gl_FragColor=vec4(c,1.);}', { t: null, p: new T.Vector2(), k: 0 });
const upx = fsq('varying vec2 u;uniform sampler2D t,b;uniform vec2 p;void main(){vec3 c=vec3(0.);float s=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){float w=(2.-abs(float(i)))*(2.-abs(float(j)));c+=texture2D(b,u+vec2(i,j)*p).rgb*w;s+=w;}gl_FragColor=vec4(texture2D(t,u).rgb+c/s*.92,1.);}', { t: null, b: null, p: new T.Vector2() });
const strk = fsq('varying vec2 u;uniform sampler2D t;uniform float p;void main(){vec3 c=vec3(0.);float s=0.;for(int i=-14;i<15;i++){float w=exp(-abs(float(i))*.16);c+=texture2D(t,u+vec2(float(i)*p,0.)).rgb*w;s+=w;}gl_FragColor=vec4(c/s,1.);}', { t: null, p: 0 });
const fin = fsq(`varying vec2 u;uniform sampler2D t,b,s,m;uniform float e,bl,sk,T_,sat,vg,bar,fd,ab;uniform vec3 fcol,lift,tint;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23))+T_*7.1)*43758.5);}
vec3 A(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),z=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(z*x,0.,1.);}
void main(){vec2 c=u-.5;float r=dot(c,c);vec2 o=c*r*ab;vec3 k=vec3(texture2D(t,u+o).r,texture2D(t,u).g,texture2D(t,u-o).b);k+=texture2D(b,u).rgb*bl+texture2D(s,u).rgb*sk*vec3(.75,.85,1.15);k*=e*tint;k*=1.-r*vg;k=A(k*1.55);float l=dot(k,vec3(.3,.59,.11));k=mix(vec3(l),k,sat);k+=lift*(1.-l)*(1.-l);k=mix(k,fcol,fd);k=pow(clamp(k,0.,1.),vec3(1./2.2));k+=(h(gl_FragCoord.xy)-.5)*.022*(1.-l*.6);float B=step(u.y,bar)+step(1.-bar,u.y);k*=1.-B*(1.-texture2D(m,u).r);gl_FragColor=vec4(k,1.);}`, { t: acc.texture, b: up[0].texture, s: st2.texture, m: accM.texture, e: 1, bl: .06, sk: .05, T_: 0, sat: 1.15, vg: .9, bar: .128, fd: 0, ab: .012, fcol: new T.Color(0), lift: new T.Color(0), tint: new T.Color(1, 1, 1) });

const hal = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
export const SKYF = `vec3 skyc(vec3 p,float t){float y=p.y;vec3 k=mix(lo,mi,smoothstep(-.02,.28,y));k=mix(k,to,smoothstep(.2,.8,y));k=mix(k,lo*.6,smoothstep(0.,-.5,y));float s=max(0.,dot(p,sd));k+=sc*(pow(s,900.)*sg*14.+pow(s,60.)*.5*sg+pow(s,6.)*.22*sg);return k;}`;
export function sky(o) {
  const q = c => new T.Color(c), un = { to: { value: q(o.top) }, mi: { value: q(o.mid) }, lo: { value: q(o.low) }, sd: { value: o.sun.clone().normalize() }, sc: { value: q(o.sunC) }, sg: { value: o.disk ?? 1 }, st: { value: o.stars || 0 }, t: { value: 0 }, N: { value: noise3 }, ci: { value: o.cirrus ?? .4 } };
  const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: un, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.9999999;}',
    fragmentShader: `precision highp sampler3D;varying vec3 p;uniform vec3 to,mi,lo,sd,sc;uniform float sg,st,t,ci;uniform sampler3D N;${SKYF}float h(vec3 v){return fract(sin(dot(v,vec3(41.3,289.1,97.7)))*43758.5);}
    void main(){vec3 d=normalize(p);vec3 k=skyc(d,t);if(ci>0.&&d.y>.02){vec2 q=d.xz/(d.y+.18);float a=texture(N,vec3(q.x*.06+t*.002,q.y*.22,.2)).r,b=texture(N,vec3(q.x*.17,q.y*.6+t*.003,.6)).g;float c=smoothstep(.42,.85,a*.7+b*.4)*smoothstep(.02,.2,d.y);k=mix(k,k*1.15+sc*.22*(.35+pow(max(0.,dot(d,sd)),3.)),c*ci);}
    if(st>0.){vec3 g=d*150.;vec3 i=floor(g);float r=h(i);vec3 c=i+.5+(vec3(h(i+3.),h(i+7.),h(i+11.))-.5)*.6;float a=smoothstep(.36,.0,length(g-c))*step(.975,r);k+=a*st*(.5+1.5*fract(r*77.))*(.75+.25*sin(t*3.+r*900.))*mix(vec3(.7,.85,1.3),vec3(1.3,1.,.7),fract(r*31.))*smoothstep(-.05,.3,d.y);}gl_FragColor=vec4(k,1.);}` });
  const s = new T.Mesh(new T.SphereGeometry(300, 48, 32), m); s.frustumCulled = false; s.renderOrder = -10; s.castShadow = false; s.userData.t = un.t; return s;
}
const pm = new T.PMREMGenerator(R);
export function stage(o) {
  o = { top: '#20386b', mid: '#5f6fa8', low: '#f2b98a', sun: [.3, .25, -1], sunC: '#ffd09a', sunI: 3, domeC: '#9db4e8', domeI: 1.2, env: .6, size: 10, ex: 1, ...o }; const sun = V(...o.sun).normalize(), scene = new T.Scene(), S = sky({ ...o, sun }), camera = new T.PerspectiveCamera(30, W / H, .1, 600); scene.add(S);
  const es = new T.Scene(), S2 = sky({ ...o, sun, stars: 0, disk: .25 }); es.add(S2); (o.soft || [[0, 1, .4, '#fff2dc', 5, 40], [-1, .5, .6, o.sunC, 4, 30]]).forEach(([x, y, z, c, k, s]) => { const m = new T.Mesh(new T.PlaneGeometry(s, s * .5), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: 2 })); m.position.set(x, y, z).normalize().multiplyScalar(60); m.lookAt(0, 0, 0); es.add(m); }); scene.environment = pm.fromScene(es, 0, .1, 400).texture; scene.environmentIntensity = o.env;
  const lamp = (c, i, r) => { const l = new T.DirectionalLight(c, i); l.castShadow = i > 0; l.shadow.mapSize.set(r, r); Object.assign(l.shadow.camera, { near: 1, far: 120 }); l.shadow.bias = -.0006; l.shadow.normalBias = .035; l.shadow.radius = 2; scene.add(l, l.target); return l; };
  const key = lamp(o.sunC, o.sunI, 2048), dome = lamp(o.domeC, o.domeI, 1024), at = V(), st = { scene, camera, key, dome, at, o, size: o.size, keyDir: o.key ? V(...o.key).normalize() : sun.clone(), soft: o.soften ?? .06, focus: 10, ap: .06, ex: o.ex, pt: new T.Vector4(0, 0, 0, 0), fd: 0, fcol: '#000', bl: o.bl ?? .07, sk: o.sk ?? .05, sat: o.sat ?? 1.15, bar: .128, sunDir: sun, skyT: S.userData.t };
  st.add = (...k) => { scene.add(...k.flat()); return k[0]; }; st.cam = (p, l, c = {}) => { camera.position.set(...p); camera.up.set(Math.sin(c.roll || 0), Math.cos(c.roll || 0), 0); camera.lookAt(...l); if (c.fov && c.fov !== camera.fov) camera.fov = c.fov; st.focus = c.focus ?? camera.position.distanceTo(V(...l)); st.ap = c.ap ?? .05; }; return st;
}
const white = new T.MeshBasicMaterial({ color: '#fff' }), dir = V(), rt = V(), upv = V(), fw = V(), fp = V();
export function shoot(at, t, SUB) { // at(t) → 그 순간의 장면
  const sh = .5 / FPS; R.setRenderTarget(acc); R.setClearColor(0, 0); R.clear(); R.setRenderTarget(accM); R.clear(); let st, brk = false;
  const st0 = at(t);
  for (let i = 0; i < SUB; i++) {
    const a = hal(i + 1, 2), b = hal(i + 1, 3), c = hal(i + 1, 5), d = hal(i + 1, 7), e = hal(i + 1, 11), ts = t + (SUB > 1 ? (i + .5) / SUB * sh : 0); st = st0; st.update(ts); st.skyT.value = ts; const o = st.o, cam = st.camera;
    // 렌즈: 초점은 그대로 두고 눈 자리만 옮긴다
    cam.updateMatrixWorld(); cam.matrixWorld.extractBasis(rt, upv, fw); fp.copy(cam.position).addScaledVector(fw, -st.focus); const r = Math.sqrt(a) * st.ap, th = b * 6.2832; if (SUB > 1) { cam.position.addScaledVector(rt, Math.cos(th) * r).addScaledVector(upv, Math.sin(th) * r); cam.up.copy(upv); cam.lookAt(fp); } cam.setViewOffset(W, H, c - .5, d - .5, W, H); cam.updateMatrixWorld();
    // 해는 살짝 흔들고, 하늘빛은 사방에서 온다
    const q = st.size, ph = d * 6.2832, sr = Math.sqrt(e) * st.soft; dir.copy(st.keyDir).add(fw.set(Math.cos(ph) * sr, Math.sin(ph * 1.7) * sr, Math.sin(ph) * sr)).normalize(); st.key.position.copy(st.at).addScaledVector(dir, 55); st.key.target.position.copy(st.at); const cz = Math.sqrt(1 - e * .92), sz = Math.sqrt(e * .92), p2 = c * 6.2832; st.dome.position.set(Math.cos(p2) * sz, cz, Math.sin(p2) * sz).multiplyScalar(55).add(st.at); st.dome.target.position.copy(st.at); [st.key, st.dome].forEach(l => { const s = l.shadow.camera; if (s.right !== q) { s.left = s.bottom = -q; s.right = s.top = q; s.updateProjectionMatrix(); } });
    R.setClearColor(0, 1); R.setRenderTarget(main); R.clear(); R.render(st.scene, cam);
    const u = air.u; u.iv.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); u.ro.value.copy(cam.position); u.sd.value.copy(st.sunDir); u.sc.value.set(o.sunC); const f = o.fog || {}; u.fc.value.set(f.c || '#000'); u.fg.value.set(f.d || 0, f.h ?? .05, f.max ?? 120, f.y ?? 0); const k = o.cloud; u.cd.value = k ? k.d ?? 1.1 : 0; if (k) { u.ck.value.set(k.y, k.a, k.s, 0); u.cl.value.set(k.lit || '#fff').multiplyScalar(k.li ?? 1.5); u.cs.value.set(k.shade || '#556'); } u.pt.value.copy(st.pt); u.T_.value = ts; u.sj.value = hal(i + 1, 2); u.w.value = 1 / SUB; air.to(acc, false);
    if (st.hero && st.brk) { brk = true; cam.layers.set(1); st.scene.overrideMaterial = white; const sm = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; R.setClearColor(0, 0); R.setRenderTarget(rtM); R.clear(); R.render(st.scene, cam); R.shadowMap.autoUpdate = sm; st.scene.overrideMaterial = null; cam.layers.set(0); cpy.u.t.value = rtM.texture; cpy.u.w.value = 1 / SUB; cpy.to(accM, false); }
  }
  let src = acc.texture; dn.forEach((d, i) => { down.u.t.value = src; down.u.p.value.set(1 / (W >> i), 1 / (H >> i)); down.u.k.value = i ? 0 : .42; down.to(d); src = d.texture; });
  for (let i = LV - 1; i >= 0; i--) { upx.u.t.value = dn[i].texture; upx.u.b.value = i === LV - 1 ? dn[i].texture : up[i + 1].texture; upx.u.p.value.set(1 / (W >> (i + 2)), 1 / (H >> (i + 2))); upx.to(up[i]); }
  strk.u.t.value = dn[2].texture; strk.u.p.value = 5 / W; strk.to(st1); strk.u.t.value = st1.texture; strk.u.p.value = 60 / W; strk.to(st2);
  const u = fin.u; u.e.value = st.ex; u.bl.value = st.bl; u.sk.value = st.sk; u.T_.value = t % 10; u.sat.value = st.sat; u.bar.value = st.bar; u.fd.value = st.fd; u.fcol.value.set(st.fcol); u.lift.value.set(st.o.lift || '#000'); fin.to(null);
}
export const heroLayer = o => o.traverse(m => m.layers.enable(1));
export { noise3 };
