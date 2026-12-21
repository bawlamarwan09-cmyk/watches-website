'use client'
import {useState,useRef,useEffect} from 'react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
if(typeof window!=='undefined')gsap.registerPlugin(ScrollTrigger)
const names=['Teal','Chocolate','Midnight','Ivory'],pics=names.map((_,i)=>'/pic'+i+'.webp')
const articles=
['ÉVARO began with a simple design question. What would a watch look like if it could move from a morning meeting to a late dinner? Our answer pairs a softly squared case with a ribbed dial and a strap in the same shade.','Start with the colours you wear most. Chocolate picks up brown leather and warm tailoring. Midnight sits quietly against denim. Try Ivory with linen or Teal against a plain white cuff. Check that you can read the hands at a glance in both daylight and softer indoor light.','Wrap a strip of paper just above your wrist bone and mark where the ends meet. Measure the strip flat, then compare it with the strap range before ordering. The case should sit within the edges of your wrist. Flex your hand to check that the crown moves freely.']
function Watch({index,scroll=false}){
 const ref=useRef(null)
 const [ready,setReady]=useState(false)
 useEffect(()=>{
 let alive=true,dispose
 import('./model').then(({mount})=>{if(alive){dispose=mount(ref.current,index,scroll);setReady(true)}}).catch(()=>setReady(false))
 return ()=>{alive=false;dispose?.()}
 },[index,scroll])
 return <><div className="stage" ref={ref}>{!ready&&<img src={pics[index]} alt={names[index]}/>}</div><small>{ready?'Drag to rotate · 3D concept':'Ribbed dial · Tonal strap'}</small></>
}
function Studio({product}){
 const [index,select]=useState(0)
 return <section className="studio"><div><h3>ÉVARO in motion</h3><p>{names[index]}</p>{names.map((n,i)=><button className="swatch" key={n} aria-label={n} aria-pressed={index===i} style={{background:['#007372','#633f30','#213353','#eee0ca'][i]}} onClick={()=>select(i)}/>)}<br/><button className="link" onClick={()=>product(index)}>View watch</button></div><div><Watch key={index} index={index} scroll/></div></section>
}
export default function Home(){
 const modal=useRef(null)
 const [mode,setMode]=useState(''),[index,select]=useState(0),[bag,setBag]=useState([]),[q,search]=useState('')
 useEffect(()=>{
 try{setBag(JSON.parse(localStorage.evaro||'[]'))}catch{}
 const mm=gsap.matchMedia()
 const hero=document.querySelector('#hero'),watch=document.querySelector('#heroWatch')
 mm.add('(prefers-reduced-motion:no-preference)',()=>{
 gsap.from('.copy > *',{opacity:0,y:28,duration:1,stagger:.13,ease:'power3.out'})
 gsap.fromTo(watch,{scale:1},{scale:1.16,yPercent:6,scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.5}})
 gsap.utils.toArray('.grid button,.pair article,.story img,.articles button').forEach(el=>gsap.from(el,{rotateX:12,y:38,opacity:0,transformPerspective:800,duration:.85,scrollTrigger:{trigger:el,start:'top 96%'}}))
 const move=e=>{if(e.pointerType==='mouse'){const u=e.clientX/innerWidth-.5;gsap.to(watch,{rotationY:9*u,transformPerspective:1100,duration:.5,overwrite:'auto','--light':(50+80*u)+'%'})}}
 hero.addEventListener('pointermove',move)
 return ()=>hero.removeEventListener('pointermove',move)
 })
 return ()=>mm.revert()
 },[])
 function list(m){setMode(m);search('');modal.current.showModal();modal.current.scrollTop=0}
 function product(i){select(i);list('Watch')}
 function read(i){select(i);list('Journal')}
 function bagView(){list('Your bag')}
 function update(b){setBag(b);try{localStorage.evaro=JSON.stringify(b)}catch{}}
 return <>

