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
 #fm-mission #fm-ads{scroll-margin-top:80px}
 #fm-mission .controls .ad-link{margin-left:auto;margin-right:18px;font:700 14px Manrope,Arial,sans-serif;text-decoration:none;padding:10px 0}
 #fm-mission .ad-link:hover{text-decoration:underline}
 #fm-mission .sponsor-contact{padding-top:22px;border-top:1px solid #ffffff28;overflow-wrap:anywhere}
 #fm-mission .sponsor-contact a{font-weight:700;overflow-wrap:anywhere}
 #fm-mission details{margin:0;border:0;border-top:1px solid #ffffff28;background:none;padding:0}
 #fm-mission details:first-of-type{margin-top:26px}
 #fm-mission summary{display:list-item;cursor:pointer;font-weight:700;color:#fffaf1;line-height:1.45;padding:17px 0}
 #fm-mission summary::marker,#fm-mission summary:hover,#fm-mission details[open] summary{color:#f8c165}
 #fm-mission details p:last-child{padding-bottom:22px}
 @media(max-width:370px){#fm-mission .controls .ad-link{margin-right:10px;font-size:13px}#fm-mission .controls button{padding:9px 12px}}
 </style>`;
 document.body.append(page);
 // Keep the navigation styles active but defer the long article until first open.
 function prepare(){
   if(page.querySelector(".inside"))return;
   page.insertAdjacentHTML("beforeend",`<div class="inside">
 <div class="controls"><b>FREE<span>MIX</span></b><a class="ad-link" href="?mission=ads">Ad Policy</a><button type="button" autofocus>Close ×</button></div>
 <section class="mission" aria-labelledby="mission-title"><h1 id="mission-title"><span class="wave" aria-hidden="true"><i style="height:4px"></i><i style="height:23px"></i><i style="height:30px"></i><i style="height:22px"></i><i style="height:7px"></i><i style="height:12px"></i><i style="height:13px"></i><i style="height:7px"></i><i style="height:5px"></i><i style="height:8px"></i><i style="height:18px"></i><i style="height:22px"></i><i style="height:14px"></i><i style="height:12px"></i><i style="height:29px"></i><i style="height:32px"></i><i style="height:19px"></i><i style="height:9px"></i><i style="height:23px"></i><i style="height:23px"></i><i style="height:13px"></i><i style="height:4px"></i><i style="height:6px"></i><i style="height:7px"></i><i style="height:11px"></i><i style="height:5px"></i><i style="height:16px"></i><i style="height:27px"></i><i style="height:26px"></i></span>FREEMIX MISSION STATEMENT</h1><p><strong>FREEMIX gives everyone a FREE place to make music and visual art.</strong> Our mission is to keep the tools you need within reach as your skills grow. You can write your first verse, produce the track and design the cover in one browser, with no account, watermark or paywall.</p></section><section><h2>Why I Started</h2><div><p>I started FREEMIX because I needed a place to record my music. I’d been recording my songs on BandLab, and when I heard <a href="https://help.bandlab.com/hc/en-us/articles/63415042774553-An-update-to-BandLab-s-Free-Plan" target="_blank" rel="noopener">Studio was leaving the FREE plan</a>, I decided to build a studio of my own.</p>
<p>I built in premium recording and mixing tools and made them FREE. Then I got curious about other parts of music production. I wanted to make my own beats, experiment with sounds and learn how to mix a DJ set. As I explored, I kept building tools for the things I wanted to try.</p>
<p>FREEMIX started as a place to record my own songs. Now it’s a place to explore what else I can create, and I’m happy to share it with you.</p></div></section>
<section><h2>What FREE Means</h2><div><p>I want the tools to stay FREE as you get better. You should be able to record your first take and come back years later to fine-tune a mix without hitting a paywall. That means FREE basic and advanced tools, no watermarks and no account required to create on your device. Your local projects stay private on your device.</p></div></section>
<section id="fm-ads" aria-labelledby="fm-ads-title">
<h2 id="fm-ads-title" tabindex="-1">Our Ad Policy</h2>
<div>
<p>FREEMIX doesn’t run ads today. If we introduce ads, they may appear as clearly labeled side banners on any page, including active creative workspaces. Sponsorships would help keep the tools FREE.</p>
<p>Ads will be limited in creative workspaces and will never affect your creative workflow. At most, you’ll see one silent, static banner in unused side space. If it would take space away from your work, cover a control or slow anything down, it won’t appear.</p>
<p>You’ll never have to interact with an ad to use a tool, save a project or export your work. Music will play without interruption, and offline features will work without loading ads.</p>
<details><summary>Where Could Ads Appear?</summary>
<p>Every page is eligible, including HOME, MY PROJECTS, STUDIO, LAB, DECKS, PLAYER, ART LAB and OUR MISSION. Banners would sit beside the content. If there isn’t enough room, we’ll leave the banner out.</p>
<p>We’d normally show one banner at a time, with no automatic refreshes at launch. We’d review feedback and performance before expanding.</p></details>
<details><summary>What’s Off Limits?</summary>
<p>No fullscreen pop-ups, forced redirects, unskippable videos or autoplay sound. No ads disguised as tools. We won’t put watermarks on your work or restrict features because you use an ad blocker.</p></details>
<details><summary>What About My Privacy?</summary>
<p>Sponsorships would match the page you’re viewing. For example, a music equipment maker could sponsor a sound library. We won’t sell your personal data or upload private recordings, artwork or projects for advertising.</p></details>
<details><summary>How Would Sponsorships Help?</summary>
<p>Hosting and security come first. If sponsorships cover those costs, we’d put additional funding toward bringing FREEMIX to more devices, expanding creative libraries and supporting optional services such as cloud storage and collaboration.</p></details>
<p class="sponsor-contact">For sponsorship inquiries, email <a href="mailto:freemusicfreegame@gmail.com">freemusicfreegame@gmail.com</a>.</p>
</div></section>
<section><h2>What Works Today</h2><div><p>FREEMIX gives you a creative workspace to take an idea from the first lyric to the finished song and its artwork.</p>
<p>Start in BARS with songwriting suggestions, rhyme tools and original song ideas. Explore FREEPLAY with music-reactive clouds and an interactive globe that inspires you to write.</p>
<p>Build beats in LAB, record melodies with a MIDI keyboard and draw notes directly into the piano roll. Bring everything into STUDIO to record vocals, arrange tracks, mix and export your music.</p>
<p>Organize your music in PLAYER or mix your own library in DJ with automatic BPM detection, color-coded song sections, vinyl scratching, controller support and live recording.</p>
<p>Create your own cover in ART LAB with drawing tools, photo editing, editable layers, text effects, vector shapes and professional color controls.</p>
<p>Everything runs in your browser. No account, subscription, watermark or paywall.</p></div></section>
<section><h2>Where I’m Headed</h2><div><p>I want FREEMIX to become a complete creative platform where anyone can turn an idea into something they're proud to share, regardless of their experience or budget.</p>
<p>I'm working toward more powerful music production, smarter on-device creative tools, more accurate audio analysis and a mobile experience designed specifically for creators.</p>
<p>I also want to expand beyond music. Animated album covers, synchronized lyric videos, podcast editing, digital illustration, comics, 3D modeling and animation are all part of the bigger vision.</p>
<p>I want someone to discover FREEMIX while making their first beat and still find reasons to use it years later as an experienced creator.</p>
<p><strong>The tools will keep getting better. Access to them will stay FREE.</strong></p></div></section>

 </div>`);
   page.querySelector("button").onclick=dismiss;
   page.querySelector(".ad-link").onclick=openAds;
 }
 const link=document.createElement('a');
 link.id='mission-tab';
 link.href='?mission';
 link.setAttribute('aria-haspopup','dialog');
 link.setAttribute('aria-controls',page.id);
 link.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12h3l3-8 5 16 3-8h4"/></svg><span>OUR MISSION</span>';
 const hasMission=()=>new URLSearchParams(location.search).has('mission');
 function showAds(){
   page.querySelector('#fm-ads-title').focus({preventScroll:true});
   page.querySelector('#fm-ads').scrollIntoView({block:'start'});
 }
 function openAds(e){
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();showAds();
 };
 function sync(){
   if(hasMission()&&!page.open){prepare();page.showModal();page.scrollTop=0;if(new URLSearchParams(location.search).get('mission')==='ads')showAds();}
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