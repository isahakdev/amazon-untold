'use client';
import {useEffect,useState} from 'react';
import {chapters,timeline,faq,IMAGES,Lang} from './chapters';
const T={
 home:{en:'Home',bn:'হোম'},explore:{en:'Explore the chapters',bn:'অধ্যায়গুলো ঘুরে দেখো'},
 heroK:{en:'Unknown stories of the rainforest',bn:'বৃষ্টিবনের অজানা গল্প'},
 heroT:{en:'Amazon Untold',bn:'এমাজন বনের অজানা গল্প'},
 heroL:{en:'Rivers that make their own rain. Cities hidden under trees. Peoples who guard the forest, legends that guard its rules. A detailed, realistic journey — chapter by chapter.',bn:'নিজের বৃষ্টি নিজে তৈরি করা নদী। গাছের নিচে লুকানো শহর। বন রক্ষা করা মানুষ, বনের নিয়ম রক্ষা করা কিংবদন্তি। অধ্যায়ে অধ্যায়ে বিস্তারিত, বাস্তবসম্মত যাত্রা।'},
 start:{en:'Start exploring ↓',bn:'ঘোরা শুরু করো ↓'},
 introH:{en:'A forest that is also a library',bn:'বন, আবার গ্রন্থাগারও'},
 introP:{en:'Every chapter below is a separate themed page: open one, read deeply, then return for the next. Facts are kept realistic, estimates are labelled as estimates, and legends are honoured as legends — never dressed up as proof.',bn:'নিচের প্রতিটি অধ্যায় আলাদা থিমের পেজ: একটি খোলো, গভীরে পড়ো, তারপর পরেরটির জন্য ফিরে এসো। তথ্য বাস্তবসম্মত রাখা হয়েছে, হিসাবকে হিসাব বলেই চিহ্নিত করা হয়েছে, আর কিংবদন্তিকে কিংবদন্তি হিসেবেই সম্মান করা হয়েছে — প্রমাণ সাজিয়ে নয়।'},
 tlH:{en:'Through time',bn:'সময়ের মধ্য দিয়ে'},faqH:{en:'Questions, answered honestly',bn:'প্রশ্ন, সৎ উত্তর'},
 srcH:{en:'Sources & reading',bn:'সূত্র ও পড়া'},
 srcP:{en:'Built from widely reported research and reference material on Amazon ecology, archaeology and Indigenous rights (including WWF, Amazon Watch, Survival International, Mongabay and peer-reviewed LiDAR and deforestation studies). Figures that vary by method are described as estimates. Photos are credited on each chapter.',bn:'এমাজনের পরিবেশ, প্রত্নতত্ত্ব ও আদিবাসী অধিকার নিয়ে বহুল প্রতিবেদিত গবেষণা ও রেফারেন্স থেকে তৈরি (WWF, Amazon Watch, Survival International, Mongabay এবং পিয়ার-রিভিউ করা লাইডার ও বন-উজাড় গবেষণাসহ)। পদ্ধতিভেদে বদলানো সংখ্যাকে হিসাব বলেই বর্ণনা করা হয়েছে। প্রতিটি অধ্যায়ে ছবির কৃতিত্ব দেওয়া আছে।'},
 aboutH:{en:'About this site',bn:'এই সাইট সম্পর্কে'},
 aboutP:{en:'Amazon Untold is a storytelling and learning project by Isahak Ali, a web developer from Dinajpur, Bangladesh, building modern websites with AI. Also live on WordPress.',bn:'Amazon Untold ইসাহাক আলীর গল্প বলা ও শেখার প্রকল্প — দিনাজপুর, বাংলাদেশের ওয়েব ডেভেলপার, AI দিয়ে আধুনিক ওয়েবসাইট বানান। WordPress-এও লাইভ আছে।'},
 back:{en:'← All chapters',bn:'← সব অধ্যায়'},facts:{en:'Worth knowing',bn:'জেনে রাখা ভালো'},
 next:{en:'Next chapter →',bn:'পরের অধ্যায় →'},
 chapters:{en:'Chapters',bn:'অধ্যায়'},timeline:{en:'Timeline',bn:'সময়রেখা'},faq:{en:'FAQ',bn:'প্রশ্নোত্তর'},sources:{en:'Sources',bn:'সূত্র'},about:{en:'About',bn:'সম্পর্কে'},
 menu:{en:'Menu',bn:'মেনু'},close:{en:'Close menu',bn:'মেনু বন্ধ করো'},top:{en:'Back to top',bn:'উপরে ফিরে যাও'},
 tagline:{en:'Unknown stories of the rainforest',bn:'বৃষ্টিবনের অজানা গল্প'},
 footAbout:{en:'A detailed, realistic journey through the Amazon — rivers, wildlife, peoples, history, plants, legends and conservation.',bn:'এমাজনের মধ্য দিয়ে বিস্তারিত, বাস্তবসম্মত যাত্রা — নদী, বন্যপ্রাণী, মানুষ, ইতিহাস, গাছপালা, কিংবদন্তি ও সংরক্ষণ।'},
 exploreH:{en:'Explore',bn:'ঘুরে দেখো'},authorH:{en:'Author',bn:'লেখক'},
 authorP:{en:'Isahak Ali — web developer from Dinajpur, Bangladesh, building modern websites with AI.',bn:'ইসাহাক আলী — দিনাজপুর, বাংলাদেশের ওয়েব ডেভেলপার, AI দিয়ে আধুনিক ওয়েবসাইট বানান।'},
 read:{en:'Read chapter',bn:'অধ্যায়টি পড়ো'},skip:{en:'Skip to content',bn:'মূল লেখায় যাও'},
 storyE:{en:'The story',bn:'গল্পটি'},chapE:{en:'Chapters',bn:'অধ্যায়'},timeE:{en:'Timeline',bn:'সময়রেখা'},faqE:{en:'Questions',bn:'প্রশ্ন'},srcE:{en:'Trust & sources',bn:'আস্থা ও সূত্র'},aboutE:{en:'The author',bn:'লেখক'},nextE:{en:'Continue reading',bn:'পড়া চালিয়ে যাও'},
 rights:{en:'Amazon Untold. Facts kept realistic; legends honoured as legends.',bn:'Amazon Untold। তথ্য বাস্তবসম্মত; কিংবদন্তি কিংবদন্তি হিসেবেই সম্মানিত।'}};