<aside>UAE delivery · Cash on delivery</aside>
<header><button id="menu" onClick={()=> list('Menu')} aria-label="Menu">☰</button><a className="logo" href="#">ÉVARO<small>WATCHES</small></a><nav id="navbar"><a href="#collection">Collections</a><button onClick={()=> list('Men')}>Men</button><button onClick={()=> list('Women')}>Women</button><a href="#about">About</a><a href="#journal">Journal</a></nav><div><button aria-label="Search" onClick={()=> list('Search')}><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg></button><button aria-label="Bag" onClick={()=> bagView()}><svg viewBox="0 0 24 24"><path d="M5 7h14l2 14H3zM9 7V5a3 3 0 016 0v2"/></svg><sup>{bag.length||""}</sup></button></div></header>
<main><div id="hero"><button id="heroWatch" aria-label="Rotate Teal watch" onClick={()=> product(0)}></button><div className="copy"><h1>Make time<br/>yours.</h1><p>Distinctive watches for every moment.</p><a className="pill" href="#collection">Explore collection</a></div><button className="turn" onClick={()=> product(0)}>↻ 360°</button></div>
<section id="collection"><h2>Explore the collection</h2><div className="grid" id="cards">{names.map((n,i)=><button key={n} onClick={()=>product(i)}><img alt="" src={pics[i]}/>{n}</button>)}</div><button className="link" onClick={()=> list('All watches')}>View all watches</button></section>
<Studio product={product}/><div className="pair"><article><div><h3>Watches<br/>for him</h3><button className="link" onClick={()=> list('Men')}>Shop men</button></div></article><article><div><h3>Watches<br/>for her</h3><button className="link" onClick={()=> list('Women')}>Shop women</button></div></article></div>
<div className="macro"><h3>Every<br/>moment,<br/>considered.</h3><p>A refined balance of form and<br/>function for a timeless look.</p><button className="link" onClick={()=> product(0)}>Discover the details</button></div>
<div className="story" id="about"><img src="/story.webp" alt="Chocolate watch on velvet"/><div><h3>Discover ÉVARO</h3><p>Modern timepieces for your<br/>everyday moments.</p><button className="link" onClick={()=> read(0)}>Our story</button></div></div>
<section id="journal"><h2>The ÉVARO Journal</h2><div className="articles"><button onClick={()=> read(1)}><img src="/sketch.webp" alt="Case design sketch"/>How to choose your everyday watch →</button><button onClick={()=> read(2)}><img src="/wrist.webp" alt="Teal watch on wrist"/>Finding the right watch for your wrist →</button></div></section>
<div className="faq" id="faq"><h2>Frequently asked questions</h2><details><summary>Do you deliver across the UAE?</summary><p>UAE delivery is available. Confirm your location and delivery time with ÉVARO before ordering.</p></details><details><summary>Can I pay cash on delivery?</summary><p>Yes, ask for cash on delivery when confirming your order.</p></details><details><summary>How do I place an order?</summary><p>Choose a colour and add it to your bag. Visit the official store to confirm availability and complete your order.</p></details></div></main>
<footer><a className="logo" href="#">ÉVARO<small>WATCHES</small></a><div><b>Collections</b><a href="#collection">All watches</a><button onClick={()=> list('Men')}>Men</button><button onClick={()=> list('Women')}>Women</button></div><div><b>Customer care</b><a href="https://evarowatches.watch/">Official store ↗</a><a href="#faq">Delivery & FAQ</a></div><div><b>ÉVARO</b><a href="#about">About</a><a href="#journal">Journal</a></div></footer><address>© 2026 ÉVARO WATCHES <span style={{float:"right"}}>United Arab Emirates · AED</span></address>
<dialog ref={modal} onClose={()=>setMode('')}>
<button id="closeBtn" aria-label="Close" onClick={()=>modal.current.close()}>×</button>
<h2>{mode==='Watch'?names[index]:mode==='Journal'?['Our story','An everyday watch','Finding your fit'][index]:mode}</h2>
{mode==='Watch'&&<><Watch index={index}/><p><button className="pill" onClick={()=>{update([...bag,index]);bagView()}}>Add to bag</button></p></>}
{mode==='Menu'&&<div className="links">{['Collection','About','Journal','FAQ'].map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>modal.current.close()}>{n}</a>)}{['Men','Women'].map(n=><button key={n} onClick={()=>list(n)}>{n}</button>)}</div>}
{mode==='Journal'&&<p>{articles[index]}</p>}
{mode==='Your bag'&&(bag.length?<>{bag.map((i,j)=><div key={j} className="row"><img src={pics[i]} alt=""/>{names[i]}<button onClick={()=>update(bag.filter((_,k)=>k!==j))}>Remove</button></div>)}<p>Check price and select your colour again at the official store.</p><a className="pill" href="https://evarowatches.watch/">Visit ÉVARO ↗</a></>:<p>Your bag is empty.</p>)}
{['Men','Women','Search','All watches'].includes(mode)&&<><input value={q} placeholder="Search by colour" onChange={e=>search(e.target.value)}/>{(mode==='Women'?[3,2,0,1]:mode==='Men'?[1,0,2,3]:[0,1,2,3]).filter(i=>names[i].toLowerCase().includes(q.trim().toLowerCase())).map(i=><button className="row" key={i} onClick={()=>product(i)}><img src={pics[i]} alt=""/>{names[i]}<span>→</span></button>)}{!names.some(n=>n.toLowerCase().includes(q.trim().toLowerCase()))&&<p>No matching colour.</p>}</>}
</dialog></>
}
