import{c as T,aN as U,bE as Q,h as V,R as W,r as D,j as e,o as O,E as Y,F as $,aO as J,aP as Z,X as tt,k as et,aL as nt}from"./index-BdyOMSsx.js";const st=[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]],mt=T("grip-vertical",st);const at=[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]],pt=T("library",at);const rt=[["path",{d:"m2 9 3-3 3 3",key:"1ltn5i"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"}],["path",{d:"m22 15-3 3-3-3",key:"4rnwn2"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"}]],xt=T("repeat-2",rt),it=[[6,0,2,0,4,2.6,0,4.6,0,2.3,0,1.5],[6,0,1.8,4,0,2.4,0,4.6,2.5,0,2,.6]];function ot(r,c){const s=r.reduce((i,o)=>i+o,0),u=c.reduce((i,o)=>i+o,0);if(!s||r.filter(i=>i>s*.055).length<3)return[];const l=r.map(i=>i-s/12),b=Math.hypot(...l);if(b<s*.115)return[];const h=[];for(const[i,o]of it.entries()){const n=o.reduce((f,M)=>f+M,0)/12,d=o.map(f=>f-n);for(let f=0;f<12;f++){const M=d.reduce((k,y,C)=>k+y*l[(C+f)%12],0)/(b*Math.hypot(...d));h.push({key:f,scale:i,score:M+.16*c[f]/Math.max(u,s*.16)})}}return h.sort((i,o)=>o.score-i.score),h[0].score<.56?[]:h.slice(0,2)}const v=4096,ct=Float64Array.from({length:v},(r,c)=>.5-.5*Math.cos(2*Math.PI*c/(v-1)));function lt(r,c){c.fill(0);for(let s=1,u=0;s<v;s++){let l=v>>1;for(;u&l;)u^=l,l>>=1;if(u^=l,s<u){const b=r[s];r[s]=r[u],r[u]=b}}for(let s=1;s<v;s*=2){const u=Math.cos(Math.PI/s),l=-Math.sin(Math.PI/s);for(let b=0;b<v;b+=s*2){let h=1,i=0;for(let o=b;o<b+s;o++){const n=o+s,d=r[n]*h-c[n]*i,f=r[n]*i+c[n]*h;r[n]=r[o]-d,c[n]=c[o]-f,r[o]+=d,c[o]+=f;const M=h*u-i*l;i=i*u+h*l,h=M}}}for(let s=0;s<v/2;s++)r[s]=Math.sqrt(r[s]*r[s]+c[s]*c[s])}function ht(r,c,s){let u=0;for(let n=0;n<v;n++)r[n]*=ct[n],u+=r[n]*r[n];if(u/v<1e-8)return[];lt(r,c);const l=Math.ceil(46*v/s),b=Math.floor(1550*v/s);let h=0,i=0;for(let n=l;n<=b;n++)h=Math.max(h,r[n]),i+=r[n];if(!h||h<6*i/(b-l+1))return[];const o=[];for(let n=l;n<=b;n++){const d=r[n-1],f=r[n],M=r[n+1];if(f<d||f<=M||f<Math.max(h*.08,3*i/(b-l+1)))continue;const k=(n+.5*(d-M)/(d-2*f+M))*s/v,y=69+12*Math.log2(k/440),C=Math.round(y);if(Math.abs(C-y)>.42)continue;const B=o.some(z=>z.weight>.32&&[3,5,7].some(P=>Math.abs(k/z.hz-P)<.035)),N=(f/h)**.7*(B?.22:1)*(1-Math.abs(C-y));o.push({bin:C%12,weight:N,hz:k})}return o.sort((n,d)=>d.weight-n.weight).slice(0,9)}async function bt(r,c){const s=r.filter(M=>M.duration>=.25),u=s.reduce((M,k)=>M+k.duration,0);if(u<1.5)return[];const l=Math.min(120,Math.ceil(u*5)),b=Array(12).fill(0),h=Array(12).fill(0),i=new Float64Array(v),o=new Float64Array(v);let n=0,d=0,f=0;for(let M=0;M<l;M++){let k=function(m){const F=B.getChannelData(m);i.fill(0);let S=Math.floor((v-P/z)/2);const H=Math.min(F.length,A+P);for(let t=A;t+z<=H;t+=z){let a=0;for(let p=0;p<z;p++)a+=F[t+p];i[S++]=a/z}};if(M%8===0&&await new Promise(m=>setTimeout(m,0)),c.aborted)return[];const y=u*(M+.5)/l;for(;n+1<s.length&&y>=d+s[n].duration;)d+=s[n++].duration;const C=s[n],B=C.buffer,N=B.sampleRate,z=Math.max(1,Math.round(N/8e3)),P=Math.min(v*z,Math.floor(C.duration*N)),A=Math.ceil(C.offset*N)+Math.max(0,Math.min(Math.floor((y-d)*N-P/2),Math.floor(C.duration*N)-P)),E=M%B.numberOfChannels;k(E),B.numberOfChannels===2&&!i.some(m=>Math.abs(m)>=1e-4)&&k(1-E);const I=ht(i,o,N/z);if(!I.length)continue;f++;const j=I.reduce((m,F)=>m+F.weight,0);for(const m of I)b[m.bin]+=m.weight/j,m.hz<175&&(h[m.bin]+=m.weight/j)}return f>=Math.max(5,l*.16)?ot(b,h):[]}async function ut(r,c){let s,u=0,l=1e-9;for(const j of r.clips){const m=j.buffer,F=m.sampleRate,S=Math.round(F*.25),H=Math.min(m.length,Math.floor((j.offset+j.duration)*F)),t=S*Math.max(1,Math.ceil(j.duration/300));for(let a=Math.round(j.offset*F);a<H;a+=t){let p=0;for(let w=0;w<m.numberOfChannels;w++){const g=m.getChannelData(w);for(let R=a;R<Math.min(H,a+S);R+=8)p+=g[R]*g[R]}p>l&&(l=p,s=j,u=a/F)}}if(!s)return 0;const b=Math.max(s.offset,Math.min(u-1,s.offset+s.duration-4)),h=Math.min(4,s.offset+s.duration-b),i=48e3,o=Math.ceil(h*i),n=U(i,c),d=new OfflineAudioContext(4,o+n,i);Q(c)&&await V(d);const f=d.createBufferSource();f.buffer=s.buffer;const M=d.createChannelMerger(4),k=d.createGain();k.channelCount=2,k.channelCountMode="explicit",f.connect(k);const y=d.createChannelSplitter(2),C=d.createChannelSplitter(2),B=new W(d,k,C);B.apply(c);const N=d.createGain();N.channelCount=2,N.channelCountMode="explicit",f.connect(N).connect(y);for(let j=0;j<2;j++)y.connect(M,j,j),C.connect(M,j,j+2);M.connect(d.destination),f.start(0,b,h);const z=await d.startRendering();B.close();let P=0,A=0,E=0;for(let j=0;j<2;j++){const m=z.getChannelData(j),F=z.getChannelData(j+2),S=Math.round(i*.05),H=[];let t=0;for(let a=0;a<o;a+=S){let p=0,w=0;for(let g=a;g<Math.min(a+S,o);g++)p+=m[g]*m[g],w+=F[g+n]*F[g+n],E=Math.max(E,Math.abs(F[g+n]));H.push({dryPower:p,wetPower:w}),t=Math.max(t,p)}for(const a of H)a.dryPower<t*.003||(P+=a.dryPower,A+=a.wetPower)}if(A<1e-6||P<1e-6)return 0;const I=c.at(-1)?.kind==="limit"&&c.at(-1)?.enabled?15:-1-20*Math.log10(E);return Math.round(10*Math.max(-12,Math.min(15,I,10*Math.log10(P/A))))/10}function X({name:r,value:c,min:s,max:u,onValue:l,disabled:b=!1,precision:h=!1}){const i=D.useRef({y:0,value:0}),o=h?"Arrows adjust 0.1 dB, Shift + arrows 1 dB. Enter for exact value. Home or double-click to reset.":"Drag up or down. Double-click to reset.";return e.jsxs("div",{className:"rotary",children:[e.jsx("button",{type:"button","aria-label":r+" dial",disabled:b,title:o,"aria-description":h?c+" dB. "+o:void 0,onClick:n=>{h&&n.detail===0&&n.currentTarget.parentElement?.querySelector(".exact-value")?.focus()},style:{"--rotation":135*c/(c<0?-s:u)+"deg"},onDoubleClick:()=>l(0),onPointerDown:n=>{i.current={y:n.clientY,value:c},n.currentTarget.setPointerCapture(n.pointerId)},onPointerMove:n=>{n.currentTarget.hasPointerCapture(n.pointerId)&&n.buttons&&l(Math.max(s,Math.min(u,+(i.current.value+(i.current.y-n.clientY)*(u-s)/(n.shiftKey?500:150)).toFixed(1))))},onKeyDown:n=>{n.key==="Home"&&(h&&n.preventDefault(),l(0)),["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"].includes(n.key)&&(n.preventDefault(),l(Math.min(u,Math.max(s,+(c+(["ArrowUp","ArrowRight"].includes(n.key)?1:-1)*(h&&n.shiftKey?1:.1)).toFixed(1)))))}}),e.jsx(O,{"aria-label":r,tabIndex:h?-1:void 0,min:s,max:u,step:.1,value:c,onValue:l,disabled:b})]})}function dt({engine:r,index:c}){const s=D.useRef(null),u=c<0?"Master":"Track "+(c+1);return D.useEffect(()=>{let l=0,b=-100;function h(i=0){if(i-b<30){l=requestAnimationFrame(h);return}b=i;const o=s.current;if(!o)return;const[n,d]=r.levels(c),f=20*Math.log10(r.peaks.observe(u,n,d)),M=f<-60?"−∞":f.toFixed(1);(o.children[0].textContent!==M||!o.hasAttribute("aria-description"))&&(o.children[0].textContent=M,o.setAttribute("aria-description",f<-60?"Below −60 dBFS":"Peak "+M+" dBFS")),o.classList.toggle("over",f>=0),[n,d].forEach((k,y)=>{o.children[y+1].style.clipPath="inset("+Math.max(0,Math.min(100,-20*Math.log10(k)*100/60))+"% 0 0 0)"}),l=requestAnimationFrame(h)}return h(),()=>cancelAnimationFrame(l)},[r,c,u]),e.jsxs("button",{className:"desk-meter",ref:s,title:"Peak dBFS · click to clear","aria-label":"Clear "+u+" peak",onClick:()=>r.peaks.clear(u),children:[e.jsx("b",{children:"−∞"}),e.jsx("i",{}),e.jsx("i",{})]})}function Mt({p:r,engine:c,save:s,update:u,locked:l,close:b,playing:h,canPlay:i,listen:o,time:n,panel:d,history:f,arm:M}){const k=D.useRef(null),[y,C]=D.useState(()=>innerHeight<670?"Faders":"EQ"),[B,N]=D.useState(null);D.useEffect(()=>{const t=k.current;return t.showModal(),t.querySelector("[data-selected=true]")?.scrollIntoView({inline:"nearest",block:"nearest"}),()=>t.close()},[]);const[z,P]=D.useState(""),A=D.useRef(!1),E=D.useRef(!1),I=D.useRef(r);I.current=r;function j(t){const a=A.current&&E.current?s:u;E.current=!0,a(t)}function m(t,a){j(p=>({...p,tracks:p.tracks.map((w,g)=>g===t?{...w,...a}:w)}))}async function F(t){const a=r.tracks[t];N(t),P("Measuring dry and processed levels…");try{const p=await ut(a,a.effects??[]);if(I.current.tracks[t]!==a)return P("Track changed. Try again.");m(t,{fxGain:p,fxBypass:!1}),P("FX output set to "+p.toFixed(1)+" dB. Watch the master peak while playing.")}catch{P("Could not measure this track. Adjust FX output manually.")}finally{N(null)}}function S(t){const a=r.tracks[t],p=t<0,w=(p?r.master:a.volume)??0,g=!!a?.automation?.volume?.length,R=x=>p?j(q=>({...q,master:x})):m(t,{volume:x});return e.jsxs("div",{className:"mx-fader",children:[e.jsxs("div",{className:"mx-rail",children:[e.jsx(O,{"aria-label":(p?"Master":"Channel "+(t+1))+" fader",decibels:!0,min:-60,max:6,value:w,disabled:g,onValue:R,onDoubleClick:()=>R(0)}),e.jsx("div",{className:"mx-scale","aria-hidden":!0,children:[6,3,0,-3,-6,-12,-24,-36,-60].map(x=>e.jsx("span",{style:{bottom:(x<-6?(x+60)*40/54:40+(x+6)*6)/112*100+"%"},children:x===-60?"−∞":x>0?"+"+x:x},x))}),e.jsx(dt,{engine:c,index:t})]}),e.jsx("span",{children:g?"Auto":w<=-60?"−∞ dB":"dB"})]})}const H={onPointerDown:()=>{A.current=!0,E.current=!1},onPointerUp:()=>{A.current=!1},onPointerCancel:()=>{A.current=!1},onLostPointerCapture:()=>{A.current=!1},onKeyDown:()=>{A.current=!1}};return e.jsxs("dialog",{ref:k,"aria-label":"Mix desk",className:"mx-console",style:{width:Math.min(1320,Math.max(490,(r.tracks.length+1)*182+16))},onCancel:t=>{t.preventDefault(),b()},onKeyDownCapture:t=>{if(t.key!=="Enter"&&t.key!=="Escape")return;const a=t.target;if(!(a instanceof HTMLInputElement)||!a.matches(".exact-value"))return;const p=a.parentElement?.querySelector("button,input[type=range]");requestAnimationFrame(()=>{k.current?.open&&document.activeElement===document.body&&p?.focus()})},onKeyDown:t=>{t.key===" "&&!t.target.closest("button,input,select")&&!t.repeat&&i&&!l&&(t.preventDefault(),o())},children:[e.jsxs("div",{className:"mx-top",children:[e.jsx("strong",{children:"Mix desk"}),e.jsx("button",{"aria-label":h?"Pause mix":"Play mix",disabled:l||!i,onClick:o,children:h?e.jsx(Y,{size:16}):e.jsx($,{size:16})}),e.jsx("time",{children:n}),e.jsx("button",{"aria-label":"Undo mix edit",disabled:l||!r.past?.length,onClick:()=>f(!1),children:e.jsx(J,{size:16})}),e.jsx("button",{"aria-label":"Redo mix edit",disabled:l||!r.future?.length,onClick:()=>f(!0),children:e.jsx(Z,{size:16})}),e.jsx("button",{"aria-label":"Close mix desk",onClick:b,children:e.jsx(tt,{size:18})})]}),e.jsxs("div",{className:"mx-bank",children:[["EQ","Inserts","Faders"].map(t=>e.jsx("button",{"aria-pressed":y===t,onClick:()=>C(t),children:t},t)),e.jsx("button",{className:"mx-jump",onClick:()=>k.current?.querySelector(".mx-master")?.focus(),children:"Master"}),e.jsx("button",{disabled:!r.tracks.some(t=>t.solo),onClick:()=>u(t=>({...t,tracks:t.tracks.map(a=>({...a,solo:!1}))})),children:"Clear solo"})]}),e.jsxs("div",{className:"mx-scroll","data-bank":y,children:[r.tracks.map((t,a)=>{const p="Channel "+(a+1),w=t.effects?.find(x=>x.kind==="eq"),g=!!t.effects?.some(x=>x.enabled),R=t.pan??0;return e.jsxs("section",{className:"mx-strip","aria-label":p,"data-selected":a===M,...H,children:[e.jsxs("strong",{title:t.name,children:[String(a+1).padStart(2,"0")," · ",t.name||"Audio"]}),y==="EQ"&&e.jsx("div",{className:"mx-module",children:["treble","mids","bass"].map((x,q)=>e.jsxs("div",{className:"mx-knob",children:[e.jsx("span",{children:["8 kHz","1 kHz","120 Hz"][q]}),e.jsx(X,{precision:!0,name:p+" "+x,min:-12,max:12,value:w?.values[x]??0,onValue:_=>{const K=w??et("eq"),L={...K,enabled:!0,values:{...K.values,[x]:_}},G=[...t.effects??[]];w?G[G.indexOf(w)]=L:G.splice(G.at(-1)?.kind==="limit"?G.length-1:G.length,0,L),m(a,{effects:G,fxBypass:!1})}})]},x))}),y==="Inserts"&&e.jsxs("div",{className:"mx-module mx-inserts",children:[e.jsxs("div",{children:[t.effects?.map(x=>e.jsx("button",{"aria-pressed":x.enabled,onClick:()=>m(a,{effects:t.effects.map(q=>q===x?{...q,enabled:!q.enabled}:q)}),children:nt[x.kind].name},x.kind)),!t.effects?.length&&e.jsx("button",{onClick:()=>d(a,"effects"),children:"Add effects"})]}),e.jsxs("div",{className:"mx-knob",children:[e.jsx("span",{children:"FX dB"}),e.jsx(X,{precision:!0,name:p+" FX output",min:-18,max:18,disabled:!g||t.fxBypass,value:t.fxGain??0,onValue:x=>m(a,{fxGain:x})})]}),e.jsx("button",{disabled:!g||!t.clips.length||l||B!==null,onClick:()=>{F(a)},children:B===a?"Measuring…":"Match level"})]}),e.jsx("div",{className:"mx-pan",title:"Pan · left −100 to right +100",children:e.jsx(O,{"aria-label":p+" pan","aria-valuetext":R?Math.abs(R)+(R<0?" left":" right"):"Center",min:-100,max:100,value:R,disabled:!!t.automation?.pan?.length,onValue:x=>m(a,{pan:x}),onDoubleClick:()=>m(a,{pan:0})})}),e.jsxs("div",{className:"mx-pair",children:[e.jsx("button",{"aria-label":p+" mute",title:"Mute","aria-pressed":!!t.mute,onClick:()=>m(a,{mute:!t.mute}),children:"M"}),e.jsx("button",{"aria-label":p+" solo",title:"Solo","aria-pressed":!!t.solo,onClick:()=>m(a,{solo:!t.solo}),children:"S"}),e.jsx("button",{"aria-label":p+" bypass FX",title:"Bypass FX",disabled:!g,"aria-pressed":!!t.fxBypass,onClick:()=>m(a,{fxBypass:!t.fxBypass}),children:"Byp"})]}),S(a),e.jsxs("div",{className:"mx-pair",children:[e.jsx("button",{onClick:()=>d(a,"effects"),children:"FX"}),e.jsxs("button",{title:"Edit automation",onClick:()=>d(a,"automation"),children:["Auto",Object.values(t.automation??{}).some(x=>x.length)?" •":""]})]})]},a)}),!r.tracks.length&&e.jsx("p",{children:"Add a track to start mixing."}),e.jsxs("section",{"aria-label":"Master bus",className:"mx-strip mx-master",tabIndex:-1,...H,children:[e.jsx("strong",{children:"Master"}),e.jsxs("div",{className:"mx-bus",children:[e.jsx("span",{children:"Stereo"}),e.jsx("span",{children:"Pre-master"}),e.jsx("button",{onClick:()=>c.peaks.clear("Master"),children:"Clear peak"}),e.jsx("button",{onClick:()=>j(t=>({...t,master:0})),children:"Unity"})]}),S(-1),e.jsx("button",{onClick:()=>d(-1,"master"),children:"Mastering"})]})]}),e.jsx("div",{role:"status",children:z||"Drag knobs vertically · Enter for exact dB · Shift + arrows for 1 dB · Home to reset"})]})}function jt(){return e.jsx("span",{className:"free-mark stamp","aria-hidden":"true",children:"FREE"})}const kt=`// A 50% overlapped sine window gives unity reconstruction when all masks are on.
const N = 1024,
  H = N / 2,
  zeros = () => new Float32Array(N);
const cosine = zeros(),
  sine = zeros(),
  windowGain = zeros();
for (let i = 0; i < N; i++) {
  cosine[i] = Math.cos((2 * Math.PI * i) / N);
  sine[i] = Math.sin((2 * Math.PI * i) / N);
  windowGain[i] = Math.sin((Math.PI * (i + 0.5)) / N);
}
function fft(a, b, inverse) {
  for (let i = 1, j = 0; i < N; i++) {
    let bit = H;
    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }
    j ^= bit;
    if (i < j) {
      let z = a[i];
      a[i] = a[j];
      a[j] = z;
      z = b[i];
      b[i] = b[j];
      b[j] = z;
    }
  }
  for (let n = 2; n <= N; n *= 2) {
    const half = n / 2;
    for (let start = 0; start < N; start += n)
      for (let j = 0; j < half; j++) {
        const k = (j * N) / n,
          c = cosine[k],
          s = inverse ? sine[k] : -sine[k],
          l = start + j,
          r = l + half;
        const x = c * a[r] - s * b[r],
          y = s * a[r] + c * b[r];
        a[r] = a[l] - x;
        b[r] = b[l] - y;
        a[l] += x;
        b[l] += y;
      }
  }
}
class Separation extends AudioWorkletProcessor {
  constructor(options) {
    super();
    this.input = [zeros(), zeros()];
    this.output = [zeros(), zeros()];
    this.energy = zeros();
    this.real = [zeros(), zeros()];
    this.imag = [zeros(), zeros()];
    this.swap=options?.processorOptions?.swap;
    this.at = 0;
    this.parts = options?.processorOptions?.parts ?? [1, 1, 1, 1];
    this.port.onmessage = (e) => {
      if(e.data?.meter!==undefined){
        this.meter=e.data.meter;
        this.ticks=0;
        this.sums=[0,0,0,0];
        return;
      }
      this.parts = e.data;
    };
  }
  block() {
    for (let ch = 0; ch < 2; ch++) {
      const x = this.input[ch],
        a = this.real[ch],
        b = this.imag[ch];
      for (let j = 0; j < N; j++) a[j] = x[j] * windowGain[j];
      b.fill(0);
      fft(a, b, false);
      x.copyWithin(0, H);
    }
    const [l, r] = this.real,
      [li, ri] = this.imag;
    let [v, d, m, low = m] = this.parts;
    if(this.swap){
      const {start,length,incoming,part}=this.swap;
      const progress=(currentTime-start)/length;
      const rise=Math.max(0,Math.min(1,(progress-.42)/.16));
      const value=incoming?rise:1-rise;
      if(part==="vocals")v*=value;
      else d*=value;
    }
    for (let i = 0; i < N; i++) {
      const hz = (Math.min(i, N - i) * sampleRate) / N;
      const e = l[i] ** 2 + li[i] ** 2 + r[i] ** 2 + ri[i] ** 2;
      const center = Math.max(
        0,
        (2 * (l[i] * r[i] + li[i] * ri[i])) / (e + 1e-10),
      );
      const power = Math.sqrt(e);
      const attack = Math.max(
        0,
        (power - this.energy[i] * 1.25) / (power + 1e-8),
      );
      this.energy[i] += (power - this.energy[i]) * 0.15;
      const drums = Math.min(0.97, attack * 1.3);
      const voice =
        (1 - drums) *
        center ** 2 *
        Math.min(1, Math.max(0, (hz - 95) / 100), 4700 / Math.max(hz, 1));
      const bass =
        (1 - voice - drums) * Math.min(1, Math.max(0, (225 - hz) / 105));
      if(this.meter){
        const s=this.sums;
        s[0]+=e*(voice*v)**2;
        s[1]+=e*(drums*d)**2;
        s[2]+=e*((1-voice-drums-bass)*m)**2;
        s[3]+=e*(bass*low)**2;
      }
      const gain =
        voice * v + drums * d + bass * low + (1 - voice - drums - bass) * m;
      l[i] *= gain;
      r[i] *= gain;
      li[i] *= gain;
      ri[i] *= gain;
    }
    if(this.meter && ++this.ticks*H>=sampleRate/20){
      this.port.postMessage(this.sums.map(sum=>Math.sqrt(sum/this.ticks)/N));
      this.ticks=0;
      this.sums.fill(0);
    }
    for (let ch = 0; ch < 2; ch++) {
      const a = this.real[ch],
        out = this.output[ch];
      fft(a, this.imag[ch], true);
      for (let j = 0; j < H; j++) {
        out[j] = out[j + H] + (a[j] * windowGain[j]) / N;
        out[j + H] = (a[j + H] * windowGain[j + H]) / N;
      }
    }
  }
  process(inputs, outputs) {
    if (!this.parts) return false;
    const input = inputs[0],
      out = outputs[0];
    for (let i = 0; i < out[0].length; i++) {
      for (let c = 0; c < 2; c++) {
        this.input[c][H + this.at] = input[c]?.[i] ?? 0;
        out[c][i] = this.output[c][this.at];
      }
      if (++this.at === H) {
        this.block();
        this.at = 0;
      }
    }
    return true;
  }
}
registerProcessor("freemix-separate", Separation);
`;export{jt as F,mt as G,pt as L,Mt as M,X as R,xt as a,bt as d,ut as l,kt as p};
