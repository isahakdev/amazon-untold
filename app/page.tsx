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
 next:{en:'Next chapter →',bn:'পরের অধ্যায় →'}};
export default function Page(){
 const [lang,setLang]=useState<Lang>('en');const [dark,setDark]=useState(false);const [view,setView]=useState('home');
 useEffect(()=>{const l=localStorage.getItem('amazon-untold-lang-v1');if(l==='bn'||l==='en')setLang(l);
  const d=localStorage.getItem('amazon-untold-theme-v1');if(d)setDark(d==='dark');
  const h=location.hash.replace('#','');if(chapters.some(c=>c.id===h))setView(h);},[]);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('amazon-untold-theme-v1',dark?'dark':'light')},[dark]);
 useEffect(()=>{localStorage.setItem('amazon-untold-lang-v1',lang);document.documentElement.lang=lang},[lang]);
 const go=(v:string)=>{setView(v);history.replaceState(null,'',v==='home'?'#':'#'+v);window.scrollTo({top:0,behavior:'smooth'})};
 const ch=chapters.find(c=>c.id===view);const idx=ch?chapters.indexOf(ch):-1;
 return <div>
 <header><div className="bar">
  <div className="logo" onClick={()=>go('home')}>🌿 Amazon <span>Untold</span></div><div className="spacer"/>
  <button className={lang==='en'?'on':''} onClick={()=>setLang('en')}>EN</button>
  <button className={lang==='bn'?'on':''} onClick={()=>setLang('bn')}>বাংলা</button>
  <button onClick={()=>setDark(!dark)} aria-label="theme">{dark?'☀️':'🌙'}</button></div>
  <nav><button className={view==='home'?'on':''} onClick={()=>go('home')}>{T.home[lang]}</button>
  {chapters.map(c=><button key={c.id} className={view===c.id?'on':''} onClick={()=>go(c.id)}>{c.icon} {c.title[lang]}</button>)}</nav>
 </header>
 {!ch&&<main>
  <section className="hero"><img src={IMAGES.hero} alt="Amazon river through rainforest"/>
   <div className="heroIn"><div className="kicker">{T.heroK[lang]}</div><h1>{T.heroT[lang]}</h1>
   <p className="lead">{T.heroL[lang]}</p>
   <button className="on" onClick={()=>document.getElementById('chapters')?.scrollIntoView({behavior:'smooth'})}>{T.start[lang]}</button>
   <div className="credit">Photo: IFLScience</div></div></section>
  <section className="wrap"><h2>{T.introH[lang]}</h2><p className="lead muted">{T.introP[lang]}</p></section>
  <section className="wrap" id="chapters"><h2>{T.explore[lang]}</h2><div className="grid">
   {chapters.map(c=><article className="card" key={c.id} onClick={()=>go(c.id)}>
    <img src={c.img} alt={c.title.en}/><div><div>{c.icon}</div><h3>{c.title[lang]}</h3>
    <p className="muted">{c.tag[lang]}</p><p className="muted">{c.intro[lang]}</p></div></article>)}
  </div></section>
  <section className="wrap"><h2>{T.tlH[lang]}</h2><div className="timeline">
   {timeline.map((t,i)=><div className="tl" key={i}><strong>{t.y[lang]}</strong><span className="muted">{t.t[lang]}</span></div>)}
  </div></section>
  <section className="wrap"><h2>{T.faqH[lang]}</h2>
   {faq.map((f,i)=><details key={i}><summary>{f.q[lang]}</summary><p className="muted">{f.a[lang]}</p></details>)}
   <h2 style={{marginTop:44}}>{T.srcH[lang]}</h2><p className="lead muted">{T.srcP[lang]}</p>
   <h2 style={{marginTop:44}}>{T.aboutH[lang]}</h2><p className="lead muted">{T.aboutP[lang]}</p>
  </section>
 </main>}
 {ch&&<main>
  <section className="chapHero"><img src={ch.img} alt={ch.title.en}/>
   <div className="over"><div><div className="kicker">{ch.icon} {ch.tag[lang]}</div><h2>{ch.title[lang]}</h2>
   <div className="credit">{ch.credit}</div></div></div></section>
  <article className="article"><button onClick={()=>go('home')}>{T.back[lang]}</button>
   <p className="lead">{ch.intro[lang]}</p>
   {ch.sections.map((s,i)=><div key={i}><h3>{s.h[lang]}</h3><p>{s.p[lang]}</p></div>)}
   <h3>{T.facts[lang]}</h3>{ch.facts[lang].map((f,i)=><div className="fact" key={i}>{f}</div>)}
   <p style={{marginTop:36}}><button className="on" onClick={()=>go(chapters[(idx+1)%chapters.length].id)}>{T.next[lang]} {chapters[(idx+1)%chapters.length].title[lang]}</button></p>
  </article>
 </main>}
 <footer>🌿 Amazon Untold — {lang==='en'?'by Isahak Ali':'ইসাহাক আলী'}<br/>
  <a href="https://amazonuntoldisahak.wordpress.com/">WordPress</a> · <a href="https://github.com/isahakdev">GitHub</a> · <a href="https://isahakdev.github.io/isahak-ali-3d-portfolio/">3D Portfolio</a>
 </footer></div>}
