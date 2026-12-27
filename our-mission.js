// Keep the mission page independent of active recording and editing sessions.
(() => {
 const page=document.createElement('dialog');
 page.id='fm-mission';
 page.setAttribute('aria-labelledby','mission-title');
 page.innerHTML=`<style>
 html:has(#fm-mission[open]){overflow:hidden}
 #fm-mission{animation:none;transition:none;opacity:1;box-sizing:border-box;margin:0;inset:0;width:100%;height:100dvh;max-width:none;max-height:none;overflow:auto;overscroll-behavior:contain;background:#0b0c0e;color:#f8f6ef;padding:0;border:none;text-align:left;font:normal 18px/1.65 Manrope,"Segoe UI",sans-serif}
 #fm-mission::backdrop{background:#0b0c0e}
 #fm-mission .inside{width:min(1080px,90%);margin:auto;padding:0 0 54px}
 #fm-mission .controls{display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:1;background:#0b0c0efc;border-bottom:1px solid #f7c36660;padding:16px 0}
 #fm-mission .controls b{font:700 21px Bahnschrift,Arial,sans-serif;letter-spacing:-.04em}
 #fm-mission .controls span,#fm-mission a{color:#f8c165}
 #fm-mission button{background:#f8c165;color:#100e0b;font:700 14px Manrope,Arial,sans-serif;padding:10px 18px;border:0;border-radius:24px;cursor:pointer}
 #fm-mission button:hover{background:#fff}
 #fm-mission section{display:grid;grid-template-columns:1fr 2.25fr;gap:32px;padding:46px 0;margin:0;border-bottom:1px solid #ffffff25}
 #fm-mission h1,#fm-mission h2{padding:0;margin:0;text-align:left;text-transform:none}
 #fm-mission h2{font:700 clamp(24px,2.2vw,31px)/1.15 Bahnschrift,Arial,sans-serif;letter-spacing:-.025em;color:white}
 #fm-mission h1{color:#f8c165;font:800 13px/1.5 Manrope,Arial,sans-serif;letter-spacing:.11em}
 #fm-mission .wave{display:flex;align-items:center;gap:3px;margin:0 0 16px}
 #fm-mission .wave i{width:3px;background:currentColor;border-radius:3px}
 #fm-mission p{font:inherit;letter-spacing:normal;color:#d6d5d4;margin:0}
 #fm-mission p+p{margin-top:16px}
 #fm-mission strong{display:block;font-size:clamp(27px,3vw,41px);line-height:1.18;letter-spacing:-.04em;color:#fffaf1;margin-bottom:20px;text-wrap:balance}
 #fm-mission a{display:inline;padding:0;margin:0;white-space:normal;text-decoration:underline;text-underline-offset:4px}
 @media(max-width:760px){#fm-mission section{grid-template-columns:1fr;gap:20px;padding:30px 0}#fm-mission p{font-size:17px}}
 header .bar nav a#mission-tab{white-space:nowrap;flex-shrink:0}
 @media(max-width:520px){header .bar nav:has(#mission-tab){gap:1px}header .bar nav:has(#mission-tab) a{padding-inline:2px;min-width:0;font-size:10px;flex:1 0 auto}header .bar nav a#mission-tab{white-space:normal;max-width:55px;text-align:center;line-height:1.15}}
 @media(min-width:981px) and (max-width:1350px){header .bar nav:has(#mission-tab){gap:4px}header .bar nav:has(#mission-tab) a{padding-inline:5px;font-size:12px}}
 </style><div class="inside">
 <div class="controls"><b>FREE<span>MIX</span></b><button type="button" autofocus>Close ×</button></div>
 <section class="mission" aria-labelledby="mission-title"><h1 id="mission-title"><span class="wave" aria-hidden="true"><i style="height:4px"></i><i style="height:23px"></i><i style="height:30px"></i><i style="height:22px"></i><i style="height:7px"></i><i style="height:12px"></i><i style="height:13px"></i><i style="height:7px"></i><i style="height:5px"></i><i style="height:8px"></i><i style="height:18px"></i><i style="height:22px"></i><i style="height:14px"></i><i style="height:12px"></i><i style="height:29px"></i><i style="height:32px"></i><i style="height:19px"></i><i style="height:9px"></i><i style="height:23px"></i><i style="height:23px"></i><i style="height:13px"></i><i style="height:4px"></i><i style="height:6px"></i><i style="height:7px"></i><i style="height:11px"></i><i style="height:5px"></i><i style="height:16px"></i><i style="height:27px"></i><i style="height:26px"></i></span>FREEMIX MISSION STATEMENT</h1><p><strong>FREEMIX exists to give everyone a FREE place to experience art and make their own.</strong> Our mission is to put professional creative tools within reach of anyone with an idea, from the first time they press record to the day they finish a project they’re proud of.</p></section><section><h2>Why I started</h2><div><p>I started FREEMIX because I needed a place to record my music. I’d been recording my songs on BandLab, and when I heard <a href="https://help.bandlab.com/hc/en-us/articles/63415042774553-An-update-to-BandLab-s-Free-Plan" target="_blank" rel="noopener">Studio was leaving the FREE plan</a>, I decided to build a studio of my own.</p>
<p>I built in premium recording and mixing tools and made them FREE. Then I got curious about other parts of music production. I wanted to make my own beats, experiment with sounds and learn how to mix a DJ set. As I explored, I kept building tools for the things I wanted to try.</p>
<p>FREEMIX started as a place to record my own songs. Now it’s a place to explore what else I can create, and I’m happy to share it with you.</p></div></section>
<section><h2>What FREE means</h2><div><p>I want the tools to stay FREE as you get better. You should be able to record your first take and come back years later to fine-tune a mix without hitting a paywall. That means FREE basic and advanced tools, no watermarks and no account required to create on your device. Your local projects stay private on your device.</p></div></section>
<section><h2>What works today</h2><div><p>You can start with a drum pattern in LAB, bring it into STUDIO and record vocals over it. Line up your takes, adjust the volume as the song plays and export the mix as a WAV. Your editable project stays in your browser, and you can download a backup.</p>
<p>Take that track into DECKS to cue it up, match the beat and record a DJ set. Listen in PLAYER with visuals that react to the music. When you’re ready for cover art, open ART LAB to sketch, edit a photo or combine the two in layers.</p></div></section>
<section><h2>Where I’m headed</h2><div><p>I’m building toward a place where one idea can take several forms. I want you to be able to turn a drawing into an animated cover, cut a lyric video to your own track or record a podcast and edit it through the transcript.</p>
<p>I’m working on more control over the canvas, visuals that respond to different parts of a song and a way for two DJs to play together with separate controllers on one computer.</p>
<p>Longer term, I want to bring illustration, comics, 3D modeling and animation into FREEMIX. Whether you’re making your first beat or directing a short film, my goal is to keep the advanced tools FREE, too.</p></div></section>

 </div>`;
 document.body.append(page);
 const link=document.createElement('a');
 link.id='mission-tab';
 link.href='?mission';
 link.setAttribute('aria-haspopup','dialog');
 link.setAttribute('aria-controls',page.id);
 link.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12h3l3-8 5 16 3-8h4"/></svg><span>OUR MISSION</span>';
 const hasMission=()=>new URLSearchParams(location.search).has('mission');
 function sync(){
   if(hasMission()&&!page.open){page.showModal();page.scrollTop=0;}
   else if(!hasMission()&&page.open)page.close();
 }
 function dismiss(){
   if(history.state?.missionFromApp){history.back();return}
   const url=new URL(location.href);url.searchParams.delete('mission');
   history.replaceState(history.state,'',url);sync();
 }
 link.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
   e.preventDefault();
   const url=new URL(location.href);url.searchParams.set('mission','');
   history.pushState({missionFromApp:true},'',url);sync();
 });
 page.querySelector('button').onclick=dismiss;
 page.oncancel=e=>{e.preventDefault();dismiss()};
 page.addEventListener('keydown',e=>e.stopPropagation());
 window.addEventListener('popstate',sync);
 function attach(){
   const art=document.querySelector('header nav a[href="#creator-lab"]');
   if(art&&art.nextElementSibling!==link)art.after(link);
 }
 const root=document.getElementById('root');
 new MutationObserver(()=>{if(!link.isConnected)attach()}).observe(root,{childList:true,subtree:true});
 attach();sync();
})();