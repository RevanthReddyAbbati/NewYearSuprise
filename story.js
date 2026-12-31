const payload='lhnBJUSRdpl2F8QD243TlBgjdAJ24jssY4AqV+ImNNnY1Gc3YBRAnCkNMMudzOF5mXZc0ox/YR5v4Sqmz4l9ST1rB9B6LO1YFwpbX8mG3STe24s3QYl1mmKNFFAlSAmMbdc4XIhhnZ+HHoPfx919gcyF/ROf0dMT0f8R2AZh2lHEygomXDCdrbWk+4xYFqwm7eQwPWv95cv9sfAiXlMweAYccuFnpxTAHOnc+IJE2/oW0JhNzbjenlrqnjCQElZv5+DKHRnvZeoPgTR3ZFMoeNU2iwrIfDkI3neb0xTqg9RBLJt0kACWf9+ihzEdnxdFWeRADlyNsS36uxnYt0uPrBWkKpLgOEUo6IW9g/9Qd4z0WevMTjemDap/vYUXXTB2YVKOfoE26JuRkjj9fF6T1oU/WH8VS9bUPY5uyTIre0oEff148v9KhUd/hZCQIqLiKwO9H3UUn9wc1SiHI8tNa+tWT6K0QxIA2qHj9f5Tr2A7Z3DFKd8pA7Nkx59E8YQQAqagsJp/NDRvpllyNoiXzA3+meWZHQ4okI1L29nAztYyzP+Vr1s5A3+OgBp8qhLpC8UjOsOJbsDG7t9L6Tzcl9M6yciyw2zRnnPDcCX5qIFOsvUUGE1NJQigGYY8QpswGRvT76gL3wC3ibmTjtB5OiKQIbY1hrondfaPcXzj+5elgkuCugSbjvneKOsEucA+iGw0f0TYgij/WdOTRWZnsJ+A55Na00ywjVPrGg5Q9dnCHsnUbeoNFqFt7vJOgo1wsOzxCeLdjBtepeKg+TTGSP3VNTlPeLED/OLf7pmSOncVlN+SQU1BU8HRkaZCxXOKlHIUySLfmVI1N+eI6oNOj+rVkIdaJuJqOfUuALg6pq4xccpzweVnr7E++T1EEF/ZaptIn8EjKxt7Xzj01Gmi7kgE/LhF4/1dHCx3E51rcbqkJB64GlGEgZmBGs20Je4YU5MgTD9Ausqd6N2zWh+Flqr1M4BYWJ6tumkclQ3ajbqqHgfMYs8DZnGi8ABz5RZSY4RDzokhwpoIUea9gx189Z6SqU5TUKQ23YR/MuNSu9pShPrCgCBKDL7xH3B3BiwrJNYKACNcU9vy3pRilMXAvPbNaGBhQXgvgdm/a+b59Yg4bdUUF/nI4SsPS3B5KlKdTFfcj1dXAhO5+a0q/WZQfKWpLrNIeAhVVha0Bh+qTuUID1zOGius/NzBA6CuqrF88t515/oH2BsUVt5CXot6J6REGDrcbp+T5N7o9/UXmbFyHXjgg+jQ61/izSxlQvbjMMH7oNmW8Rk9HPEc58VM0Da3LWFYsbJ6qUXj+tOUtpa/P/S5FcCVHZibcz0t'
const $=s=>document.querySelector(s), stage=$('#stage'), entry=$('#entry'), gate=$('#gate'), pin=$('input'), promptLine=$('#prompt')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const music=$('#music'),sound=$('#sound')
let lockModel, photos, notes, busy=false, soundChoice=false, order=[], stopShow, wishText='',promiseText='',where=0
music.volume=.45
function playback(on){
 if(!on){music.pause();return}
 music.play().catch(()=>{$('#mode').textContent='Play music'})
}
function reflect(){
 sound.setAttribute('aria-pressed',String(!music.paused))
 $('#mode').textContent=music.paused?'Sound off':'Sound on'
}
music.onplaying=music.onpause=reflect
sound.onclick=()=>{soundChoice=true;playback(music.paused)}
// Use a still render on reduced-motion devices and software-only graphics.
try{
 const test=document.createElement('canvas').getContext('webgl2',{failIfMajorPerformanceCaveat:true})
 if(!reduced&&test){test.getExtension('WEBGL_lose_context')?.loseContext();lockModel=jewel($('#lock'),false)}
}catch(e){console.info('Using the still heart')}
const effects=$('#sky'), ctx=effects.getContext('2d')
let w,h,particles=[],dust=Array.from({length:66},()=>[Math.random(),Math.random(),Math.random()*6])
function size(){w=effects.width=innerWidth;h=effects.height=innerHeight}
size();addEventListener('resize',size)
const palette=['#ff91be','#ffd580','#cea9ff','#fff0be']
const random=Math.random
function burst(x,y,heart=false){
 if(reduced)return
 let color=palette[Math.floor(random()*4)],radius=Math.min(w,h)*(heart?.235:.33),start=performance.now()
 for(let k=0;k<115;k++){
 let a=k*Math.PI*2/115,v=.15+.85*Math.sqrt(random())
 let dx=heart?Math.sin(a)**3:Math.cos(a)*v,dy=heart?-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16:Math.sin(a)*v
 particles.push({x,y,dx:dx*radius,dy:dy*radius,start:start+random()*55,color:k%5?color:'#fff9e4',life:1300+random()*870})
 }
}
let rockets=[]
function launch(x,y,heart=false){
 if(reduced)return
 rockets.push({x,y,heart,time:performance.now(),lean:(random()-.5)*80})
}
function streak(x,y,X,Y,color,strength){
 ctx.globalAlpha=strength;ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()
 ctx.fillStyle='#fffce3';ctx.beginPath();ctx.arc(x,y,1.25,0,Math.PI*2);ctx.fill()
 ctx.globalAlpha=strength*.16;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,4.5,0,Math.PI*2);ctx.fill()
}
let last=0
function dance(t){
 requestAnimationFrame(dance)
 if(t-last<29||document.hidden)return
 last=t;ctx.clearRect(0,0,w,h)
 for(let [x,y,a] of dust){
 let X=x*w+13*Math.sin(a+t*.00044),Y=(y*h-t*.009+h*10000)%h
 ctx.fillStyle=a>3?'#ffcf82':'#ffc8e5';ctx.globalAlpha=.41+.32*Math.sin(t*.0018+a)
 ctx.beginPath();ctx.arc(X,Y,.45+a*.25,0,Math.PI*2);ctx.fill()
 if(a>5){ctx.globalAlpha*=.14;ctx.beginPath();ctx.arc(X,Y,5,0,Math.PI*2);ctx.fill()}
 }
 ctx.globalCompositeOperation='lighter'
 rockets=rockets.filter(r=>{
 const u=Math.max(0,(t-r.time)/620)
 if(u>=1){burst(r.x,r.y,r.heart);return false}
 const k=(1-u)**1.6,x=r.x+k*r.lean,y=r.y+k*(h-r.y)
 streak(x,y,x+r.lean*.07,y+48,'#ffd093',.88)
 return true
 })
 particles=particles.filter(p=>t-p.start<p.life)
 for(let p of particles){
 let u=Math.max(0,(t-p.start)/p.life),d=1-(1-u)**3
 let x=p.x+d*p.dx,y=p.y+d*p.dy+u*u*78,tail=.115*(1-u)**2
 streak(x,y,x-tail*p.dx,y-tail*p.dy-u*5,p.color,(1-u)**1.2*(.84+.16*Math.sin(t/41+p.dx)))
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
if(!reduced)requestAnimationFrame(dance)
const petals=document.createElement('div')
petals.className='petals';petals.setAttribute('aria-hidden','true')
document.body.append(petals)
if(!reduced)for(let i=0;i<16;i++){
 let petal=document.createElement('i')
 petal.style.cssText='left:'+random()*100+'%;width:'+(5+random()*11)+'px;animation-delay:-'+random()*23+'s;animation-duration:'+(10+random()*13)+'s'
 petals.append(petal)
}
let datePlan=0
function render(contents,cls=''){
 const scene=document.createElement('section')
 scene.className=cls;scene.innerHTML=contents
 stage.replaceChildren(scene)
 scrollTo(0,0)
 if(!reduced&&cls!=='timer'){
 const flash=document.createElement('div')
 flash.className='glimmer';stage.append(flash)
 flash.onanimationend=()=>flash.remove()
 }
}
function choices(heading,items,callback,pre=''){
 render(pre+'<h2>'+heading+'</h2><div class="row">'+items.map(v=>'<button>'+v+'</button>').join('')+'</div>','question')
 stage.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>callback(i))
}
function reply(line,fn,action='Keep going'){
 render('<div class="glint">♡</div><h2>'+line+'</h2><div class="row"><button>'+action+'　→</button></div>','response')
 stage.querySelector('button').onclick=fn
}
function dots(){
 pin.value=pin.value.replace(/\D/g,'').slice(0,4)
 gate.querySelectorAll('span').forEach((s,j)=>{s.textContent=pin.value.length>j?'♥':'';s.classList.toggle('here',pin.value.length===j)})
}
pin.oninput=()=>{dots();promptLine.textContent='Enter our secret PIN to unlock my heart.';promptLine.className=''}
dots()
function retry(message){
 busy=false;pin.value='';dots();pin.focus()
 promptLine.textContent=message;promptLine.className='error'
 gate.classList.remove('shake');void gate.offsetWidth;gate.classList.add('shake')
}
gate.onsubmit=async e=>{
 e.preventDefault()
 if(busy)return
 if(pin.value.length!==4)return retry('Four little digits, Ammu. Think smart ♡')
 if(!crypto.subtle){promptLine.textContent='Please open this page over HTTPS.';return}
 busy=true
 const data=Uint8Array.from(atob(payload),v=>v.charCodeAt(0))
 try{
 let raw=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin.value),'PBKDF2',false,['deriveKey'])
 let k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:data.slice(0,16),iterations:600000,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},false,['decrypt'])
 let bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(16,28)},k,data.slice(28))
 ;[photos,notes]=JSON.parse(new TextDecoder().decode(bytes))
 }catch{return retry('Think smart, Ammu 😉 Try our secret PIN again.')}
 for(const src of ['assets/lantern.svg','assets/together.webp']){const img=new Image();img.src=src}
 pin.blur();pin.value='';lockModel?.open();entry.classList.add('unlocking')
 if(!soundChoice)playback(true)
 if(!reduced)setTimeout(()=>burst(w/2,h*.36,true),560)
 setTimeout(()=>{lockModel?.dispose();choosePlace()},reduced?0:1260)
}
const paths=[[3,1,0],[6,5,8],[2,7,4]]
function choosePlace(){
 clearInterval(stopShow)
 document.body.className='inside'
 render('<div class="label">You found the key</div><h2>Where shall we go first, <em>Ammu?</em></h2><p>Pick a memory to start our night.</p><div class="destinations">'+['By the lake','Under the lights','Out in the sun'].map((a,i)=>'<button class="place"><img alt="" src="'+photos[paths[i][0]]+'"><span>'+a+'</span></button>').join('')+'</div>')
 stage.querySelectorAll('.place').forEach((b,i)=>b.onclick=()=>{
 where=i;order=[paths[i],paths[(i+1)%3],paths[(i+2)%3]].flat()
 promiseText='';wishText='';album(0)
 })
}
let idx=0,seen=new Set()
const zoom=$('#zoom')
zoom.onclick=()=>zoom.close()
function album(start){
 if(!start)seen.clear()
 render('<div class="label" id="number"></div><div class="reel"></div><p id="caption" aria-live="polite"></p><small class="guide">Swipe to explore　·　Tap to enlarge</small><div class="controls"><button aria-label="Previous memory" id="prev">←</button><div class="dots"></div><button aria-label="Continue" id="next">→</button></div>')
 stage.firstChild.id='album'
 const reel=$('.reel')
 const frames=order.map((id,i)=>{
 const card=document.createElement('button')
 card.className='frame'+(id===3?' land':'')
 card.dataset.photo=id
 card.style.setProperty('--shot','url("'+photos[id]+'")')
 card.innerHTML='<img draggable="false" alt="Our memory '+(i+1)+'" src="'+photos[id]+'">'
 card.onclick=()=>{if(swiped)return;if(i===idx){zoom.querySelector('img').src=photos[id];zoom.showModal()}else advance(i>idx?1:-1)}
 reel.append(card);return card
 })
 function update(j){
 idx=j
 reel.style.setProperty('--active','url("'+photos[order[j]]+'")')
  frames.forEach((f,k)=>{
 let d=k-j;f.dataset.d=d;f.style.setProperty('--side',Math.sign(d))
 f.classList.toggle('far',Math.abs(d)>1);f.tabIndex=d===0?0:-1
 f.setAttribute('aria-label',d===0?'Enlarge our photo':d>0?'Next photo':'Previous photo')
 })
 $('#number').textContent='Memory 0'+(idx+1)+' of 09'
 $('#caption').textContent=notes[order[j]]
 if(!reduced)$('#caption').animate([{opacity:0},{opacity:1}],{duration:500})
 $('.dots').innerHTML=order.map((_,i)=>'<i class="'+(i===idx?'on':'')+'"></i>').join('')
 }
 function advance(dir){
 if(dir===-1&&idx===0)return choosePlace()
 if(dir===1&&!seen.has(idx)&&(idx===2||idx===5)){seen.add(idx);return question(idx)}
 if(dir===1&&idx===8)return wish()
 update(idx+dir)
 }
 let x0=0,y0=0,swiped=false,drag=false
 reel.onpointerdown=e=>{if(!e.isPrimary)return;drag=true;x0=e.clientX;y0=e.clientY;swiped=false}
 reel.onpointermove=e=>{
 if(!drag||reduced||!matchMedia('(max-width:760px)').matches)return
 const dx=Math.max(-1,Math.min(1,(e.clientX-x0)/w))
 if(Math.abs(dx)<.025)return
 frames[idx].style.transition='none'
 frames[idx].style.transform='translateX('+dx*52+'%) rotateY('+dx*34+'deg) scale('+(1-Math.abs(dx)*.12)+')'
 }
 reel.onpointercancel=()=>{drag=false;frames[idx].style.removeProperty('transform');frames[idx].style.removeProperty('transition')}
 reel.onpointerup=e=>{
 if(!drag)return
 reel.onpointercancel()
 let x=e.clientX-x0
 if(Math.abs(x)>40&&Math.abs(x)>Math.abs(e.clientY-y0)){
 swiped=true;advance(x<0?1:-1);setTimeout(()=>swiped=false,350)
 }
 }
 $('#prev').onclick=()=>advance(-1);$('#next').onclick=()=>advance(1);update(start)
}
addEventListener('keydown',e=>{
 if(zoom.open||!$('#album'))return
 if(e.key==='ArrowLeft')$('#prev').click()
 if(e.key==='ArrowRight')$('#next').click()
})
function question(j){
 if(j===2){
 choices('If I were next to you <em>right now…</em>',['Hold my hand','Give me a hug','Make me laugh'],i=>{
 const lines=['I’d lace my fingers through yours and forget to let go.','Come closer, Bangaram. This one might last past midnight.','I’d try my best joke. You’d roll your eyes. I’d count that little smile as a win.']
 promiseText=['When you reach for my hand without even looking, I want mine to be right there.','I’m saving a long hug for the days when you don’t feel like explaining why you need one.','I promise to keep telling terrible jokes just to see that little smile.'][i]
 reply(lines[i],()=>album(3),'Back to our photos')
 },'<div class="glint">♡</div><div class="label">What would you ask me to do?</div>')
 }else choices('What should our next date <em>look like?</em>',['A long drive','A quiet sunset','Dessert for two'],i=>{
 datePlan=i;const plans=['You pick the songs, Ammu. I’ll take the long way home.','Just us, somewhere by the water. My shoulder is already reserved for you.','Two spoons, one dessert. You get the last bite, Bangaram.']
 reply(plans[i],()=>album(6),'Three more memories')
 },'<div class="glint">✧</div><div class="label">Your turn to plan it</div>')
}
function wish(){
 choices('What do you wish for, <em>Bangaram?</em>',['More adventures','More time together','More laughter'],i=>{
 wishText=['Let’s get lost somewhere new and come home with a hundred photos.','Let’s put our phones away and sit by the water until the sky changes colour.','Let’s laugh so hard we have to take the same selfie three times.'][i]
 document.body.className='release'
 render('<div class="label">A wish for two</div><h2>Let it <em>fly.</em></h2><p>'+wishText+'</p><button class="lantern" aria-label="Release our wish"><img src="assets/lantern.svg" alt=""></button><p class="instruction">Tap the lantern to send our wish</p>','sending')
 $('.lantern').onclick=e=>{
  e.currentTarget.disabled=true;$('.sending').classList.add('lift')
  setTimeout(()=>{document.body.className='midnight';count(3)},reduced?0:1480)
 }
 },'<div class="glint">✦</div><div class="label">Before the clock strikes twelve</div>')
}
function countdownLights(){
 const lights=document.createElement('div')
 lights.className='fleet';lights.setAttribute('aria-hidden','true')
 for(let i=0;i<14;i++){
 const l=document.createElement('img');l.src='assets/lantern.svg';l.alt=''
 l.style.cssText='left:'+(i%2?74+random()*24:random()*22)+'%;width:'+(12+random()*30)+'px;animation-duration:'+(7+random()*9)+'s;animation-delay:-'+(random()*9)+'s'
 lights.append(l)
 }
 document.body.insertBefore(lights,stage)
}
function count(n){
 if(n===3&&!reduced)countdownLights()
 if(n){
  render('<div class="count">'+n+'</div><div class="label">'+['','One more year of us','Two hearts','Three little words'][n]+'</div>','timer')
  setTimeout(()=>count(n-1),1150)
  return
 }
 finale()
}
function finale(){
 document.body.className='midnight'
 render('<div class="salute"><div class="label">2027</div><h2>Happy New Year,<br><em>Bangaram!</em></h2></div><div class="portrait"><i></i><img alt="An illustration of us by the lake" src="assets/together.webp"></div><div class="vow"><p>When the fireworks fade, I want this.<br>Your head on my shoulder. Just us.</p><button class="primary">Read my letter　♡</button></div>','end')
 const scene=$('.end')
 const showAt=e=>{
 if(reduced||e.target.closest('button'))return
 burst(e.clientX,e.clientY,true)
 }
 scene.onclick=showAt
 if(!reduced){
  scene.onpointermove=e=>{
   const a=(e.clientX/w-.5),b=(e.clientY/h-.5)
   scene.style.setProperty('--tilt',(a*12)+'deg')
   scene.style.setProperty('--look',(-b*8)+'deg')
  }
  burst(w*.5,h*.26,true)
  let tick=0
  stopShow=setInterval(()=>{launch((tick%2?.8:.2)*w,h*(.11+random()*.34),tick%4===2);if(++tick===15)clearInterval(stopShow)},720)
 }
 $('.end button').onclick=letter
}
function letter(){
 clearInterval(stopShow);document.body.className='inside'
 $('.fleet')?.remove()
 const lines=['Do you know why I keep looking at this picture? You closed your eyes and rested your head on my shoulder. I want you to feel that safe with me, even on your hardest days.','I was looking at the camera. You were looking at me. If I could have that second again, I’d turn around and look right back at you.','I was going to tell you how beautiful the light was that day. Then I looked at this photo again. All I noticed was your smile.']
 const secret=['If the world ever feels too loud, come sit with me. We don’t have to say a word.','One day, let’s take that picture again. This time I’ll be looking at you, too.','Even on the days when you don’t feel like smiling, you’re my favourite person.']
 const plans=['I’m already looking forward to our long drive. You pick the music. I’ll take the long way home.','Let’s catch that sunset together. I’ll save you a place on my shoulder.','On our dessert date, you can have the last bite. I’ll probably ask for a kiss in return.']
 render('<div class="keepsake"><img alt="Our favourite moment" src="'+photos[paths[where][0]]+'"></div><div class="ink"><div class="label">1 January 2027</div><h2>My <em>Ammu,</em></h2><p>'+lines[where]+'</p><p>'+promiseText+' '+plans[datePlan]+'</p><p>This year, I hope that one thing you’ve been quietly wishing for finally happens. I can already hear the excitement in your voice when you call to tell me.</p><p class="signature">I love you, Bangaram.<br>Happy New Year. ♡</p></div><button class="seal" aria-label="Open a hidden note" aria-expanded="false"><b>♥</b><span>One little secret</span></button><div class="row"><button id="again">Start again</button><button id="light">Back to midnight　✦</button></div>','letter')
 $('.seal').onclick=e=>{
  const seal=e.currentTarget
  if(seal.getAttribute('aria-expanded')==='true')return
  seal.setAttribute('aria-expanded','true')
  seal.querySelector('span').textContent=secret[where]
  if(!reduced){
   const sparks=document.createElement('div')
   sparks.className='sparkles'
   for(let j=0;j<20;j++){
    const star=document.createElement('i')
    star.textContent=j%2?'✦':'♡'
    star.style.setProperty('--dx',((random()-.5)*320)+'px')
    star.style.setProperty('--dy',(-20-random()*166)+'px')
    star.style.animationDelay=(j*18)+'ms'
    sparks.append(star)
   }
   seal.append(sparks)
   setTimeout(()=>sparks.remove(),1900)
  }
  seal.scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'})
 }
 $('#again').onclick=choosePlace
 $('#light').onclick=()=>{if(!reduced)countdownLights();finale()}
}
