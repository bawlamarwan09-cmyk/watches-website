import * as T from 'three'
import {gsap} from 'gsap'
const colors=[0x007372,0x572e20,0x152944,0xe1cdb6]
export function mount(el,i,scroll){

const r=new T.WebGLRenderer({alpha:true,antialias:true}),s=new T.Scene(),g=new T.Group(),cam=new T.PerspectiveCamera(34,el.clientWidth/el.clientHeight,.1,40)
r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(el.clientWidth,el.clientHeight);cam.position.z=Math.max(8.9,8.9/cam.aspect);s.add(g)
const mat=(color,metalness=.1)=>new T.MeshStandardMaterial({color,metalness,roughness:.31}),steel=mat(0xe5ded6,.65),rubber=mat(colors[i]),dark=mat(0x282727)
function mesh(geo,m,x=0,y=0,z=0){let a=new T.Mesh(geo,m);a.position.set(x,y,z);a.position.z+=1.36;g.add(a);return a}
function box(w,h,d,m,x,y,z){return mesh(new T.BoxGeometry(w,h,d),m,x,y,z)}
function shape(size,m,z,d){let a=new T.Shape();for(let j=0;j<=128;j++){let f=t=>Math.sign(t)*Math.abs(t)**.68*size,t=j*Math.PI/64;a[j?'lineTo':'moveTo'](f(Math.cos(t)),f(Math.sin(t)))}mesh(new T.ExtrudeGeometry(a,{depth:d,bevelSegments:4,bevelThickness:.04,bevelSize:.04}),m,0,0,z)}
shape(1.22,steel,-.24,.38);shape(1.09,dark,.17,.02);shape(1.055,rubber,.215,.02)
for(let j=-9;j<=9;j++)box(2.05*(1-Math.abs(j*.1)**3)**.33,.015,.009,rubber,0,j*.1,.277)
for(let j=0;j<12;j++){let t=j*Math.PI/6,l=.92/(Math.abs(Math.sin(t))**3+Math.abs(Math.cos(t))**3)**(1/3);box(.052,.22,.045,steel,l*Math.sin(t),l*Math.cos(t),.31).rotation.z=-t}
for(let [t,l,w,z] of [[-1.05,.63,.09,.36],[1.05,.91,.065,.41],[3.8,.95,.016,.45]])box(w,l,.025,steel,l*.43*Math.sin(t),l*.43*Math.cos(t),z).rotation.z=-t
mesh(new T.SphereGeometry(.077),steel,0,0,.46)
mesh(new T.CylinderGeometry(.16,.16,.21,36),steel,1.33).rotation.z=Math.PI/2
for(let j=-5;j<=5;j++)mesh(new T.TorusGeometry(1.94,.088,10,96),rubber,j*.147,0,-1.72).rotation.y=Math.PI/2
for(let j of [-1,1])for(let k of [-1,1])box(.18,.42,.32,steel,j*.91,k*1.19,-.21)
let c=document.createElement('canvas');c.width=512;c.height=128;let ctx=c.getContext('2d');ctx.fillStyle=i===3?'#241b11':'white';ctx.font='74px Georgia';ctx.textAlign='center';ctx.fillText('ÉVARO',256,79);ctx.font='25px Arial';ctx.fillText('W A T C H E S',256,115);mesh(new T.PlaneGeometry(.94,.235),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true}),0,.55,.31)
s.add(new T.HemisphereLight(0xfff7ef,0xb2b7c8,1.45))
for(let [x,y,z] of [[3,4,3],[-4,1,2],[1,2,-4]]){let a=new T.DirectionalLight(0xfff5ea,2.35);a.position.set(x,y,z);s.add(a)}

g.rotation.set(-.23,-.35,-.13)
const draw=()=>r.render(s,cam)
const resize=new ResizeObserver(()=>{if(!el.clientHeight||!el.clientWidth)return;cam.aspect=el.clientWidth/el.clientHeight;cam.position.z=Math.max(8.9,8.9/cam.aspect);cam.updateProjectionMatrix();r.setSize(el.clientWidth,el.clientHeight);draw()})
resize.observe(el)
el.appendChild(r.domElement)
draw()
let x,y,drag=false
const motion=matchMedia('(prefers-reduced-motion: reduce)').matches?null:gsap.to(g.rotation,scroll?{y:Math.PI*2-.35,x:.22,ease:'none',onUpdate:draw,scrollTrigger:{trigger:el.closest('.studio'),start:'top bottom',end:'bottom top',scrub:.6}}:{y:Math.PI*2-.35,duration:19,ease:'none',repeat:-1,onUpdate:draw})
el.onpointerdown=e=>{motion?.scrollTrigger?.kill(false);motion?.kill();drag=true;x=e.clientX;y=e.clientY;el.setPointerCapture(e.pointerId)}
el.onpointermove=e=>{if(drag){g.rotation.y+=(e.clientX-x)*.012;g.rotation.x+=(e.clientY-y)*.008;x=e.clientX;y=e.clientY;draw()}}
el.onpointerup=el.onpointercancel=()=>drag=false
return ()=>{resize.disconnect();motion?.scrollTrigger?.kill();motion?.kill();el.onpointerdown=el.onpointermove=el.onpointerup=el.onpointercancel=null;r.domElement.remove();g.children.forEach(o=>{o.geometry.dispose();o.material.map?.dispose();o.material.dispose()});r.dispose()}
}