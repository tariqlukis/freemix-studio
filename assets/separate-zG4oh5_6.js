import{c as K,bD as U,u as Q,aM as V,bE as W,h as Y,R as $,r as D,j as e,o as T,E as J,F as Z,aN as tt,aO as et,X as nt,k as st,aK as at}from"./index-90yLjiRl.js";const rt=[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]],xt=K("grip-vertical",rt);const ot=[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]],bt=K("library",ot);const it=[["path",{d:"m2 9 3-3 3 3",key:"1ltn5i"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"}],["path",{d:"m22 15-3 3-3-3",key:"4rnwn2"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"}]],Mt=K("repeat-2",it);async function jt(a,c,s={}){const l=await U("/api/projects/"+a,{headers:{...s,"X-FreeMix-Account":Q.id},signal:AbortSignal.timeout(18e4)});if(!l.ok)throw Error((await l.json().catch(()=>null))?.error||"Transfer failed. Refresh to check your copies.");return l}const ct=[[6,0,2,0,4,2.6,0,4.6,0,2.3,0,1.5],[6,0,1.8,4,0,2.4,0,4.6,2.5,0,2,.6]];function lt(a,c){const s=a.reduce((o,i)=>o+i,0),l=c.reduce((o,i)=>o+i,0);if(!s||a.filter(o=>o>s*.055).length<3)return[];const u=a.map(o=>o-s/12),b=Math.hypot(...u);if(b<s*.115)return[];const h=[];for(const[o,i]of ct.entries()){const n=i.reduce((f,M)=>f+M,0)/12,d=i.map(f=>f-n);for(let f=0;f<12;f++){const M=d.reduce((k,y,C)=>k+y*u[(C+f)%12],0)/(b*Math.hypot(...d));h.push({key:f,scale:o,score:M+.16*c[f]/Math.max(l,s*.16)})}}return h.sort((o,i)=>i.score-o.score),h[0].score<.56?[]:h.slice(0,2)}const v=4096,ut=Float64Array.from({length:v},(a,c)=>.5-.5*Math.cos(2*Math.PI*c/(v-1)));function ht(a,c){c.fill(0);for(let s=1,l=0;s<v;s++){let u=v>>1;for(;l&u;)l^=u,u>>=1;if(l^=u,s<l){const b=a[s];a[s]=a[l],a[l]=b}}for(let s=1;s<v;s*=2){const l=Math.cos(Math.PI/s),u=-Math.sin(Math.PI/s);for(let b=0;b<v;b+=s*2){let h=1,o=0;for(let i=b;i<b+s;i++){const n=i+s,d=a[n]*h-c[n]*o,f=a[n]*o+c[n]*h;a[n]=a[i]-d,c[n]=c[i]-f,a[i]+=d,c[i]+=f;const M=h*l-o*u;o=o*l+h*u,h=M}}}for(let s=0;s<v/2;s++)a[s]=Math.sqrt(a[s]*a[s]+c[s]*c[s])}function dt(a,c,s){let l=0;for(let n=0;n<v;n++)a[n]*=ut[n],l+=a[n]*a[n];if(l/v<1e-8)return[];ht(a,c);const u=Math.ceil(46*v/s),b=Math.floor(1550*v/s);let h=0,o=0;for(let n=u;n<=b;n++)h=Math.max(h,a[n]),o+=a[n];if(!h||h<6*o/(b-u+1))return[];const i=[];for(let n=u;n<=b;n++){const d=a[n-1],f=a[n],M=a[n+1];if(f<d||f<=M||f<Math.max(h*.08,3*o/(b-u+1)))continue;const k=(n+.5*(d-M)/(d-2*f+M))*s/v,y=69+12*Math.log2(k/440),C=Math.round(y);if(Math.abs(C-y)>.42)continue;const R=i.some(z=>z.weight>.32&&[3,5,7].some(P=>Math.abs(k/z.hz-P)<.035)),N=(f/h)**.7*(R?.22:1)*(1-Math.abs(C-y));i.push({bin:C%12,weight:N,hz:k})}return i.sort((n,d)=>d.weight-n.weight).slice(0,9)}async function kt(a,c){const s=a.filter(M=>M.duration>=.25),l=s.reduce((M,k)=>M+k.duration,0);if(l<1.5)return[];const u=Math.min(120,Math.ceil(l*5)),b=Array(12).fill(0),h=Array(12).fill(0),o=new Float64Array(v),i=new Float64Array(v);let n=0,d=0,f=0;for(let M=0;M<u;M++){let k=function(m){const A=R.getChannelData(m);o.fill(0);let S=Math.floor((v-P/z)/2);const H=Math.min(A.length,F+P);for(let t=F;t+z<=H;t+=z){let r=0;for(let p=0;p<z;p++)r+=A[t+p];o[S++]=r/z}};if(M%8===0&&await new Promise(m=>setTimeout(m,0)),c.aborted)return[];const y=l*(M+.5)/u;for(;n+1<s.length&&y>=d+s[n].duration;)d+=s[n++].duration;const C=s[n],R=C.buffer,N=R.sampleRate,z=Math.max(1,Math.round(N/8e3)),P=Math.min(v*z,Math.floor(C.duration*N)),F=Math.ceil(C.offset*N)+Math.max(0,Math.min(Math.floor((y-d)*N-P/2),Math.floor(C.duration*N)-P)),E=M%R.numberOfChannels;k(E),R.numberOfChannels===2&&!o.some(m=>Math.abs(m)>=1e-4)&&k(1-E);const I=dt(o,i,N/z);if(!I.length)continue;f++;const j=I.reduce((m,A)=>m+A.weight,0);for(const m of I)b[m.bin]+=m.weight/j,m.hz<175&&(h[m.bin]+=m.weight/j)}return f>=Math.max(5,u*.16)?lt(b,h):[]}async function ft(a,c){let s,l=0,u=1e-9;for(const j of a.clips){const m=j.buffer,A=m.sampleRate,S=Math.round(A*.25),H=Math.min(m.length,Math.floor((j.offset+j.duration)*A)),t=S*Math.max(1,Math.ceil(j.duration/300));for(let r=Math.round(j.offset*A);r<H;r+=t){let p=0;for(let w=0;w<m.numberOfChannels;w++){const g=m.getChannelData(w);for(let B=r;B<Math.min(H,r+S);B+=8)p+=g[B]*g[B]}p>u&&(u=p,s=j,l=r/A)}}if(!s)return 0;const b=Math.max(s.offset,Math.min(l-1,s.offset+s.duration-4)),h=Math.min(4,s.offset+s.duration-b),o=48e3,i=Math.ceil(h*o),n=V(o,c),d=new OfflineAudioContext(4,i+n,o);W(c)&&await Y(d);const f=d.createBufferSource();f.buffer=s.buffer;const M=d.createChannelMerger(4),k=d.createGain();k.channelCount=2,k.channelCountMode="explicit",f.connect(k);const y=d.createChannelSplitter(2),C=d.createChannelSplitter(2),R=new $(d,k,C);R.apply(c);const N=d.createGain();N.channelCount=2,N.channelCountMode="explicit",f.connect(N).connect(y);for(let j=0;j<2;j++)y.connect(M,j,j),C.connect(M,j,j+2);M.connect(d.destination),f.start(0,b,h);const z=await d.startRendering();R.close();let P=0,F=0,E=0;for(let j=0;j<2;j++){const m=z.getChannelData(j),A=z.getChannelData(j+2),S=Math.round(o*.05),H=[];let t=0;for(let r=0;r<i;r+=S){let p=0,w=0;for(let g=r;g<Math.min(r+S,i);g++)p+=m[g]*m[g],w+=A[g+n]*A[g+n],E=Math.max(E,Math.abs(A[g+n]));H.push({dryPower:p,wetPower:w}),t=Math.max(t,p)}for(const r of H)r.dryPower<t*.003||(P+=r.dryPower,F+=r.wetPower)}if(F<1e-6||P<1e-6)return 0;const I=c.at(-1)?.kind==="limit"&&c.at(-1)?.enabled?15:-1-20*Math.log10(E);return Math.round(10*Math.max(-12,Math.min(15,I,10*Math.log10(P/F))))/10}function L({name:a,value:c,min:s,max:l,onValue:u,disabled:b=!1,precision:h=!1}){const o=D.useRef({y:0,value:0}),i=h?"Arrows adjust 0.1 dB, Shift + arrows 1 dB. Enter for exact value. Home or double-click to reset.":"Drag up or down. Double-click to reset.";return e.jsxs("div",{className:"rotary",children:[e.jsx("button",{type:"button","aria-label":a+" dial",disabled:b,title:i,"aria-description":h?c+" dB. "+i:void 0,onClick:n=>{h&&n.detail===0&&n.currentTarget.parentElement?.querySelector(".exact-value")?.focus()},style:{"--rotation":135*c/(c<0?-s:l)+"deg"},onDoubleClick:()=>u(0),onPointerDown:n=>{o.current={y:n.clientY,value:c},n.currentTarget.setPointerCapture(n.pointerId)},onPointerMove:n=>{n.currentTarget.hasPointerCapture(n.pointerId)&&n.buttons&&u(Math.max(s,Math.min(l,+(o.current.value+(o.current.y-n.clientY)*(l-s)/(n.shiftKey?500:150)).toFixed(1))))},onKeyDown:n=>{n.key==="Home"&&(h&&n.preventDefault(),u(0)),["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"].includes(n.key)&&(n.preventDefault(),u(Math.min(l,Math.max(s,+(c+(["ArrowUp","ArrowRight"].includes(n.key)?1:-1)*(h&&n.shiftKey?1:.1)).toFixed(1)))))}}),e.jsx(T,{"aria-label":a,tabIndex:h?-1:void 0,min:s,max:l,step:.1,value:c,onValue:u,disabled:b})]})}function mt({engine:a,index:c}){const s=D.useRef(null),l=c<0?"Master":"Track "+(c+1);return D.useEffect(()=>{let u=0,b=-100;function h(o=0){if(o-b<30){u=requestAnimationFrame(h);return}b=o;const i=s.current;if(!i)return;const[n,d]=a.levels(c),f=20*Math.log10(a.peaks.observe(l,n,d)),M=f<-60?"−∞":f.toFixed(1);(i.children[0].textContent!==M||!i.hasAttribute("aria-description"))&&(i.children[0].textContent=M,i.setAttribute("aria-description",f<-60?"Below −60 dBFS":"Peak "+M+" dBFS")),i.classList.toggle("over",f>=0),[n,d].forEach((k,y)=>{i.children[y+1].style.clipPath="inset("+Math.max(0,Math.min(100,-20*Math.log10(k)*100/60))+"% 0 0 0)"}),u=requestAnimationFrame(h)}return h(),()=>cancelAnimationFrame(u)},[a,c,l]),e.jsxs("button",{className:"desk-meter",ref:s,title:"Peak dBFS · click to clear","aria-label":"Clear "+l+" peak",onClick:()=>a.peaks.clear(l),children:[e.jsx("b",{children:"−∞"}),e.jsx("i",{}),e.jsx("i",{})]})}function gt({p:a,engine:c,save:s,update:l,locked:u,close:b,playing:h,canPlay:o,listen:i,time:n,panel:d,history:f,arm:M}){const k=D.useRef(null),[y,C]=D.useState(()=>innerHeight<670?"Faders":"EQ"),[R,N]=D.useState(null);D.useEffect(()=>{const t=k.current;return t.showModal(),t.querySelector("[data-selected=true]")?.scrollIntoView({inline:"nearest",block:"nearest"}),()=>t.close()},[]);const[z,P]=D.useState(""),F=D.useRef(!1),E=D.useRef(!1),I=D.useRef(a);I.current=a;function j(t){const r=F.current&&E.current?s:l;E.current=!0,r(t)}function m(t,r){j(p=>({...p,tracks:p.tracks.map((w,g)=>g===t?{...w,...r}:w)}))}async function A(t){const r=a.tracks[t];N(t),P("Measuring dry and processed levels…");try{const p=await ft(r,r.effects??[]);if(I.current.tracks[t]!==r)return P("Track changed. Try again.");m(t,{fxGain:p,fxBypass:!1}),P("FX output set to "+p.toFixed(1)+" dB. Watch the master peak while playing.")}catch{P("Could not measure this track. Adjust FX output manually.")}finally{N(null)}}function S(t){const r=a.tracks[t],p=t<0,w=(p?a.master:r.volume)??0,g=!!r?.automation?.volume?.length,B=x=>p?j(q=>({...q,master:x})):m(t,{volume:x});return e.jsxs("div",{className:"mx-fader",children:[e.jsxs("div",{className:"mx-rail",children:[e.jsx(T,{"aria-label":(p?"Master":"Channel "+(t+1))+" fader",decibels:!0,min:-60,max:6,value:w,disabled:g,onValue:B,onDoubleClick:()=>B(0)}),e.jsx("div",{className:"mx-scale","aria-hidden":!0,children:[6,3,0,-3,-6,-12,-24,-36,-60].map(x=>e.jsx("span",{style:{bottom:(x<-6?(x+60)*40/54:40+(x+6)*6)/112*100+"%"},children:x===-60?"−∞":x>0?"+"+x:x},x))}),e.jsx(mt,{engine:c,index:t})]}),e.jsx("span",{children:g?"Auto":w<=-60?"−∞ dB":"dB"})]})}const H={onPointerDown:()=>{F.current=!0,E.current=!1},onPointerUp:()=>{F.current=!1},onPointerCancel:()=>{F.current=!1},onLostPointerCapture:()=>{F.current=!1},onKeyDown:()=>{F.current=!1}};return e.jsxs("dialog",{ref:k,"aria-label":"Mix desk",className:"mx-console",style:{width:Math.min(1320,Math.max(490,(a.tracks.length+1)*182+16))},onCancel:t=>{t.preventDefault(),b()},onKeyDownCapture:t=>{if(t.key!=="Enter"&&t.key!=="Escape")return;const r=t.target;if(!(r instanceof HTMLInputElement)||!r.matches(".exact-value"))return;const p=r.parentElement?.querySelector("button,input[type=range]");requestAnimationFrame(()=>{k.current?.open&&document.activeElement===document.body&&p?.focus()})},onKeyDown:t=>{t.key===" "&&!t.target.closest("button,input,select")&&!t.repeat&&o&&!u&&(t.preventDefault(),i())},children:[e.jsxs("div",{className:"mx-top",children:[e.jsx("strong",{children:"Mix desk"}),e.jsx("button",{"aria-label":h?"Pause mix":"Play mix",disabled:u||!o,onClick:i,children:h?e.jsx(J,{size:16}):e.jsx(Z,{size:16})}),e.jsx("time",{children:n}),e.jsx("button",{"aria-label":"Undo mix edit",disabled:u||!a.past?.length,onClick:()=>f(!1),children:e.jsx(tt,{size:16})}),e.jsx("button",{"aria-label":"Redo mix edit",disabled:u||!a.future?.length,onClick:()=>f(!0),children:e.jsx(et,{size:16})}),e.jsx("button",{"aria-label":"Close mix desk",onClick:b,children:e.jsx(nt,{size:18})})]}),e.jsxs("div",{className:"mx-bank",children:[["EQ","Inserts","Faders"].map(t=>e.jsx("button",{"aria-pressed":y===t,onClick:()=>C(t),children:t},t)),e.jsx("button",{className:"mx-jump",onClick:()=>k.current?.querySelector(".mx-master")?.focus(),children:"Master"}),e.jsx("button",{disabled:!a.tracks.some(t=>t.solo),onClick:()=>l(t=>({...t,tracks:t.tracks.map(r=>({...r,solo:!1}))})),children:"Clear solo"})]}),e.jsxs("div",{className:"mx-scroll","data-bank":y,children:[a.tracks.map((t,r)=>{const p="Channel "+(r+1),w=t.effects?.find(x=>x.kind==="eq"),g=!!t.effects?.some(x=>x.enabled),B=t.pan??0;return e.jsxs("section",{className:"mx-strip","aria-label":p,"data-selected":r===M,...H,children:[e.jsxs("strong",{title:t.name,children:[String(r+1).padStart(2,"0")," · ",t.name||"Audio"]}),y==="EQ"&&e.jsx("div",{className:"mx-module",children:["treble","mids","bass"].map((x,q)=>e.jsxs("div",{className:"mx-knob",children:[e.jsx("span",{children:["8 kHz","1 kHz","120 Hz"][q]}),e.jsx(L,{precision:!0,name:p+" "+x,min:-12,max:12,value:w?.values[x]??0,onValue:_=>{const O=w??st("eq"),X={...O,enabled:!0,values:{...O.values,[x]:_}},G=[...t.effects??[]];w?G[G.indexOf(w)]=X:G.splice(G.at(-1)?.kind==="limit"?G.length-1:G.length,0,X),m(r,{effects:G,fxBypass:!1})}})]},x))}),y==="Inserts"&&e.jsxs("div",{className:"mx-module mx-inserts",children:[e.jsxs("div",{children:[t.effects?.map(x=>e.jsx("button",{"aria-pressed":x.enabled,onClick:()=>m(r,{effects:t.effects.map(q=>q===x?{...q,enabled:!q.enabled}:q)}),children:at[x.kind].name},x.kind)),!t.effects?.length&&e.jsx("button",{onClick:()=>d(r,"effects"),children:"Add effects"})]}),e.jsxs("div",{className:"mx-knob",children:[e.jsx("span",{children:"FX dB"}),e.jsx(L,{precision:!0,name:p+" FX output",min:-18,max:18,disabled:!g||t.fxBypass,value:t.fxGain??0,onValue:x=>m(r,{fxGain:x})})]}),e.jsx("button",{disabled:!g||!t.clips.length||u||R!==null,onClick:()=>{A(r)},children:R===r?"Measuring…":"Match level"})]}),e.jsx("div",{className:"mx-pan",title:"Pan · left −100 to right +100",children:e.jsx(T,{"aria-label":p+" pan","aria-valuetext":B?Math.abs(B)+(B<0?" left":" right"):"Center",min:-100,max:100,value:B,disabled:!!t.automation?.pan?.length,onValue:x=>m(r,{pan:x}),onDoubleClick:()=>m(r,{pan:0})})}),e.jsxs("div",{className:"mx-pair",children:[e.jsx("button",{"aria-label":p+" mute",title:"Mute","aria-pressed":!!t.mute,onClick:()=>m(r,{mute:!t.mute}),children:"M"}),e.jsx("button",{"aria-label":p+" solo",title:"Solo","aria-pressed":!!t.solo,onClick:()=>m(r,{solo:!t.solo}),children:"S"}),e.jsx("button",{"aria-label":p+" bypass FX",title:"Bypass FX",disabled:!g,"aria-pressed":!!t.fxBypass,onClick:()=>m(r,{fxBypass:!t.fxBypass}),children:"Byp"})]}),S(r),e.jsxs("div",{className:"mx-pair",children:[e.jsx("button",{onClick:()=>d(r,"effects"),children:"FX"}),e.jsxs("button",{title:"Edit automation",onClick:()=>d(r,"automation"),children:["Auto",Object.values(t.automation??{}).some(x=>x.length)?" •":""]})]})]},r)}),!a.tracks.length&&e.jsx("p",{children:"Add a track to start mixing."}),e.jsxs("section",{"aria-label":"Master bus",className:"mx-strip mx-master",tabIndex:-1,...H,children:[e.jsx("strong",{children:"Master"}),e.jsxs("div",{className:"mx-bus",children:[e.jsx("span",{children:"Stereo"}),e.jsx("span",{children:"Pre-master"}),e.jsx("button",{onClick:()=>c.peaks.clear("Master"),children:"Clear peak"}),e.jsx("button",{onClick:()=>j(t=>({...t,master:0})),children:"Unity"})]}),S(-1),e.jsx("button",{onClick:()=>d(-1,"master"),children:"Mastering"})]})]}),e.jsx("div",{role:"status",children:z||"Drag knobs vertically · Enter for exact dB · Shift + arrows for 1 dB · Home to reset"})]})}function yt(){return e.jsx("span",{className:"free-mark stamp","aria-hidden":"true",children:"FREE"})}const wt=`// A 50% overlapped sine window gives unity reconstruction when all masks are on.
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
`;export{yt as F,xt as G,bt as L,gt as M,L as R,Mt as a,kt as d,ft as l,wt as p,jt as t};
