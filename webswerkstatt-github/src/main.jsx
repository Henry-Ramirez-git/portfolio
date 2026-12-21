import React,{useState,useEffect,useRef} from 'react';import {createRoot} from 'react-dom/client'
import '@fontsource-variable/schibsted-grotesk';import './styles.css'
import {T} from './content.js';import {IMPRINT,PRIVACY} from './legal.js';import {EMAILJS} from './config.js'
const IMG=['/platzhalter/projekt-1.svg','/platzhalter/projekt-2.svg','/platzhalter/projekt-3.svg']
const read=(k,d)=>{try{return localStorage.getItem(k)||d}catch{return d}}
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const here=()=>window.PREVIEW?location.hash.slice(1)||'/':location.pathname
function App(){
 const [path,setPath]=useState(here),[lang,setLang]=useState(()=>read('lang','de'))
 const [theme,setTheme]=useState(()=>read('theme',matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))
 const [menu,setMenu]=useState(false),[gear,setGear]=useState(false),[state,setState]=useState('')
 const dlg=useRef(),t=T[lang]
 useEffect(()=>{const f=()=>setPath(here());addEventListener('popstate',f);addEventListener('hashchange',f);const k=e=>e.key==='Escape'&&(setGear(false),setMenu(false));addEventListener('keydown',k);return()=>{removeEventListener('popstate',f);removeEventListener('hashchange',f);removeEventListener('keydown',k)}},[])
 useEffect(()=>{document.documentElement.dataset.theme=theme;save('theme',theme)},[theme])
 useEffect(()=>{document.documentElement.lang=lang;save('lang',lang)},[lang])
 useEffect(()=>{scrollTo(0,0);setMenu(false);setGear(false)},[path])
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),o.unobserve(e.target))),{threshold:.12});document.querySelectorAll('.r:not(.in)').forEach(e=>o.observe(e));return()=>o.disconnect()},[path,lang])
 const A=({to,children,...p})=><a href={window.PREVIEW?'#'+to:to} aria-current={path===to?'page':undefined} {...p} onClick={e=>{if(window.PREVIEW||e.metaKey||e.ctrlKey)return;e.preventDefault();history.pushState(null,'',to);setPath(to)}}>{children}</a>
 const open=()=>{setMenu(false);setState('');dlg.current.showModal()}
 const send=async e=>{e.preventDefault();const form=e.target,d=Object.fromEntries(new FormData(form));if(d.website)return;setState('busy')
  try{const r=await fetch('https://api.emailjs.com/api/v1.0/email/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...EMAILJS,template_params:d})});if(!r.ok)throw 0;form.reset();setState('ok')}catch{setState('err')}}
 const Btn=()=><button className="btn" onClick={open}>{t.contact}</button>
 const Services=()=><section className="wrap split"><h2>{t.sh}</h2><ul className="rows">{t.s.map(([n,d])=><li key={n} className="r"><h3>{n}</h3><p>{d}</p></li>)}</ul></section>
 const Work=({n,h:H='h2'})=><section className="wrap"><div className="head"><H>{t.ph}</H>{n<3&&<A to="/produkte" className="link">{t.all}</A>}</div><div className="work">{t.pr.slice(0,n).map(([a,b],i)=><figure key={a} className="r"><div className="frame"><img src={IMG[i]} alt={a} width="1600" height="1000"/></div><figcaption><h3>{a}</h3><p>{b}</p></figcaption></figure>)}</div></section>
 const Legal=({title,data})=><article className="wrap legal"><h1>{title}</h1>{t.legal&&<p>{t.legal}</p>}<div lang="de">{data.map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}</div></article>
 const page=path==='/leistungen'?<div className="top">{Services()}</div>:path==='/produkte'?<div className="top">{Work({n:3,h:'h1'})}</div>:path==='/impressum'?<Legal title={t.imprint} data={IMPRINT}/>:path==='/datenschutz'?<Legal title={t.privacy} data={PRIVACY}/>:<>
  <section className="wrap hero"><div><h1>{t.h}</h1><p className="lead">{t.p}</p><div className="actions">{Btn()}<A to="/produkte" className="link">{t.see}</A></div></div><div className="stage" aria-hidden="true"><i className="mark"/></div></section>
  {Services()}{Work({n:2})}
  <section className="wrap"><h2>{t.wh}</h2><ol className="steps">{t.w.map(([a,b])=><li key={a} className="r"><h3>{a}</h3><p>{b}</p></li>)}</ol></section>
  <section className="wrap split"><h2>{t.ah}</h2><p className="lead">{t.a}</p></section></>
 return <>
  <header><div className="wrap bar"><A to="/" className="brand"><i className="mark"/>Webswerkstatt</A>
   <nav className={menu?'open':''}><A to="/leistungen">{t.nav[0]}</A><A to="/produkte">{t.nav[1]}</A><button className="btn small" onClick={open}>{t.contact}</button></nav>
   <button className="icon" aria-label={t.set} aria-expanded={gear} onClick={()=>{setGear(!gear);setMenu(false)}}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="3"/><path d="M10.3 2h3.4l.5 2.6 1.6.9 2.5-.9 1.7 3-2 1.7v1.9l2 1.7-1.7 3-2.5-.9-1.6.9-.5 2.6h-3.4l-.5-2.6-1.6-.9-2.5.9-1.7-3 2-1.7V9.3l-2-1.7 1.7-3 2.5.9 1.6-.9z"/></svg></button>
   <button className="icon burger" aria-label={t.menu} aria-expanded={menu} onClick={()=>{setMenu(!menu);setGear(false)}}><b/><b/></button>
   {gear&&<div className="pop"><p>{t.lang}</p><div>{[['de','Deutsch'],['en','English']].map(([v,l])=><button key={v} aria-pressed={lang===v} onClick={()=>setLang(v)}>{l}</button>)}</div><p>{t.theme}</p><div>{['light','dark'].map((v,i)=><button key={v} aria-pressed={theme===v} onClick={()=>setTheme(v)}>{t.modes[i]}</button>)}</div></div>}
  </div></header>
  <main key={path}>{page}</main>
  <footer><div className="wrap"><h2>{t.cta}</h2>{Btn()}<div className="foot"><span>© {new Date().getFullYear()} Webswerkstatt UG (haftungsbeschränkt)</span><A to="/impressum">{t.imprint}</A><A to="/datenschutz">{t.privacy}</A></div></div></footer>
  <dialog ref={dlg} aria-label={t.contact} onClick={e=>e.target===dlg.current&&dlg.current.close()}><form onSubmit={send}>
   <div className="head"><h2>{t.contact}</h2><button type="button" className="link" onClick={()=>dlg.current.close()}>{t.close}</button></div>
   {['from_name','reply_to','topic','message'].map((n,i)=><label key={n}>{t.f[i]}{i===3?<textarea name={n} rows="4" required/>:i===2?<select name={n}>{t.s.map(([s])=><option key={s}>{s}</option>)}</select>:<input name={n} type={i?'email':'text'} autoComplete={i?'email':'name'} required/>}</label>)}
   <input name="website" className="trap" tabIndex="-1" autoComplete="off" aria-hidden="true"/>
   <small>{t.priv} <span onClick={()=>dlg.current.close()}><A to="/datenschutz">{t.privacy}</A></span>.</small>
   <button className="btn" disabled={state==='busy'}>{state==='busy'?t.busy:t.send}</button><p role="status">{t[state==='busy'?'':state]}</p></form></dialog>
 </>}
createRoot(document.getElementById('root')).render(<App/>)
