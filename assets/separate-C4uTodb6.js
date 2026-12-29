import{c as L,bD as _,u as Q,aM as W,bE as V,h as Y,R as $,r as D,j as e,o as T,E as J,F as Z,aN as tt,aO as et,X as nt,k as rt,aK as st}from"./index-CS-gwsyU.js";const at=[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]],pt=L("library",at);const ot=[["path",{d:"m2 9 3-3 3 3",key:"1ltn5i"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"}],["path",{d:"m22 15-3 3-3-3",key:"4rnwn2"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"}]],xt=L("repeat-2",ot);async function bt(s,c,r={}){const l=await _("/api/projects/"+s,{headers:{...r,"X-FreeMix-Account":Q.id},signal:AbortSignal.timeout(18e4)});if(!l.ok)throw Error((await l.json().catch(()=>null))?.error||"Transfer failed. Refresh to check your copies.");return l}const it=[[6,0,2,0,4,2.6,0,4.6,0,2.3,0,1.5],[6,0,1.8,4,0,2.4,0,4.6,2.5,0,2,.6]];function ct(s,c){const r=s.reduce((o,i)=>o+i,0),l=c.reduce((o,i)=>o+i,0);if(!r||s.filter(o=>o>r*.055).length<3)return[];const u=s.map(o=>o-r/12),b=Math.hypot(...u);if(b<r*.115)return[];const h=[];for(const[o,i]of it.entries()){const n=i.reduce((f,M)=>f+M,0)/12,d=i.map(f=>f-n);for(let f=0;f<12;f++){const M=d.reduce((g,w,C)=>g+w*u[(C+f)%12],0)/(b*Math.hypot(...d));h.push({key:f,scale:o,score:M+.16*c[f]/Math.max(l,r*.16)})}}return h.sort((o,i)=>i.score-o.score),h[0].score<.56?[]:h.slice(0,2)}const v=4096,lt=Float64Array.from({length:v},(s,c)=>.5-.5*Math.cos(2*Math.PI*c/(v-1)));function ut(s,c){c.fill(0);for(let r=1,l=0;r<v;r++){let u=v>>1;for(;l&u;)l^=u,u>>=1;if(l^=u,r<l){const b=s[r];s[r]=s[l],s[l]=b}}for(let r=1;r<v;r*=2){const l=Math.cos(Math.PI/r),u=-Math.sin(Math.PI/r);for(let b=0;b<v;b+=r*2){let h=1,o=0;for(let i=b;i<b+r;i++){const n=i+r,d=s[n]*h-c[n]*o,f=s[n]*o+c[n]*h;s[n]=s[i]-d,c[n]=c[i]-f,s[i]+=d,c[i]+=f;const M=h*l-o*u;o=o*l+h*u,h=M}}}for(let r=0;r<v/2;r++)s[r]=Math.sqrt(s[r]*s[r]+c[r]*c[r])}function ht(s,c,r){let l=0;for(let n=0;n<v;n++)s[n]*=lt[n],l+=s[n]*s[n];if(l/v<1e-8)return[];ut(s,c);const u=Math.ceil(46*v/r),b=Math.floor(1550*v/r);let h=0,o=0;for(let n=u;n<=b;n++)h=Math.max(h,s[n]),o+=s[n];if(!h||h<6*o/(b-u+1))return[];const i=[];for(let n=u;n<=b;n++){const d=s[n-1],f=s[n],M=s[n+1];if(f<d||f<=M||f<Math.max(h*.08,3*o/(b-u+1)))continue;const g=(n+.5*(d-M)/(d-2*f+M))*r/v,w=69+12*Math.log2(g/440),C=Math.round(w);if(Math.abs(C-w)>.42)continue;const R=i.some(z=>z.weight>.32&&[3,5,7].some(P=>Math.abs(g/z.hz-P)<.035)),N=(f/h)**.7*(R?.22:1)*(1-Math.abs(C-w));i.push({bin:C%12,weight:N,hz:g})}return i.sort((n,d)=>d.weight-n.weight).slice(0,9)}async function Mt(s,c){const r=s.filter(M=>M.duration>=.25),l=r.reduce((M,g)=>M+g.duration,0);if(l<1.5)return[];const u=Math.min(120,Math.ceil(l*5)),b=Array(12).fill(0),h=Array(12).fill(0),o=new Float64Array(v),i=new Float64Array(v);let n=0,d=0,f=0;for(let M=0;M<u;M++){let g=function(m){const A=R.getChannelData(m);o.fill(0);let S=Math.floor((v-P/z)/2);const H=Math.min(A.length,F+P);for(let t=F;t+z<=H;t+=z){let a=0;for(let p=0;p<z;p++)a+=A[t+p];o[S++]=a/z}};if(M%8===0&&await new Promise(m=>setTimeout(m,0)),c.aborted)return[];const w=l*(M+.5)/u;for(;n+1<r.length&&w>=d+r[n].duration;)d+=r[n++].duration;const C=r[n],R=C.buffer,N=R.sampleRate,z=Math.max(1,Math.round(N/8e3)),P=Math.min(v*z,Math.floor(C.duration*N)),F=Math.ceil(C.offset*N)+Math.max(0,Math.min(Math.floor((w-d)*N-P/2),Math.floor(C.duration*N)-P)),E=M%R.numberOfChannels;g(E),R.numberOfChannels===2&&!o.some(m=>Math.abs(m)>=1e-4)&&g(1-E);const I=ht(o,i,N/z);if(!I.length)continue;f++;const j=I.reduce((m,A)=>m+A.weight,0);for(const m of I)b[m.bin]+=m.weight/j,m.hz<175&&(h[m.bin]+=m.weight/j)}return f>=Math.max(5,u*.16)?ct(b,h):[]}async function dt(s,c){let r,l=0,u=1e-9;for(const j of s.clips){const m=j.buffer,A=m.sampleRate,S=Math.round(A*.25),H=Math.min(m.length,Math.floor((j.offset+j.duration)*A)),t=S*Math.max(1,Math.ceil(j.duration/300));for(let a=Math.round(j.offset*A);a<H;a+=t){let p=0;for(let y=0;y<m.numberOfChannels;y++){const k=m.getChannelData(y);for(let B=a;B<Math.min(H,a+S);B+=8)p+=k[B]*k[B]}p>u&&(u=p,r=j,l=a/A)}}if(!r)return 0;const b=Math.max(r.offset,Math.min(l-1,r.offset+r.duration-4)),h=Math.min(4,r.offset+r.duration-b),o=48e3,i=Math.ceil(h*o),n=W(o,c),d=new OfflineAudioContext(4,i+n,o);V(c)&&await Y(d);const f=d.createBufferSource();f.buffer=r.buffer;const M=d.createChannelMerger(4),g=d.createGain();g.channelCount=2,g.channelCountMode="explicit",f.connect(g);const w=d.createChannelSplitter(2),C=d.createChannelSplitter(2),R=new $(d,g,C);R.apply(c);const N=d.createGain();N.channelCount=2,N.channelCountMode="explicit",f.connect(N).connect(w);for(let j=0;j<2;j++)w.connect(M,j,j),C.connect(M,j,j+2);M.connect(d.destination),f.start(0,b,h);const z=await d.startRendering();R.close();let P=0,F=0,E=0;for(let j=0;j<2;j++){const m=z.getChannelData(j),A=z.getChannelData(j+2),S=Math.round(o*.05),H=[];let t=0;for(let a=0;a<i;a+=S){let p=0,y=0;for(let k=a;k<Math.min(a+S,i);k++)p+=m[k]*m[k],y+=A[k+n]*A[k+n],E=Math.max(E,Math.abs(A[k+n]));H.push({dryPower:p,wetPower:y}),t=Math.max(t,p)}for(const a of H)a.dryPower<t*.003||(P+=a.dryPower,F+=a.wetPower)}if(F<1e-6||P<1e-6)return 0;const I=c.at(-1)?.kind==="limit"&&c.at(-1)?.enabled?15:-1-20*Math.log10(E);return Math.round(10*Math.max(-12,Math.min(15,I,10*Math.log10(P/F))))/10}function X({name:s,value:c,min:r,max:l,onValue:u,disabled:b=!1,precision:h=!1}){const o=D.useRef({y:0,value:0}),i=h?"Arrows adjust 0.1 dB, Shift + arrows 1 dB. Enter for exact value. Home or double-click to reset.":"Drag up or down. Double-click to reset.";return e.jsxs("div",{className:"rotary",children:[e.jsx("button",{type:"button","aria-label":s+" dial",disabled:b,title:i,"aria-description":h?c+" dB. "+i:void 0,onClick:n=>{h&&n.detail===0&&n.currentTarget.parentElement?.querySelector(".exact-value")?.focus()},style:{"--rotation":135*c/(c<0?-r:l)+"deg"},onDoubleClick:()=>u(0),onPointerDown:n=>{o.current={y:n.clientY,value:c},n.currentTarget.setPointerCapture(n.pointerId)},onPointerMove:n=>{n.currentTarget.hasPointerCapture(n.pointerId)&&n.buttons&&u(Math.max(r,Math.min(l,+(o.current.value+(o.current.y-n.clientY)*(l-r)/(n.shiftKey?500:150)).toFixed(1))))},onKeyDown:n=>{n.key==="Home"&&(h&&n.preventDefault(),u(0)),["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"].includes(n.key)&&(n.preventDefault(),u(Math.min(l,Math.max(r,+(c+(["ArrowUp","ArrowRight"].includes(n.key)?1:-1)*(h&&n.shiftKey?1:.1)).toFixed(1)))))}}),e.jsx(T,{"aria-label":s,tabIndex:h?-1:void 0,min:r,max:l,step:.1,value:c,onValue:u,disabled:b})]})}function ft({engine:s,index:c}){const r=D.useRef(null),l=c<0?"Master":"Track "+(c+1);return D.useEffect(()=>{let u=0,b=-100;function h(o=0){if(o-b<30){u=requestAnimationFrame(h);return}b=o;const i=r.current;if(!i)return;const[n,d]=s.levels(c),f=20*Math.log10(s.peaks.observe(l,n,d)),M=f<-60?"−∞":f.toFixed(1);(i.children[0].textContent!==M||!i.hasAttribute("aria-description"))&&(i.children[0].textContent=M,i.setAttribute("aria-description",f<-60?"Below −60 dBFS":"Peak "+M+" dBFS")),i.classList.toggle("over",f>=0),[n,d].forEach((g,w)=>{i.children[w+1].style.clipPath="inset("+Math.max(0,Math.min(100,-20*Math.log10(g)*100/60))+"% 0 0 0)"}),u=requestAnimationFrame(h)}return h(),()=>cancelAnimationFrame(u)},[s,c,l]),e.jsxs("button",{className:"desk-meter",ref:r,title:"Peak dBFS · click to clear","aria-label":"Clear "+l+" peak",onClick:()=>s.peaks.clear(l),children:[e.jsx("b",{children:"−∞"}),e.jsx("i",{}),e.jsx("i",{})]})}function jt({p:s,engine:c,save:r,update:l,locked:u,close:b,playing:h,canPlay:o,listen:i,time:n,panel:d,history:f,arm:M}){const g=D.useRef(null),[w,C]=D.useState(()=>innerHeight<670?"Faders":"EQ"),[R,N]=D.useState(null);D.useEffect(()=>{const t=g.current;return t.showModal(),t.querySelector("[data-selected=true]")?.scrollIntoView({inline:"nearest",block:"nearest"}),()=>t.close()},[]);const[z,P]=D.useState(""),F=D.useRef(!1),E=D.useRef(!1),I=D.useRef(s);I.current=s;function j(t){const a=F.current&&E.current?r:l;E.current=!0,a(t)}function m(t,a){j(p=>({...p,tracks:p.tracks.map((y,k)=>k===t?{...y,...a}:y)}))}async function A(t){const a=s.tracks[t];N(t),P("Measuring dry and processed levels…");try{const p=await dt(a,a.effects??[]);if(I.current.tracks[t]!==a)return P("Track changed. Try again.");m(t,{fxGain:p,fxBypass:!1}),P("FX output set to "+p.toFixed(1)+" dB. Watch the master peak while playing.")}catch{P("Could not measure this track. Adjust FX output manually.")}finally{N(null)}}function S(t){const a=s.tracks[t],p=t<0,y=(p?s.master:a.volume)??0,k=!!a?.automation?.volume?.length,B=x=>p?j(q=>({...q,master:x})):m(t,{volume:x});return e.jsxs("div",{className:"mx-fader",children:[e.jsxs("div",{className:"mx-rail",children:[e.jsx(T,{"aria-label":(p?"Master":"Channel "+(t+1))+" fader",decibels:!0,min:-60,max:6,value:y,disabled:k,onValue:B,onDoubleClick:()=>B(0)}),e.jsx("div",{className:"mx-scale","aria-hidden":!0,children:[6,3,0,-3,-6,-12,-24,-36,-60].map(x=>e.jsx("span",{style:{bottom:(x<-6?(x+60)*40/54:40+(x+6)*6)/112*100+"%"},children:x===-60?"−∞":x>0?"+"+x:x},x))}),e.jsx(ft,{engine:c,index:t})]}),e.jsx("span",{children:k?"Auto":y<=-60?"−∞ dB":"dB"})]})}const H={onPointerDown:()=>{F.current=!0,E.current=!1},onPointerUp:()=>{F.current=!1},onPointerCancel:()=>{F.current=!1},onLostPointerCapture:()=>{F.current=!1},onKeyDown:()=>{F.current=!1}};return e.jsxs("dialog",{ref:g,"aria-label":"Mix desk",className:"mx-console",style:{width:Math.min(1320,Math.max(490,(s.tracks.length+1)*182+16))},onCancel:t=>{t.preventDefault(),b()},onKeyDownCapture:t=>{if(t.key!=="Enter"&&t.key!=="Escape")return;const a=t.target;if(!(a instanceof HTMLInputElement)||!a.matches(".exact-value"))return;const p=a.parentElement?.querySelector("button,input[type=range]");requestAnimationFrame(()=>{g.current?.open&&document.activeElement===document.body&&p?.focus()})},onKeyDown:t=>{t.key===" "&&!t.target.closest("button,input,select")&&!t.repeat&&o&&!u&&(t.preventDefault(),i())},children:[e.jsxs("div",{className:"mx-top",children:[e.jsx("strong",{children:"Mix desk"}),e.jsx("button",{"aria-label":h?"Pause mix":"Play mix",disabled:u||!o,onClick:i,children:h?e.jsx(J,{size:16}):e.jsx(Z,{size:16})}),e.jsx("time",{children:n}),e.jsx("button",{"aria-label":"Undo mix edit",disabled:u||!s.past?.length,onClick:()=>f(!1),children:e.jsx(tt,{size:16})}),e.jsx("button",{"aria-label":"Redo mix edit",disabled:u||!s.future?.length,onClick:()=>f(!0),children:e.jsx(et,{size:16})}),e.jsx("button",{"aria-label":"Close mix desk",onClick:b,children:e.jsx(nt,{size:18})})]}),e.jsxs("div",{className:"mx-bank",children:[["EQ","Inserts","Faders"].map(t=>e.jsx("button",{"aria-pressed":w===t,onClick:()=>C(t),children:t},t)),e.jsx("button",{className:"mx-jump",onClick:()=>g.current?.querySelector(".mx-master")?.focus(),children:"Master"}),e.jsx("button",{disabled:!s.tracks.some(t=>t.solo),onClick:()=>l(t=>({...t,tracks:t.tracks.map(a=>({...a,solo:!1}))})),children:"Clear solo"})]}),e.jsxs("div",{className:"mx-scroll","data-bank":w,children:[s.tracks.map((t,a)=>{const p="Channel "+(a+1),y=t.effects?.find(x=>x.kind==="eq"),k=!!t.effects?.some(x=>x.enabled),B=t.pan??0;return e.jsxs("section",{className:"mx-strip","aria-label":p,"data-selected":a===M,...H,children:[e.jsxs("strong",{title:t.name,children:[String(a+1).padStart(2,"0")," · ",t.name||"Audio"]}),w==="EQ"&&e.jsx("div",{className:"mx-module",children:["treble","mids","bass"].map((x,q)=>e.jsxs("div",{className:"mx-knob",children:[e.jsx("span",{children:["8 kHz","1 kHz","120 Hz"][q]}),e.jsx(X,{precision:!0,name:p+" "+x,min:-12,max:12,value:y?.values[x]??0,onValue:U=>{const K=y??rt("eq"),O={...K,enabled:!0,values:{...K.values,[x]:U}},G=[...t.effects??[]];y?G[G.indexOf(y)]=O:G.splice(G.at(-1)?.kind==="limit"?G.length-1:G.length,0,O),m(a,{effects:G,fxBypass:!1})}})]},x))}),w==="Inserts"&&e.jsxs("div",{className:"mx-module mx-inserts",children:[e.jsxs("div",{children:[t.effects?.map(x=>e.jsx("button",{"aria-pressed":x.enabled,onClick:()=>m(a,{effects:t.effects.map(q=>q===x?{...q,enabled:!q.enabled}:q)}),children:st[x.kind].name},x.kind)),!t.effects?.length&&e.jsx("button",{onClick:()=>d(a,"effects"),children:"Add effects"})]}),e.jsxs("div",{className:"mx-knob",children:[e.jsx("span",{children:"FX dB"}),e.jsx(X,{precision:!0,name:p+" FX output",min:-18,max:18,disabled:!k||t.fxBypass,value:t.fxGain??0,onValue:x=>m(a,{fxGain:x})})]}),e.jsx("button",{disabled:!k||!t.clips.length||u||R!==null,onClick:()=>{A(a)},children:R===a?"Measuring…":"Match level"})]}),e.jsx("div",{className:"mx-pan",title:"Pan · left −100 to right +100",children:e.jsx(T,{"aria-label":p+" pan","aria-valuetext":B?Math.abs(B)+(B<0?" left":" right"):"Center",min:-100,max:100,value:B,disabled:!!t.automation?.pan?.length,onValue:x=>m(a,{pan:x}),onDoubleClick:()=>m(a,{pan:0})})}),e.jsxs("div",{className:"mx-pair",children:[e.jsx("button",{"aria-label":p+" mute",title:"Mute","aria-pressed":!!t.mute,onClick:()=>m(a,{mute:!t.mute}),children:"M"}),e.jsx("button",{"aria-label":p+" solo",title:"Solo","aria-pressed":!!t.solo,onClick:()=>m(a,{solo:!t.solo}),children:"S"}),e.jsx("button",{"aria-label":p+" bypass FX",title:"Bypass FX",disabled:!k,"aria-pressed":!!t.fxBypass,onClick:()=>m(a,{fxBypass:!t.fxBypass}),children:"Byp"})]}),S(a),e.jsxs("div",{className:"mx-pair",children:[e.jsx("button",{onClick:()=>d(a,"effects"),children:"FX"}),e.jsxs("button",{title:"Edit automation",onClick:()=>d(a,"automation"),children:["Auto",Object.values(t.automation??{}).some(x=>x.length)?" •":""]})]})]},a)}),!s.tracks.length&&e.jsx("p",{children:"Add a track to start mixing."}),e.jsxs("section",{"aria-label":"Master bus",className:"mx-strip mx-master",tabIndex:-1,...H,children:[e.jsx("strong",{children:"Master"}),e.jsxs("div",{className:"mx-bus",children:[e.jsx("span",{children:"Stereo"}),e.jsx("span",{children:"Pre-master"}),e.jsx("button",{onClick:()=>c.peaks.clear("Master"),children:"Clear peak"}),e.jsx("button",{onClick:()=>j(t=>({...t,master:0})),children:"Unity"})]}),S(-1),e.jsx("button",{onClick:()=>d(-1,"master"),children:"Mastering"})]})]}),e.jsx("div",{role:"status",children:z||"Drag knobs vertically · Enter for exact dB · Shift + arrows for 1 dB · Home to reset"})]})}function gt(){return e.jsx("span",{className:"free-mark stamp","aria-hidden":"true",children:"FREE"})}const kt=`// A 50% overlapped sine window gives unity reconstruction when all masks are on.\r
const N = 1024,\r
  H = N / 2,\r
  zeros = () => new Float32Array(N);\r
const cosine = zeros(),\r
  sine = zeros(),\r
  windowGain = zeros();\r
for (let i = 0; i < N; i++) {\r
  cosine[i] = Math.cos((2 * Math.PI * i) / N);\r
  sine[i] = Math.sin((2 * Math.PI * i) / N);\r
  windowGain[i] = Math.sin((Math.PI * (i + 0.5)) / N);\r
}\r
function fft(a, b, inverse) {\r
  for (let i = 1, j = 0; i < N; i++) {\r
    let bit = H;\r
    while (j & bit) {\r
      j ^= bit;\r
      bit >>= 1;\r
    }\r
    j ^= bit;\r
    if (i < j) {\r
      let z = a[i];\r
      a[i] = a[j];\r
      a[j] = z;\r
      z = b[i];\r
      b[i] = b[j];\r
      b[j] = z;\r
    }\r
  }\r
  for (let n = 2; n <= N; n *= 2) {\r
    const half = n / 2;\r
    for (let start = 0; start < N; start += n)\r
      for (let j = 0; j < half; j++) {\r
        const k = (j * N) / n,\r
          c = cosine[k],\r
          s = inverse ? sine[k] : -sine[k],\r
          l = start + j,\r
          r = l + half;\r
        const x = c * a[r] - s * b[r],\r
          y = s * a[r] + c * b[r];\r
        a[r] = a[l] - x;\r
        b[r] = b[l] - y;\r
        a[l] += x;\r
        b[l] += y;\r
      }\r
  }\r
}\r
class Separation extends AudioWorkletProcessor {\r
  constructor(options) {\r
    super();\r
    this.input = [zeros(), zeros()];\r
    this.output = [zeros(), zeros()];\r
    this.energy = zeros();\r
    this.real = [zeros(), zeros()];\r
    this.imag = [zeros(), zeros()];\r
    this.swap=options?.processorOptions?.swap;\r
    this.at = 0;\r
    this.parts = options?.processorOptions?.parts ?? [1, 1, 1, 1];\r
    this.port.onmessage = (e) => {\r
      if(e.data?.meter!==undefined){\r
        this.meter=e.data.meter;\r
        this.ticks=0;\r
        this.sums=[0,0,0,0];\r
        return;\r
      }\r
      this.parts = e.data;\r
    };\r
  }\r
  block() {\r
    for (let ch = 0; ch < 2; ch++) {\r
      const x = this.input[ch],\r
        a = this.real[ch],\r
        b = this.imag[ch];\r
      for (let j = 0; j < N; j++) a[j] = x[j] * windowGain[j];\r
      b.fill(0);\r
      fft(a, b, false);\r
      x.copyWithin(0, H);\r
    }\r
    const [l, r] = this.real,\r
      [li, ri] = this.imag;\r
    let [v, d, m, low = m] = this.parts;\r
    if(this.swap){\r
      const {start,length,incoming,part}=this.swap;\r
      const progress=(currentTime-start)/length;\r
      const rise=Math.max(0,Math.min(1,(progress-.42)/.16));\r
      const value=incoming?rise:1-rise;\r
      if(part==="vocals")v*=value;\r
      else d*=value;\r
    }\r
    for (let i = 0; i < N; i++) {\r
      const hz = (Math.min(i, N - i) * sampleRate) / N;\r
      const e = l[i] ** 2 + li[i] ** 2 + r[i] ** 2 + ri[i] ** 2;\r
      const center = Math.max(\r
        0,\r
        (2 * (l[i] * r[i] + li[i] * ri[i])) / (e + 1e-10),\r
      );\r
      const power = Math.sqrt(e);\r
      const attack = Math.max(\r
        0,\r
        (power - this.energy[i] * 1.25) / (power + 1e-8),\r
      );\r
      this.energy[i] += (power - this.energy[i]) * 0.15;\r
      const drums = Math.min(0.97, attack * 1.3);\r
      const voice =\r
        (1 - drums) *\r
        center ** 2 *\r
        Math.min(1, Math.max(0, (hz - 95) / 100), 4700 / Math.max(hz, 1));\r
      const bass =\r
        (1 - voice - drums) * Math.min(1, Math.max(0, (225 - hz) / 105));\r
      if(this.meter){\r
        const s=this.sums;\r
        s[0]+=e*(voice*v)**2;\r
        s[1]+=e*(drums*d)**2;\r
        s[2]+=e*((1-voice-drums-bass)*m)**2;\r
        s[3]+=e*(bass*low)**2;\r
      }\r
      const gain =\r
        voice * v + drums * d + bass * low + (1 - voice - drums - bass) * m;\r
      l[i] *= gain;\r
      r[i] *= gain;\r
      li[i] *= gain;\r
      ri[i] *= gain;\r
    }\r
    if(this.meter && ++this.ticks*H>=sampleRate/20){\r
      this.port.postMessage(this.sums.map(sum=>Math.sqrt(sum/this.ticks)/N));\r
      this.ticks=0;\r
      this.sums.fill(0);\r
    }\r
    for (let ch = 0; ch < 2; ch++) {\r
      const a = this.real[ch],\r
        out = this.output[ch];\r
      fft(a, this.imag[ch], true);\r
      for (let j = 0; j < H; j++) {\r
        out[j] = out[j + H] + (a[j] * windowGain[j]) / N;\r
        out[j + H] = (a[j + H] * windowGain[j + H]) / N;\r
      }\r
    }\r
  }\r
  process(inputs, outputs) {\r
    if (!this.parts) return false;\r
    const input = inputs[0],\r
      out = outputs[0];\r
    for (let i = 0; i < out[0].length; i++) {\r
      for (let c = 0; c < 2; c++) {\r
        this.input[c][H + this.at] = input[c]?.[i] ?? 0;\r
        out[c][i] = this.output[c][this.at];\r
      }\r
      if (++this.at === H) {\r
        this.block();\r
        this.at = 0;\r
      }\r
    }\r
    return true;\r
  }\r
}\r
registerProcessor("freemix-separate", Separation);\r
`;export{gt as F,pt as L,jt as M,X as R,xt as a,Mt as d,dt as l,kt as p,bt as t};
