import{c as re,bR as le,u as ue,aZ as he,bS as de,l as fe,n as me,r as S,j as t,v as Z,G as pe,H as xe,U as be,R as ge,E as je,X as ke,bd as Me,m as we,aT as ve,bc as ye}from"./index-CiNCfuma.js";const Ce=[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]],De=re("library",Ce);const Ne=[["path",{d:"m2 9 3-3 3 3",key:"1ltn5i"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"}],["path",{d:"m22 15-3 3-3-3",key:"4rnwn2"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"}]],He=re("repeat-2",Ne);async function Ie(s,i,a={}){const o=await le("/api/projects/"+s,{headers:{...a,"X-FreeMix-Account":ue.id},signal:AbortSignal.timeout(18e4)});if(!o.ok)throw Error((await o.json().catch(()=>null))?.error||"Transfer failed. Refresh to check your copies.");return o}const Ae=[[6,0,2,0,4,2.6,0,4.6,0,2.3,0,1.5],[6,0,1.8,4,0,2.4,0,4.6,2.5,0,2,.6]];function Se(s,i){const a=s.reduce((l,h)=>l+h,0),o=i.reduce((l,h)=>l+h,0);if(!a||s.filter(l=>l>a*.055).length<3)return[];const c=s.map(l=>l-a/12),p=Math.hypot(...c);if(p<a*.115)return[];const u=[];for(const[l,h]of Ae.entries()){const n=h.reduce((d,f)=>d+f,0)/12,m=h.map(d=>d-n);for(let d=0;d<12;d++){const f=m.reduce((k,w,M)=>k+w*c[(M+d)%12],0)/(p*Math.hypot(...m));u.push({key:d,scale:l,score:f+.16*i[d]/Math.max(o,a*.16)})}}return u.sort((l,h)=>h.score-l.score),u[0].score<.56?[]:u.slice(0,2)}const z=4096,ze=Float64Array.from({length:z},(s,i)=>.5-.5*Math.cos(2*Math.PI*i/(z-1)));function Fe(s,i){i.fill(0);for(let a=1,o=0;a<z;a++){let c=z>>1;for(;o&c;)o^=c,c>>=1;if(o^=c,a<o){const p=s[a];s[a]=s[o],s[o]=p}}for(let a=1;a<z;a*=2){const o=Math.cos(Math.PI/a),c=-Math.sin(Math.PI/a);for(let p=0;p<z;p+=a*2){let u=1,l=0;for(let h=p;h<p+a;h++){const n=h+a,m=s[n]*u-i[n]*l,d=s[n]*l+i[n]*u;s[n]=s[h]-m,i[n]=i[h]-d,s[h]+=m,i[h]+=d;const f=u*o-l*c;l=l*o+u*c,u=f}}}for(let a=0;a<z/2;a++)s[a]=Math.sqrt(s[a]*s[a]+i[a]*i[a])}function Pe(s,i,a){let o=0;for(let n=0;n<z;n++)s[n]*=ze[n],o+=s[n]*s[n];if(o/z<1e-8)return[];Fe(s,i);const c=Math.ceil(46*z/a),p=Math.floor(1550*z/a);let u=0,l=0;for(let n=c;n<=p;n++)u=Math.max(u,s[n]),l+=s[n];if(!u||u<6*l/(p-c+1))return[];const h=[];for(let n=c;n<=p;n++){const m=s[n-1],d=s[n],f=s[n+1];if(d<m||d<=f||d<Math.max(u*.08,3*l/(p-c+1)))continue;const k=(n+.5*(m-f)/(m-2*d+f))*a/z,w=69+12*Math.log2(k/440),M=Math.round(w);if(Math.abs(M-w)>.42)continue;const q=h.some(N=>N.weight>.32&&[3,5,7].some(R=>Math.abs(k/N.hz-R)<.035)),C=(d/u)**.7*(q?.22:1)*(1-Math.abs(M-w));h.push({bin:M%12,weight:C,hz:k})}return h.sort((n,m)=>m.weight-n.weight).slice(0,9)}async function qe(s,i){const a=s.filter(f=>f.duration>=.25),o=a.reduce((f,k)=>f+k.duration,0);if(o<1.5)return[];const c=Math.min(120,Math.ceil(o*5)),p=Array(12).fill(0),u=Array(12).fill(0),l=new Float64Array(z),h=new Float64Array(z);let n=0,m=0,d=0;for(let f=0;f<c;f++){let k=function(x){const F=q.getChannelData(x);l.fill(0);let X=Math.floor((z-R/N)/2);const I=Math.min(F.length,G+R);for(let B=G;B+N<=I;B+=N){let v=0;for(let A=0;A<N;A++)v+=F[B+A];l[X++]=v/N}};if(f%8===0&&await new Promise(x=>setTimeout(x,0)),i.aborted)return[];const w=o*(f+.5)/c;for(;n+1<a.length&&w>=m+a[n].duration;)m+=a[n++].duration;const M=a[n],q=M.buffer,C=q.sampleRate,N=Math.max(1,Math.round(C/8e3)),R=Math.min(z*N,Math.floor(M.duration*C)),G=Math.ceil(M.offset*C)+Math.max(0,Math.min(Math.floor((w-m)*C-R/2),Math.floor(M.duration*C)-R)),O=f%q.numberOfChannels;k(O),q.numberOfChannels===2&&!l.some(x=>Math.abs(x)>=1e-4)&&k(1-O);const L=Pe(l,h,C/N);if(!L.length)continue;d++;const j=L.reduce((x,F)=>x+F.weight,0);for(const x of L)p[x.bin]+=x.weight/j,x.hz<175&&(u[x.bin]+=x.weight/j)}return d>=Math.max(5,c*.16)?Se(p,u):[]}async function Re(s,i){let a,o=0,c=1e-9;for(const j of s.clips){const x=j.buffer,F=x.sampleRate,X=Math.round(F*.25),I=Math.min(x.length,Math.floor((j.offset+j.duration)*F)),B=X*Math.max(1,Math.ceil(j.duration/300));for(let v=Math.round(j.offset*F);v<I;v+=B){let A=0;for(let E=0;E<x.numberOfChannels;E++){const P=x.getChannelData(E);for(let W=v;W<Math.min(I,v+X);W+=8)A+=P[W]*P[W]}A>c&&(c=A,a=j,o=v/F)}}if(!a)return 0;const p=Math.max(a.offset,Math.min(o-1,a.offset+a.duration-4)),u=Math.min(4,a.offset+a.duration-p),l=48e3,h=Math.ceil(u*l),n=he(l,i),m=new OfflineAudioContext(4,h+n,l);de(i)&&await fe(m);const d=m.createBufferSource();d.buffer=a.buffer;const f=m.createChannelMerger(4),k=m.createGain();k.channelCount=2,k.channelCountMode="explicit",d.connect(k);const w=m.createChannelSplitter(2),M=m.createChannelSplitter(2),q=new me(m,k,M);q.apply(i);const C=m.createGain();C.channelCount=2,C.channelCountMode="explicit",d.connect(C).connect(w);for(let j=0;j<2;j++)w.connect(f,j,j),M.connect(f,j,j+2);f.connect(m.destination),d.start(0,p,u);const N=await m.startRendering().finally(()=>q.close());let R=0,G=0,O=0;for(let j=0;j<2;j++){const x=N.getChannelData(j),F=N.getChannelData(j+2),X=Math.round(l*.05),I=[];let B=0;for(let v=0;v<h;v+=X){let A=0,E=0;for(let P=v;P<Math.min(v+X,h);P++)A+=x[P]*x[P],E+=F[P+n]*F[P+n],O=Math.max(O,Math.abs(F[P+n]));I.push({dryPower:A,wetPower:E}),B=Math.max(B,A)}for(const v of I)v.dryPower<B*.003||(R+=v.dryPower,G+=v.wetPower)}if(G<1e-6||R<1e-6)return 0;const L=i.at(-1)?.kind==="limit"&&i.at(-1)?.enabled?15:-1-20*Math.log10(O);return Math.round(10*Math.max(-12,Math.min(15,L,10*Math.log10(R/G))))/10}function se({name:s,value:i,min:a,max:o,onValue:c,disabled:p=!1,precision:u=!1}){const l=S.useRef({y:0,value:0}),h=u?"Arrows adjust 0.1 dB, Shift + arrows 1 dB. Enter for exact value. Home or double-click to reset.":"Drag up or down. Double-click to reset.";return t.jsxs("div",{className:"rotary",children:[t.jsx("button",{type:"button","aria-label":s+" dial",disabled:p,title:h,"aria-description":u?i+" dB. "+h:void 0,onClick:n=>{u&&n.detail===0&&n.currentTarget.parentElement?.querySelector(".exact-value")?.focus()},style:{"--rotation":135*i/(i<0?-a:o)+"deg"},onDoubleClick:()=>c(0),onPointerDown:n=>{l.current={y:n.clientY,value:i},n.currentTarget.setPointerCapture(n.pointerId)},onPointerMove:n=>{n.currentTarget.hasPointerCapture(n.pointerId)&&n.buttons&&c(Math.max(a,Math.min(o,+(l.current.value+(l.current.y-n.clientY)*(o-a)/(n.shiftKey?500:150)).toFixed(1))))},onKeyDown:n=>{n.key==="Home"&&(u&&n.preventDefault(),c(0)),["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"].includes(n.key)&&(n.preventDefault(),c(Math.min(o,Math.max(a,+(i+(["ArrowUp","ArrowRight"].includes(n.key)?1:-1)*(u&&n.shiftKey?1:.1)).toFixed(1)))))}}),t.jsx(Z,{"aria-label":s,tabIndex:u?-1:void 0,min:a,max:o,step:.1,value:i,onValue:c,disabled:p})]})}function Y(s){return!s.automation?.volume?.length&&(s.volume??0)>-60}function ie(s,i){return Number(((s.volume??0)+i).toFixed(6))}function Q(s,i){return s.length>0&&s.every(a=>{const o=ie(a,i);return o<=6&&o>-60})}const ae=[-12,-9,-6,-3,-1,0];function Be({engine:s,index:i,warning:a}){const o=S.useRef(null),c=i<0?"Master":"Track "+(i+1);return S.useEffect(()=>{let p=0,u=-100;function l(h=0){if(h-u<30){p=requestAnimationFrame(l);return}u=h;const n=o.current;if(!n)return;const[m,d]=s.levels(i,h),f=20*Math.log10(s.peaks.observe(c,m,d)),k=f<-60?"−∞":f.toFixed(1);(n.children[0].textContent!==k||!n.hasAttribute("aria-description"))&&(n.children[0].textContent=k,n.setAttribute("aria-description",f<-60?"Below −60 dBFS":"Peak "+k+" dBFS")),n.classList.toggle("near",f>=a&&f<0),n.classList.toggle("over",f>=0),[m,d].forEach((w,M)=>{n.children[M+1].style.clipPath="inset("+Math.max(0,Math.min(100,-20*Math.log10(w)*100/60))+"% 0 0 0)"}),p=requestAnimationFrame(l)}return l(),()=>cancelAnimationFrame(p)},[s,i,c,a]),t.jsxs("button",{className:"desk-meter",ref:o,title:"Peak dBFS · click to clear","aria-label":"Clear "+c+" peak",onClick:()=>s.peaks.clear(c),children:[t.jsx("b",{children:"−∞"}),t.jsx("i",{}),t.jsx("i",{})]})}function Le({p:s,engine:i,save:a,update:o,locked:c,close:p,playing:u,canPlay:l,listen:h,time:n,position:m,panel:d,history:f,arm:k}){const w=S.useRef(null),[M,q]=S.useState(()=>innerHeight<670?"Faders":"EQ"),[C,N]=S.useState(!1),R=S.useRef(null),[G,O]=S.useState(()=>{try{const e=Number(localStorage.getItem("fm.mix.warning")??-6);return ae.includes(e)?e:-6}catch{return-6}}),[L,j]=S.useState(!1),x=s.tracks.filter(Y);function F(e){c||o(r=>Q(r.tracks.filter(Y),e)?{...r,tracks:r.tracks.map(b=>Y(b)?{...b,volume:ie(b,e)}:b)}:r)}function X(e){const r=w.current?.querySelectorAll(".mx-strip")[e];N(!1),requestAnimationFrame(()=>{r?.focus({preventScroll:!0}),r?.scrollIntoView({inline:"center",block:"start"})})}const[I,B]=S.useState(null);S.useEffect(()=>{const e=w.current;return e.showModal(),e.querySelector("[data-selected=true]")?.scrollIntoView({inline:"nearest",block:"nearest"}),()=>e.close()},[]);const[v,A]=S.useState(""),E=S.useRef(!1),P=S.useRef(!1),W=S.useRef(s);W.current=s;function V(e){const r=E.current&&P.current?a:o;P.current=!0,r(e)}function K(e,r){V(b=>({...b,tracks:b.tracks.map((D,H)=>H===e?{...D,...r}:D)}))}const U=S.useRef(null);S.useLayoutEffect(()=>()=>{U.current=null},[]);function oe(){U.current=null,B(null),A("Level match canceled. No changes applied.")}async function ce(e){if(c||U.current)return;const r=U.current=Symbol(),b=s.tracks[e];B(e),A("Measuring dry and processed levels…");try{const D=await Re(b,b.effects??[]);if(U.current!==r)return;if(W.current.tracks[e]!==b)return A("Track changed. Try again.");o(H=>H.tracks[e]!==b?H:{...H,tracks:H.tracks.map((T,g)=>g===e?{...T,fxGain:D,fxBypass:!1}:T)}),A("FX output set to "+D.toFixed(1)+" dB. Watch the master peak while playing.")}catch{U.current===r&&A("Could not measure this track. Adjust FX output manually.")}finally{U.current===r&&(U.current=null,B(null))}}function $(e){const r=s.tracks[e],b=e<0,D=r?.automation?.volume,H=!!D?.length,T=ye(D,m,b?s.master:r.volume),g=y=>b?V(J=>({...J,master:y})):K(e,{volume:y});return t.jsxs("div",{className:"mx-fader",children:[t.jsxs("div",{className:"mx-rail",children:[t.jsx(Z,{"aria-label":(b?"Master":"Channel "+(e+1))+" fader",decibels:!0,min:-60,max:6,value:T,disabled:H,onValue:g,onDoubleClick:()=>g(0)}),t.jsx("div",{className:"mx-scale","aria-hidden":!0,children:[6,3,0,-3,-6,-12,-24,-36,-60].map(y=>t.jsx("span",{style:{bottom:(y<-6?(y+60)*40/54:40+(y+6)*6)/112*100+"%"},children:y===-60?"−∞":y>0?"+"+y:y},y))}),t.jsx(Be,{engine:i,index:e,warning:G})]}),t.jsx("span",{children:H?"Auto":T<=-60?"−∞ dB":"dB"})]})}const ee={onPointerDown:()=>{E.current=!0,P.current=!1},onPointerUp:()=>{E.current=!1},onPointerCancel:()=>{E.current=!1},onLostPointerCapture:()=>{E.current=!1},onKeyDown:()=>{E.current=!1}};return t.jsxs("dialog",{ref:w,"aria-label":"Mix desk",className:"mx-console","data-wide":L,style:{width:L?"96vw":Math.min(1320,Math.max(490,(s.tracks.length+1)*182+16))},onCancel:e=>{e.preventDefault(),C?(N(!1),R.current?.focus()):p()},onKeyDownCapture:e=>{if(e.key!=="Enter"&&e.key!=="Escape")return;const r=e.target;if(!(r instanceof HTMLInputElement)||!r.matches(".exact-value"))return;const b=r.parentElement?.querySelector("button,input[type=range]");requestAnimationFrame(()=>{w.current?.open&&document.activeElement===document.body&&b?.focus()})},onKeyDown:e=>{e.key===" "&&!e.target.closest("button,input,select")&&!e.repeat&&l&&!c&&(e.preventDefault(),h())},children:[t.jsxs("div",{className:"mx-top",children:[t.jsx("strong",{children:"Mix desk"}),t.jsx("button",{"aria-label":u?"Pause mix":"Play mix",disabled:c||!l,onClick:h,children:u?t.jsx(pe,{size:16}):t.jsx(xe,{size:16})}),t.jsx("time",{children:n}),t.jsx("button",{"aria-label":"Undo mix edit",disabled:c||!s.past?.length,onClick:()=>f(!1),children:t.jsx(be,{size:16})}),t.jsx("button",{"aria-label":"Redo mix edit",disabled:c||!s.future?.length,onClick:()=>f(!0),children:t.jsx(ge,{size:16})}),t.jsx("button",{ref:R,"aria-label":"Mixer settings","aria-expanded":C,title:"Mixer settings",onClick:()=>N(!C),children:t.jsx(je,{size:17})}),t.jsx("button",{"aria-label":"Close mix desk",onClick:p,children:t.jsx(ke,{size:18})})]}),C&&t.jsxs("section",{className:"mx-settings","aria-label":"Mixer settings",children:[t.jsxs("label",{children:["Jump to channel",t.jsxs("select",{value:"",onChange:e=>X(Number(e.target.value)),children:[t.jsx("option",{disabled:!0,value:"",children:"Choose track"}),s.tracks.map((e,r)=>t.jsxs("option",{value:r,children:[r+1," · ",e.name||"Audio"]},r)),t.jsx("option",{value:s.tracks.length,children:"Master"})]})]}),t.jsxs("label",{children:["Peak warning",t.jsx("select",{value:G,onChange:e=>{O(+e.target.value);try{localStorage.setItem("fm.mix.warning",e.target.value)}catch{}},children:ae.map(e=>t.jsxs("option",{value:e,children:[e," dBFS"]},e))})]}),t.jsxs("div",{className:"mx-actions",children:[t.jsx("button",{onClick:()=>{i.peaks.clear("Master"),s.tracks.forEach((e,r)=>i.peaks.clear("Track "+(r+1)))},children:"Clear peaks"}),t.jsx("button",{"aria-pressed":L,onClick:()=>j(!L),children:"Wide layout"})]}),t.jsxs("div",{className:"mx-trim",children:[t.jsxs("span",{children:["Trim ",x.length," manual ",x.length===1?"fader":"faders"]}),t.jsx("div",{className:"mx-actions",children:[-1,1].map(e=>t.jsxs("button",{disabled:c||!Q(x,e),onClick:()=>F(e),children:[e>0?"+1":"−1"," dB"]},e))}),t.jsx("small",{"aria-live":"polite",children:x.length?Q(x,1)?Q(x,-1)?"Skips automation, −∞ and master":"Lowering would silence a track":"Raise blocked by the +6 dB limit":"No manual faders above −∞"})]})]}),t.jsxs("div",{className:"mx-bank",children:[["EQ","Inserts","Faders"].map(e=>t.jsx("button",{"aria-pressed":M===e,onClick:()=>q(e),children:e},e)),t.jsx("button",{className:"mx-jump",onClick:()=>w.current?.querySelector(".mx-master")?.focus(),children:"Master"}),t.jsx("button",{disabled:!s.tracks.some(e=>e.solo),onClick:()=>o(e=>({...e,tracks:e.tracks.map(r=>({...r,solo:!1}))})),children:"Clear solo"})]}),t.jsxs("div",{className:"mx-scroll","data-bank":M,children:[s.tracks.map((e,r)=>{const b="Channel "+(r+1),D=e.effects?.find(g=>g.kind==="eq"),H=!!e.effects?.some(g=>g.enabled),T=Me(e.automation?.pan,m,e.pan);return t.jsxs("section",{className:"mx-strip",tabIndex:-1,"aria-label":b,"data-selected":r===k,...ee,children:[t.jsxs("strong",{title:e.name,children:[t.jsx("span",{children:String(r+1).padStart(2,"0")})," ",e.name||"Audio"]}),M==="EQ"&&t.jsx("div",{className:"mx-module",children:["treble","mids","bass"].map((g,y)=>t.jsxs("div",{className:"mx-knob",children:[t.jsx("span",{children:["8 kHz","1 kHz","120 Hz"][y]}),t.jsx(se,{precision:!0,name:b+" "+g,min:-12,max:12,value:D?.values[g]??0,onValue:J=>{const te=D??we("eq"),ne={...te,enabled:!0,values:{...te.values,[g]:J}},_=[...e.effects??[]];D?_[_.indexOf(D)]=ne:_.splice(_.at(-1)?.kind==="limit"?_.length-1:_.length,0,ne),K(r,{effects:_,fxBypass:!1})}})]},g))}),M==="Inserts"&&t.jsxs("div",{className:"mx-module mx-inserts",children:[t.jsxs("div",{children:[e.effects?.map(g=>t.jsx("button",{"aria-pressed":g.enabled,onClick:()=>K(r,{effects:e.effects.map(y=>y===g?{...y,enabled:!y.enabled}:y)}),children:ve[g.kind].name},g.kind)),!e.effects?.length&&t.jsx("button",{onClick:()=>d(r,"effects"),children:"Add effects"})]}),t.jsxs("div",{className:"mx-knob",children:[t.jsx("span",{children:"FX dB"}),t.jsx(se,{precision:!0,name:b+" FX output",min:-18,max:18,disabled:!H||e.fxBypass,value:e.fxGain??0,onValue:g=>K(r,{fxGain:g})})]}),t.jsx("button",{disabled:I!==r&&(!H||!e.clips.length||c||I!==null),onClick:()=>I===r?oe():void ce(r),children:I===r?"Cancel match":"Match level"})]}),t.jsx("div",{className:"mx-pan",title:"Pan · left −100 to right +100",children:t.jsx(Z,{"aria-label":b+" pan","aria-valuetext":T?Math.abs(T)+(T<0?" left":" right"):"Center",min:-100,max:100,value:T,disabled:!!e.automation?.pan?.length,onValue:g=>K(r,{pan:g}),onDoubleClick:()=>K(r,{pan:0})})}),t.jsxs("div",{className:"mx-pair",children:[t.jsx("button",{"aria-label":b+" mute",title:"Mute","aria-pressed":!!e.mute,onClick:()=>K(r,{mute:!e.mute}),children:"M"}),t.jsx("button",{"aria-label":b+" solo",title:"Solo","aria-pressed":!!e.solo,onClick:()=>K(r,{solo:!e.solo}),children:"S"}),t.jsx("button",{"aria-label":b+" bypass FX",title:"Bypass FX",disabled:!H,"aria-pressed":!!e.fxBypass,onClick:()=>K(r,{fxBypass:!e.fxBypass}),children:"Byp"})]}),$(r),t.jsxs("div",{className:"mx-pair",children:[t.jsx("button",{onClick:()=>d(r,"effects"),children:"FX"}),t.jsxs("button",{title:"Edit automation",onClick:()=>d(r,"automation"),children:["Auto",Object.values(e.automation??{}).some(g=>g.length)?" •":""]})]})]},r)}),!s.tracks.length&&t.jsx("p",{children:"Add a track to start mixing."}),t.jsxs("section",{"aria-label":"Master bus",className:"mx-strip mx-master",tabIndex:-1,...ee,children:[t.jsxs("strong",{children:[t.jsx("span",{children:"LR"})," Master"]}),t.jsxs("div",{className:"mx-bus",children:[t.jsx("span",{children:"Stereo"}),t.jsx("span",{children:"Pre-master"}),t.jsx("button",{onClick:()=>i.peaks.clear("Master"),children:"Clear peak"}),t.jsx("button",{onClick:()=>V(e=>({...e,master:0})),children:"Unity"})]}),$(-1),t.jsx("button",{onClick:()=>d(-1,"master"),children:"Mastering"})]})]}),t.jsx("div",{role:"status",children:v||"Drag knobs vertically · Enter for exact dB · Shift + arrows for 1 dB · Home to reset"})]})}function Te(){return t.jsx("span",{className:"free-mark stamp","aria-hidden":"true",children:"FREE"})}const Ge=`// A 50% overlapped sine window gives unity reconstruction when all masks are on.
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
`;export{Te as F,De as L,Le as M,se as R,He as a,qe as d,Re as l,Ge as p,Ie as t};
