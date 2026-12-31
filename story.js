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
const palette=['#ffadc9','#ffdc96','#e4c5ff','#fff4cd']
function burst(x,y,heart=false){
 if(reduced)return
 let color=palette[Math.floor(Math.random()*4)],radius=Math.min(w,h)*.29
 for(let k=0;k<128;k++){
 let a=k*Math.PI/64,v=Math.random()**.45
 let dx=heart?Math.sin(a)**3:Math.cos(a)*v,dy=heart?-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16:Math.sin(a)*v
 particles.push({x,y,dx:dx*radius,dy:dy*radius,start:performance.now(),color:k%6?color:'#fff9e4'})
 }
}
let last=0
function dance(t){
 requestAnimationFrame(dance)
 if(t-last<30||document.hidden)return
 last=t;ctx.clearRect(0,0,w,h)
 for(let [x,y,a] of dust){
 let X=x*w+13*Math.sin(a+t*.00044),Y=(y*h-t*.009+h*10000)%h
 ctx.fillStyle=a>3?'#ffd19a':'#ffc8e5';ctx.globalAlpha=.36+.31*Math.sin(t*.0018+a)
 ctx.beginPath();ctx.arc(X,Y,.45+a*.24,0,Math.PI*2);ctx.fill()
 if(a>5){ctx.globalAlpha*=.14;ctx.beginPath();ctx.arc(X,Y,5,0,Math.PI*2);ctx.fill()}
 }
 particles=particles.filter(p=>t-p.start<1800)
 for(let p of particles){
 let u=Math.max(0,(t-p.start)/1800),d=1-(1-u)**4
 let x=p.x+d*p.dx,y=p.y+d*p.dy+u*u*84
 ctx.fillStyle=p.color;ctx.globalAlpha=(1-u)**1.35;ctx.fillRect(x,y,2.7,2.7)
 ctx.globalAlpha*=.21;ctx.fillRect(x-2,y-2,7,7)
 }
 ctx.globalAlpha=1
}
if(!reduced)requestAnimationFrame(dance)
function render(contents,cls=''){
 stage.innerHTML='<section class="'+cls+'">'+contents+'</section>'
 scrollTo(0,0)
}
function choices(heading,items,callback,pre=''){
 render(pre+'<h2>'+heading+'</h2><div class="row">'+items.map(v=>'<button>'+v+'</button>').join('')+'</div>')
 stage.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>callback(i))
}
function reply(line,fn,action='Keep going'){
 render('<div class="glint">♡</div><h2>'+line+'</h2><div class="row"><button>'+action+'　→</button></div>')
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
 render('<div class="label" id="number"></div><div class="reel"></div><p id="caption" aria-live="polite"></p><div class="controls"><button aria-label="Previous memory" id="prev">←</button><div class="dots"></div><button aria-label="Continue" id="next">→</button></div>')
 stage.firstChild.id='album'
 const reel=$('.reel')
 const frames=order.map((id,i)=>{
 const card=document.createElement('button')
 card.className='frame'+(id===3?' land':'')
 card.innerHTML='<img draggable="false" alt="Our memory '+(i+1)+'" src="'+photos[id]+'">'
 card.onclick=()=>{if(swiped)return;if(i===idx){zoom.querySelector('img').src=photos[id];zoom.showModal()}else advance(i>idx?1:-1)}
 reel.append(card);return card
 })
 function update(j){
 idx=j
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
 let x0=0,y0=0,swiped=false
 reel.onpointerdown=e=>{x0=e.clientX;y0=e.clientY;swiped=false}
 reel.onpointerup=e=>{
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
 promiseText=['I want to hold your hand through the exciting days and the uncertain ones.','I hope my arms always feel like a place you can rest.','I promise to keep telling terrible jokes just to see that little smile.'][i]
 reply(lines[i],()=>album(3),'Back to our photos')
 },'<div class="glint">♡</div><div class="label">What would you ask me to do?</div>')
 }else choices('What should our next date <em>look like?</em>',['A long drive','A quiet sunset','Dessert for two'],i=>{
 const plans=['You pick the songs, Ammu. I’ll take the long way home.','Just us, somewhere by the water. My shoulder is already reserved for you.','Two spoons, one dessert. You get the last bite, Bangaram.']
 reply(plans[i],()=>album(6),'Three more memories')
 },'<div class="glint">✧</div><div class="label">Your turn to plan it</div>')
}
function wish(){
 choices('One wish for us, <em>Bangaram?</em>',['More adventures','More time together','More laughter'],i=>{
 wishText=['Let’s go somewhere neither of us has been and come back with a hundred photos.','Let’s make more time for slow evenings with our feet over the water.','Here’s to laughing so hard we have to take the same selfie three times.'][i]
 render('<div class="label">A wish for two</div><h2>Send it to the <em>stars.</em></h2><p>'+wishText+'</p><button class="wish" aria-label="Send your wish">✦</button><p>Tap the star to start our countdown.</p>')
 $('.wish').onclick=()=>{document.body.className='';count(3)}
 },'<div class="glint">✦</div><div class="label">Before the clock strikes twelve</div>')
}
function count(n){
 if(n){render('<div class="count">'+n+'</div>');setTimeout(()=>count(n-1),1000);return}
 render('<div class="label">Our first wish of 2027</div><h2>Happy New Year,<br><em>Bangaram!</em></h2><button class="primary">Open my letter　♡</button>','end')
 burst(w*.5,h*.29,true)
 let tick=0
 stopShow=setInterval(()=>{burst((tick%2?.78:.22)*w,h*(.18+Math.random()*.35),tick%3===1);if(++tick===13)clearInterval(stopShow)},600)
 stage.querySelector('button').onclick=letter
}
function letter(){
 clearInterval(stopShow);document.body.className='inside'
 const lines=['Your head on my shoulder by the lake. That’s the moment I keep coming back to.','In the photo with the rose, I’m looking at the camera and you’re looking at me. I think I got the better gift that day.','I love that little smile of yours under the palm leaves. I’d pick a day with you over any place in the world.']
 render('<img alt="Us" src="'+photos[paths[where][0]]+'"><p><em>My Ammu,</em></p><p>'+lines[where]+'</p><p>'+promiseText+' '+wishText+'</p><p><em>I love you, Bangaram. Always.</em></p><div class="row"><button id="again">Replay</button><button id="light">Light up the sky ✦</button></div>','paper')
 $('#again').onclick=choosePlace
 $('#light').onclick=()=>{burst(w*.2,h*.25,true);burst(w*.8,h*.42,true);burst(w*.52,h*.12)}
}
