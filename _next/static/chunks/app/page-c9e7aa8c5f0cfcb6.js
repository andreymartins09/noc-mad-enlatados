(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[974],{703:(e,a,s)=>{Promise.resolve().then(s.bind(s,1175)),Promise.resolve().then(s.bind(s,9091)),Promise.resolve().then(s.t.bind(s,8137,23))},1175:(e,a,s)=>{"use strict";s.d(a,{default:()=>u});var r=s(4746),i=s(8137),t=s.n(i),l=s(1954),o=s(6642),n=s(3717),c=s(6669),d=s(9573);function u({product:e,variant:a="grid"}){let[s,i]=(0,l.useState)(null),[m,h]=(0,l.useState)(!1),p=(0,d._$)(e=>e.open),v=e.compareAt?(0,o.N9)(e.price,e.compareAt):0,f=s??(m&&e.colorwayBack?"back":"front");return(0,r.jsxs)("article",{className:`pcard pcard--${a}${!e.available?" is-sold":""}`,onMouseEnter:()=>h(!0),onMouseLeave:()=>{h(!1),i(null)},children:[(0,r.jsxs)(t(),{href:`/produto/${e.slug}`,className:"pcard__media","data-side":f,"data-cursor":"ver pe\xe7a","aria-label":`${e.name} — ${(0,o.y7)(e.price)}`,children:[(0,r.jsx)("div",{className:"pcard__art pcard__art--front",children:(0,r.jsx)(c.A,{kind:e.kind,print:e.print,seed:e.slug,palette:e.colorway,id:`card-${e.id}`,variant:"front"})}),e.colorwayBack&&(0,r.jsx)("div",{className:"pcard__art pcard__art--back","aria-hidden":"true",children:(0,r.jsx)(c.A,{kind:e.kind,print:e.print,seed:e.slug,palette:e.colorwayBack,id:`card-${e.id}`,variant:"back"})}),(0,r.jsxs)("div",{className:"pcard__tags",children:[v>0&&(0,r.jsxs)("span",{className:"pcard__tag pcard__tag--sale",children:["−",v,"%"]}),!e.available&&(0,r.jsx)("span",{className:"pcard__tag",children:"Esgotado"})]}),(0,r.jsxs)("div",{className:"pcard__sideToggle",role:"group","aria-label":"Alternar fotos",children:[(0,r.jsx)("button",{type:"button",className:`pcard__sideBtn${"front"===f?" is-on":""}`,onMouseEnter:()=>i("front"),onFocus:()=>i("front"),onClick:e=>{e.preventDefault(),i("front")},"aria-label":"Ver foto 1","aria-pressed":"front"===f,children:"Foto 1"}),e.colorwayBack&&(0,r.jsx)("button",{type:"button",className:`pcard__sideBtn${"back"===f?" is-on":""}`,onMouseEnter:()=>i("back"),onFocus:()=>i("back"),onClick:e=>{e.preventDefault(),i("back")},"aria-label":"Ver foto 2","aria-pressed":"back"===f,children:"Foto 2"})]})]}),(0,r.jsxs)("div",{className:"pcard__info",children:[(0,r.jsxs)("div",{className:"pcard__row",children:[(0,r.jsx)("p",{className:"pcard__cat label",children:(0,n.Jm)(e.category)}),(0,r.jsxs)("p",{className:"pcard__price tabular",children:[e.compareAt&&(0,r.jsx)("s",{className:"pcard__was",children:(0,o.y7)(e.compareAt)}),(0,o.y7)(e.price)]})]}),(0,r.jsx)("h3",{className:"pcard__name",children:(0,r.jsx)(t(),{href:`/produto/${e.slug}`,children:e.name})}),(0,r.jsx)("p",{className:"pcard__color",children:e.colorway.name}),(0,r.jsx)("button",{type:"button",className:"pcard__quick",disabled:!e.available,onClick:()=>{if(!e.available)return;let a=e.sizes[Math.floor(e.sizes.length/2)]??e.sizes[0];d._$.getState().add({slug:e.slug,size:a})&&p()},"aria-label":e.available?`Adicionar ${e.name} ao carrinho no tamanho padr\xe3o`:`${e.name} esgotado`,children:e.available?"Adi\xe7\xe3o r\xe1pida":"Indispon\xedvel"})]})]})}},3717:(e,a,s)=>{"use strict";s.d(a,{Jm:()=>i,LZ:()=>r});let r=[{slug:"camisetas",label:"Camisetas",short:"Camisetas"},{slug:"baby-tee",label:"Baby Tees",short:"Baby Tee"},{slug:"camisas",label:"Camisas",short:"Camisas"},{slug:"moletons",label:"Parte de cima",short:"Parte de cima"},{slug:"calcas",label:"Cal\xe7as",short:"Cal\xe7as"},{slug:"bermudas",label:"Bermudas",short:"Bermudas"},{slug:"jerseys",label:"Jerseys",short:"Jerseys"},{slug:"bolsas",label:"Bolsas",short:"Bolsas"},{slug:"acessorios",label:"Acess\xf3rios",short:"Acess\xf3rios"}],i=e=>r.find(a=>a.slug===e)?.label??e},9091:(e,a,s)=>{"use strict";s.d(a,{default:()=>h});var r=s(4746),i=s(8137),t=s.n(i),l=s(1954),o=s(6202),n=s(8465);let c=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,d=`
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2  uMouse;      // -1 .. 1
  uniform vec2  uRes;
  uniform float uScroll;     // 0 .. 1
  uniform float uIntensity;  // 0 .. 1 (reduzido em dispositivos fracos)
  uniform vec3  uPaper;
  uniform vec3  uInk;
  uniform vec3  uBlue;
  uniform vec3  uPink;
  uniform vec3  uOrange;

  /* ---------- ru\xeddo ---------- */
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p *= 2.07;
      a *= 0.5;
    }
    return v;
  }

  /* ---------- composi\xe7\xe3o multiplicativa (papel \xd7 tinta) ---------- */
  vec3 mul(vec3 base, vec3 ink, float a) {
    return mix(base, base * ink, clamp(a, 0.0, 1.0));
  }

  void main() {
    vec2 uv = vUv;
    vec2 asp = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
    vec2 p = (uv - 0.5) * asp;

    vec2 mouse = uMouse * asp * 0.5;

    /* dist\xe2ncia ao ponteiro -> ondula\xe7\xe3o local */
    float dM = length(p - mouse);
    float ripple = smoothstep(0.75, 0.0, dM) * uIntensity;

    /* campo de fluxo org\xe2nico */
    vec2 flow = p * (1.35 + uScroll * 0.55);
    float n1 = fbm(flow + vec2(uTime * 0.045, -uTime * 0.032));
    float n2 = fbm(flow * 1.8 + n1 * 1.6 - vec2(uTime * 0.03, 0.0));

    /* deforma\xe7\xe3o: ru\xeddo + ondula\xe7\xe3o do ponteiro */
    vec2 warp = vec2(n1 - 0.5, n2 - 0.5) * (0.085 + ripple * 0.18);
    vec2 wuv = uv + warp;

    /* zoom pelo scroll, mantendo o centro */
    float zoom = 1.0 + uScroll * 0.42;
    vec2 zp = (wuv - 0.5) / zoom + 0.5;

    vec3 col = uPaper;

    /* ---------- base: lavagem de cor ---------- */
    float washA = smoothstep(0.30, 0.95, n1 + uScroll * 0.15);
    col = mul(col, mix(uPink, uBlue, smoothstep(0.35, 0.8, n2)), washA * 0.30);

    /* ---------- an\xe9is conc\xeantricos (desregistrados) ---------- */
    vec2 cCenter = vec2(0.5) + vec2(
      (uMouse.x * 0.055),
      (uMouse.y * 0.045) - uScroll * 0.06
    );
    vec2 cp = (zp - cCenter) * asp;
    cp += vec2(n1 - 0.5, n2 - 0.5) * 0.10;

    float ang = atan(cp.y, cp.x);
    float rad = length(cp);
    float wobble = sin(ang * 5.0 + uTime * 0.35 + n2 * 3.0) * 0.022;
    float ringsA = sin((rad + wobble) * 138.0 - uTime * 0.55);
    float ringsB = sin((rad + wobble) * 138.0 - uTime * 0.55 + 0.035);
    float ringsC = sin((rad + wobble) * 138.0 - uTime * 0.55 + 0.068);

    /* m\xe1scara radial: an\xe9is aparecem longe do centro */
    float ringMask = smoothstep(0.10, 0.55, rad) * (1.0 - smoothstep(0.62, 0.95, rad));
    float ringA = smoothstep(0.55, 0.95, ringsA) * ringMask;
    float ringB = smoothstep(0.55, 0.95, ringsB) * ringMask;
    float ringC = smoothstep(0.55, 0.95, ringsC) * ringMask;

    col = mul(col, uBlue,  ringA * (0.85 * uIntensity));
    col = mul(col, uPink,  ringB * (0.55 * uIntensity));
    col = mul(col, uOrange, ringC * (0.22 * uIntensity));

    /* ---------- meio-tom ---------- */
    vec2 hgrid = zp * uRes / 3.2;
    vec2 cell = fract(hgrid) - 0.5;
    float dens = fbm(zp * 4.2 + vec2(0.0, uScroll * 1.8));
    dens = smoothstep(0.42, 0.86, dens);
    float hr = 0.46 * dens;
    float dots = smoothstep(hr, hr - 0.10, length(cell));
    col = mul(col, uInk, dots * 0.34 * uIntensity);

    /* ---------- bloco tipogr\xe1fico abstrato ---------- */
    float bars = step(0.72, fract(zp.x * 7.0 + n1 * 0.55));
    float barMask = smoothstep(0.16, 0.09, abs(zp.y - 0.5 - (uMouse.y * 0.06)));
    col = mul(col, uInk, bars * barMask * 0.55 * uIntensity);

    /* ---------- granula\xe7\xe3o / fibra de papel ---------- */
    float grain = hash(uv * uRes + fract(uTime) * 61.0);
    col += (grain - 0.5) * 0.035;

    /* ---------- vinheta suave ---------- */
    float vig = smoothstep(1.25, 0.35, length(p));
    col *= mix(0.93, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;function u({className:e}){let a=(0,l.useRef)(null),[s,i]=(0,l.useState)(!1);return((0,l.useEffect)(()=>{let e,s=a.current;if(!s)return;let r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;try{e=new o.JeP({antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{i(!0);return}let t=Math.min(window.devicePixelRatio||1,1.75);e.setPixelRatio(t),e.setClearColor(0xf3efe6,1),s.appendChild(e.domElement),e.domElement.style.width="100%",e.domElement.style.height="100%",e.domElement.style.display="block";let l=new n.Z58,u=new n.qUd(-1,1,1,-1,0,1),m={uTime:{value:0},uMouse:{value:new n.I9Y(0,0)},uRes:{value:new n.I9Y(1,1)},uScroll:{value:0},uIntensity:{value:r?.28:1},uPaper:{value:new n.Q1f(0xf3efe6)},uInk:{value:new n.Q1f(1776152)},uBlue:{value:new n.Q1f(1184511)},uPink:{value:new n.Q1f(0xff9fb0)},uOrange:{value:new n.Q1f(0xff4d00)}},h=new n.BKk({vertexShader:c,fragmentShader:d,uniforms:m,depthTest:!1,depthWrite:!1}),p=new n.eaF(new n.bdM(2,2),h);l.add(p);let v={x:0,y:0},f={x:0,y:0},x=0,_=0,g=()=>{let a=s.clientWidth,r=s.clientHeight;if(0===a||0===r)return;e.setSize(a,r,!1);let i=e.getDrawingBufferSize(new n.I9Y);m.uRes.value.set(i.x,i.y)},b=new ResizeObserver(g);b.observe(s),g();let w=e=>{v.x=e.clientX/window.innerWidth*2-1,v.y=-(e.clientY/window.innerHeight*2-1)};window.addEventListener("pointermove",w,{passive:!0});let y=()=>{let e=s.getBoundingClientRect(),a=e.height||window.innerHeight;_=Math.min(1,Math.max(0,-e.top/a))};window.addEventListener("scroll",y,{passive:!0}),y();let k=!0,j=new IntersectionObserver(([e])=>{k=e.isIntersecting},{threshold:0});j.observe(s);let N=new n.zD7,E=0,A=!0,M=()=>{if(E=requestAnimationFrame(M),!A)return;let a=Math.min(N.getDelta(),.05);k&&(m.uTime.value+=r?.18*a:a,f.x+=(v.x-f.x)*.055,f.y+=(v.y-f.y)*.055,m.uMouse.value.set(f.x,f.y),x+=(_-x)*.09,m.uScroll.value=x,e.render(l,u))};M();let S=()=>{(A="visible"===document.visibilityState)&&N.getDelta()};return document.addEventListener("visibilitychange",S),()=>{cancelAnimationFrame(E),document.removeEventListener("visibilitychange",S),window.removeEventListener("pointermove",w),window.removeEventListener("scroll",y),j.disconnect(),b.disconnect(),p.geometry.dispose(),h.dispose(),e.dispose(),e.domElement.parentNode===s&&s.removeChild(e.domElement)}},[]),s)?(0,r.jsx)("div",{className:`hero-canvas hero-canvas--fallback ${e??""}`,"aria-hidden":"true"}):(0,r.jsx)("div",{ref:a,className:`hero-canvas ${e??""}`,"aria-hidden":"true"})}let m=["COLE\xc7\xc3O 04 — 2026","ESTAMPARIA ABERTA","PE\xc7AS EM S\xc9RIE CURTA","FEITO NO BRASIL"];function h(){let e=(0,l.useRef)(null),[a,s]=(0,l.useState)(!1),[i,o]=(0,l.useState)(!1);return(0,l.useEffect)(()=>{o(!0);let e=setTimeout(()=>s(!0),60);return()=>clearTimeout(e)},[]),(0,l.useEffect)(()=>{let a=e.current;if(!a||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let s=0,r=0,i=0,t=0,l=0,o=e=>{r=(e.clientX/window.innerWidth-.5)*2,i=(e.clientY/window.innerHeight-.5)*2},n=()=>{t+=(r-t)*.06,l+=(i-l)*.06,a.style.setProperty("--hero-mx",t.toFixed(4)),a.style.setProperty("--hero-my",l.toFixed(4)),s=requestAnimationFrame(n)};return window.addEventListener("pointermove",o,{passive:!0}),s=requestAnimationFrame(n),()=>{window.removeEventListener("pointermove",o),cancelAnimationFrame(s)}},[]),(0,r.jsxs)("section",{ref:e,className:`hero${i&&a?" is-ready":""}`,"aria-labelledby":"hero-title",children:[(0,r.jsx)("div",{className:"hero__canvasWrap","aria-hidden":"true",children:(0,r.jsx)(u,{})}),(0,r.jsx)("div",{className:"hero__gridOverlay","aria-hidden":"true"}),(0,r.jsxs)("div",{className:"hero__content shell",children:[(0,r.jsxs)("div",{className:"hero__topline",children:[(0,r.jsxs)("p",{className:"kicker hero__kicker",children:["NOC \xd7 ",(0,r.jsx)("span",{className:"hero__kickerStrong",children:"MAD ENLATADOS"})," \xb7 CONCEITO"]}),(0,r.jsx)("p",{className:"kicker hero__kicker hero__kicker--right",children:"STREETWEAR INDEPENDENTE \xb7 BRASIL"})]}),(0,r.jsxs)("div",{className:"hero__titleBlock",children:[(0,r.jsxs)("p",{className:"hero__eyebrow",children:[(0,r.jsx)("span",{className:"hero__rule","aria-hidden":"true"}),"Vol. 04 — 2026"]}),(0,r.jsxs)("h1",{id:"hero-title",className:"hero__title display",children:[(0,r.jsx)("span",{className:"hero__word","data-word":"1",children:(0,r.jsx)("span",{children:"VESTIR"})}),(0,r.jsx)("span",{className:"hero__word hero__word--serif","data-word":"2",children:(0,r.jsx)("span",{className:"display--serif",children:"o"})}),(0,r.jsx)("span",{className:"hero__word","data-word":"3",children:(0,r.jsx)("span",{children:"RU\xcdDO"})})]}),(0,r.jsxs)("div",{className:"hero__subRow",children:[(0,r.jsx)("p",{className:"hero__sub",children:"Uma experi\xeancia digital sobre estampa, cultura de rua e moda independente. Role para atravessar a cole\xe7\xe3o."}),(0,r.jsxs)("div",{className:"hero__actions",children:[(0,r.jsx)(t(),{href:"/loja",className:"btn","data-cursor":"explorar",children:(0,r.jsx)("span",{children:"Ver a loja"})}),(0,r.jsx)(t(),{href:"/lookbook",className:"btn btn--ghost",children:(0,r.jsx)("span",{children:"Lookbook"})})]})]})]}),(0,r.jsxs)("div",{className:"hero__foot",children:[(0,r.jsxs)("div",{className:"hero__scroll","aria-hidden":"true",children:[(0,r.jsx)("span",{className:"hero__scrollLine"}),(0,r.jsx)("span",{className:"kicker",children:"Role"})]}),(0,r.jsx)("div",{className:"hero__ticker","aria-hidden":"true",children:(0,r.jsx)("span",{className:"hero__tickerInner",children:m.map((e,a)=>(0,r.jsxs)("span",{children:[e,(0,r.jsx)("span",{className:"hero__tickerSep",children:"✳"})]},a))})}),(0,r.jsx)("p",{className:"kicker hero__coords","aria-hidden":"true",children:"23\xb033′S 46\xb038′W"})]})]}),(0,r.jsx)("div",{className:"hero__noise","aria-hidden":"true"})]})}},9573:(e,a,s)=>{"use strict";s.d(a,{Op:()=>o,_$:()=>l,vU:()=>n});var r=s(7743),i=s(1039),t=s(899);let l=(0,r.v)()((0,i.Zr)((e,a)=>({lines:[],isOpen:!1,lastAdded:null,hydrated:!1,add:({slug:s,size:r,qty:i=1})=>{let l=(0,t.Mm)(s);if(!l||!l.available||!r||!l.sizes.includes(r))return!1;let o=`${s}::${r}`,n=[...a().lines],c=n.find(e=>e.key===o);return c?c.qty=Math.min(99,c.qty+i):n.push({key:o,slug:s,name:l.name,size:r,price:l.price,qty:i,fabric:l.colorway.fabric,print:l.colorway.print,kind:l.kind}),e({lines:n,lastAdded:o}),!0},remove:s=>e({lines:a().lines.filter(e=>e.key!==s)}),setQty:(s,r)=>{let i=Math.max(0,Math.min(99,Math.floor(r)));0===i?e({lines:a().lines.filter(e=>e.key!==s)}):e({lines:a().lines.map(e=>e.key===s?{...e,qty:i}:e)})},clear:()=>e({lines:[]}),open:()=>e({isOpen:!0}),close:()=>e({isOpen:!1}),toggle:()=>e({isOpen:!a().isOpen}),setHydrated:()=>e({hydrated:!0})}),{name:"mad-cart-shopify-v1",storage:(0,i.KU)(()=>localStorage),partialize:e=>({lines:e.lines}),onRehydrateStorage:()=>e=>{e?.setHydrated()}})),o=e=>e.reduce((e,a)=>e+a.qty,0),n=e=>e.reduce((e,a)=>e+a.price*a.qty,0)}},e=>{e.O(0,[530,609,137,403,990,355,424,358],()=>e(e.s=703)),_N_E=e.O()}]);