const I={
 leaf:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 4 13c0-4 3-8 9-9 3.5-.6 7 0 7 0s-.4 4.5-1.6 8C16.6 16.6 14 20 11 20Z"/><path d="M4 21c4-6 8-10 12-12"/></svg>,
 sun:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>,
 moon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>,
 menu:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>,
 close:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>};
export default function Page(){
 const [lang,setLang]=useState<Lang>('en');const [dark,setDark]=useState(false);const [view,setView]=useState('home');const [menu,setMenu]=useState(false);const [scrolled,setScrolled]=useState(false);const [progress,setProgress]=useState(0);
 useEffect(()=>{const l=localStorage.getItem('amazon-untold-lang-v1');if(l==='bn'||l==='en')setLang(l);
  setDark(document.documentElement.dataset.theme==='dark');
  const h=location.hash.replace('#','');if(chapters.some(c=>c.id===h))setView(h);},[]);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('amazon-untold-theme-v1',dark?'dark':'light')},[dark]);
 useEffect(()=>{localStorage.setItem('amazon-untold-lang-v1',lang);document.documentElement.lang=lang},[lang]);
 useEffect(()=>{const on=()=>{setScrolled(window.scrollY>24);const h=document.documentElement;const max=h.scrollHeight-h.clientHeight;setProgress(max>0?Math.min(100,window.scrollY/max*100):0)};on();window.addEventListener('scroll',on,{passive:true});return()=>window.removeEventListener('scroll',on)},[]);
 const go=(v:string)=>{setMenu(false);setView(v);history.replaceState(null,'',v==='home'?'#':'#'+v);window.scrollTo({top:0,behavior:'smooth'})};
 const goSection=(id:string)=>{setMenu(false);const scroll=()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'});if(view!=='home'){setView('home');history.replaceState(null,'','#');setTimeout(scroll,80)}else scroll()};
 const sections:[string,string][]=[['chapters',T.chapters[lang]],['timeline',T.timeline[lang]],['faq',T.faq[lang]],['sources',T.sources[lang]],['about',T.about[lang]]];
 useEffect(()=>{const els=document.querySelectorAll('.reveal');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(e=>io.observe(e));return()=>io.disconnect()},[view,lang]);
 const ch=chapters.find(c=>c.id===view);const idx=ch?chapters.indexOf(ch):-1;
 return <div>
 <a className="skip" href="#main">{T.skip[lang]}</a>
 <header className={scrolled?'scrolled':''}><div className="progress" style={{width:progress+'%'}} aria-hidden="true"/>
  <div className="bar">
   <button type="button" className="brand" onClick={()=>go('home')} aria-label="Amazon Untold — home">
    <span className="brandMark" aria-hidden="true">{I.leaf}</span>
    <span className="brandText"><strong>Amazon <em>Untold</em></strong><small>{T.tagline[lang]}</small></span>
   </button>
   <nav className="deskNav" aria-label="Sections">
    <button type="button" className={view==='home'?'on':''} onClick={()=>go('home')}>{T.home[lang]}</button>
    {sections.map(([id,label])=><button type="button" key={id} onClick={()=>goSection(id)}>{label}</button>)}
   </nav>
   <div className="spacer"/>
   <div className="seg" role="group" aria-label="Language">
    <button type="button" className={lang==='en'?'on':''} aria-pressed={lang==='en'} onClick={()=>setLang('en')}>EN</button>
    <button type="button" className={lang==='bn'?'on':''} aria-pressed={lang==='bn'} onClick={()=>setLang('bn')}><span className="bnFull">বাংলা</span><span className="bnShort" aria-hidden="true">বাং</span></button>
   </div>
   <button type="button" className="iconBtn" onClick={()=>setDark(!dark)} aria-pressed={dark} aria-label={dark?(lang==='bn'?'হালকা থিম':'Light theme'):(lang==='bn'?'রাতের থিম':'Dark / night theme')} title={dark?'Light':'Dark'}>{dark?I.sun:I.moon}</button>
   <button type="button" className="iconBtn burger" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu?T.close[lang]:T.menu[lang]}>{menu?I.close:I.menu}</button>
  </div>
  <nav className="chapterStrip" aria-label="Chapters">
   {chapters.map(c=><button type="button" key={c.id} className={view===c.id?'on':''} aria-current={view===c.id?'page':undefined} onClick={()=>go(c.id)}>{c.icon} {c.title[lang]}</button>)}
  </nav>
  {menu&&<div className="mobileMenu" id="mobile-menu">
   <nav aria-label="Sections">
    <button type="button" className={view==='home'?'on':''} onClick={()=>go('home')}>{T.home[lang]}</button>
    {sections.map(([id,label])=><button type="button" key={id} onClick={()=>goSection(id)}>{label}</button>)}
   </nav>
   <p className="menuHead">{T.chapters[lang]}</p>
   <nav className="menuChapters" aria-label="Chapters">
    {chapters.map(c=><button type="button" key={c.id} className={view===c.id?'on':''} onClick={()=>go(c.id)}><span aria-hidden="true">{c.icon}</span> {c.title[lang]}</button>)}
   </nav>
  </div>}
 </header>
 {!ch&&<main id="main">
  <section className="hero"><img src={IMAGES.hero} alt="Amazon river through rainforest"/>
   <div className="heroIn"><p className="eyebrow light"><span/>{T.heroK[lang]}</p><h1>{T.heroT[lang]}</h1>
   <p className="lead">{T.heroL[lang]}</p>
   <div className="heroCtas"><button className="cta" onClick={()=>document.getElementById('chapters')?.scrollIntoView({behavior:'smooth'})}>{T.start[lang]}</button>
   <button className="cta ghostLight" onClick={()=>goSection('timeline')}>{T.timeline[lang]}</button></div>
   <div className="credit">Photo: IFLScience</div></div></section>
  <section className="wrap introWrap reveal"><p className="eyebrow"><span/>{T.storyE[lang]}</p><h2>{T.introH[lang]}</h2><p className="lead muted">{T.introP[lang]}</p></section>
  <section className="wrap" id="chapters"><div className="secHead reveal"><p className="eyebrow"><span/>{T.chapE[lang]}</p><h2>{T.explore[lang]}</h2></div><div className="grid">
   {chapters.map((c,i)=><article className={'card reveal'+(i===0?' featured':'')} key={c.id} onClick={()=>go(c.id)}>
    <div className="cardMedia"><img src={c.img} alt={c.title.en} loading="lazy"/><span className="cardIcon" aria-hidden="true">{c.icon}</span></div>
    <div className="cardBody"><p className="eyebrow small"><span/>{c.tag[lang]}</p><h3>{c.title[lang]}</h3>
    <p className="muted cardIntro">{c.intro[lang]}</p>
    <button type="button" className="readLink" onClick={e=>{e.stopPropagation();go(c.id)}}>{T.read[lang]} <span aria-hidden="true">→</span></button></div></article>)}
  </div></section>
  <section className="wrap" id="timeline"><div className="secHead reveal"><p className="eyebrow"><span/>{T.timeE[lang]}</p><h2>{T.tlH[lang]}</h2></div><div className="timeline">
   {timeline.map((t,i)=><div className="tl reveal" key={i}><strong>{t.y[lang]}</strong><span className="muted">{t.t[lang]}</span></div>)}
  </div></section>
  <section className="wrap" id="faq"><div className="secHead reveal"><p className="eyebrow"><span/>{T.faqE[lang]}</p><h2>{T.faqH[lang]}</h2></div>
   {faq.map((f,i)=><details className="reveal" key={i}><summary>{f.q[lang]}</summary><p className="muted">{f.a[lang]}</p></details>)}
   <div className="duo">
    <div className="reveal" id="sources"><p className="eyebrow"><span/>{T.srcE[lang]}</p><h2 className="duoH">{T.srcH[lang]}</h2><p className="muted duoP">{T.srcP[lang]}</p></div>
    <div className="reveal" id="about"><p className="eyebrow"><span/>{T.aboutE[lang]}</p><h2 className="duoH">{T.aboutH[lang]}</h2><p className="muted duoP">{T.aboutP[lang]}</p></div>
   </div>
  </section>
 </main>}
 {ch&&<main id="main">
  <section className="chapHero"><img src={ch.img} alt={ch.title.en}/>
   <div className="over"><div><p className="eyebrow light"><span/>{ch.icon} {ch.tag[lang]}</p><h2>{ch.title[lang]}</h2>
   <div className="credit">{ch.credit}</div></div></div></section>
  <article className="article"><button type="button" className="pillGhost" onClick={()=>go('home')}>{T.back[lang]}</button>
   <p className="lead drop">{ch.intro[lang]}</p>
   {ch.sections.map((s,i)=><section className="chapSec reveal" key={i}><h3>{s.h[lang]}</h3><p>{s.p[lang]}</p></section>)}
   <div className="factsBox reveal"><p className="eyebrow"><span/>{T.facts[lang]}</p>
   {ch.facts[lang].map((f,i)=><div className="fact" key={i}>{f}</div>)}</div>
   <button type="button" className="nextBanner reveal" onClick={()=>go(chapters[(idx+1)%chapters.length].id)}>
    <img src={chapters[(idx+1)%chapters.length].img} alt="" loading="lazy"/>
    <span className="nextIn"><span className="eyebrow light"><span/>{T.nextE[lang]}</span>
    <strong>{chapters[(idx+1)%chapters.length].title[lang]}</strong>
    <span className="nextCta">{T.next[lang]}</span></span></button>
  </article>
 </main>}
 <footer>
  <div className="footGrid">
   <div className="footBrand">
    <button type="button" className="brand footBrandBtn" onClick={()=>go('home')} aria-label="Amazon Untold — home">
     <span className="brandMark" aria-hidden="true">{I.leaf}</span>
     <span className="brandText"><strong>Amazon <em>Untold</em></strong><small>{T.tagline[lang]}</small></span>
    </button>
    <p>{T.footAbout[lang]}</p>
   </div>
   <nav aria-label="Footer chapters"><h3>{T.exploreH[lang]}</h3>
    <button type="button" onClick={()=>go('home')}>{T.home[lang]}</button>
    {chapters.map(c=><button type="button" key={c.id} onClick={()=>go(c.id)}>{c.icon} {c.title[lang]}</button>)}
   </nav>
   <div><h3>{T.authorH[lang]}</h3><p>{T.authorP[lang]}</p>
    <p className="footLinks">
     <a href="https://isahakdev.github.io/isahak-ali-3d-portfolio/">3D Portfolio</a>
     <a href="https://github.com/isahakdev">GitHub</a>
     <a href="https://www.linkedin.com/in/md-isahak-ali">LinkedIn</a>
     <a href="https://amazonuntoldisahak.wordpress.com/">WordPress</a>
    </p>
    <h3>{T.sources[lang]}</h3><p className="footSrc">{T.srcP[lang]}</p>
   </div>
  </div>
  <div className="footBottom"><span>© {new Date().getFullYear()} {T.rights[lang]}</span>
   <button type="button" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>↑ {T.top[lang]}</button></div>
 </footer>
 {scrolled&&<button type="button" className="toTop" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label={T.top[lang]} title={T.top[lang]}>↑</button>}</div>}
