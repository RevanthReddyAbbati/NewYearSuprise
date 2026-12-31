// The lock is built from concentric bevelled heart profiles and a tubular shackle.
function jewel(node,still){
 const T=THREE, scene=new T.Scene, cam=new T.PerspectiveCamera(32,1,.1,40), group=new T.Group;
 const render=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
 render.setSize(480,480,false);
 cam.position.z=7;scene.add(group);
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;
 const ctx=canvas.getContext('2d'),gradient=ctx.createLinearGradient(0,0,0,512);
 ['#ffe3bd','#ffeeeb','#693451','#25182d','#cc865e','#41223a','#fff2df','#fafafa'].forEach((color,i)=>gradient.addColorStop(i/7,color));
 ctx.fillStyle=gradient;ctx.fillRect(0,0,1024,512);
 for(let i=0;i<11;i++){ctx.fillStyle=i%2?'#240e1c':'#fff9e7';ctx.fillRect(90*i,90+i%4*22,i%2?21:42,240)}
 let env=new T.CanvasTexture(canvas);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;scene.environment=env;
 const metal=(color,metalness=.89,roughness=.19)=>new T.MeshStandardMaterial({color,metalness,roughness,envMapIntensity:1.3})
 const gold=metal(0xffb462),light=metal(0xffda92),red=metal(0xc12a52,.48,.27),black=metal(0x160717,0,.9)
 const add=(geo,mat,z=0)=>{let m=new T.Mesh(geo,mat);m.position.z=z;group.add(m);return m}
 const shape=new T.Shape()
 shape.moveTo(0,-1.22);shape.bezierCurveTo(-.28,-.96,-1.24,-.38,-1.24,.36);
 shape.bezierCurveTo(-1.24,1.06,-.39,1.32,0,.75);
 shape.bezierCurveTo(.39,1.32,1.24,1.06,1.24,.36);
 shape.bezierCurveTo(1.24,-.38,.28,-.96,0,-1.22)
 function plate(s,z,r,mat,profile=shape){
  let mesh=add(new T.ExtrudeGeometry(profile,{depth:.04,bevelThickness:r,bevelSize:r,bevelSegments:9,curveSegments:36}),mat,z)
  mesh.scale.set(s,s,1);return mesh
 }
 plate(1,-.14,.155,gold);plate(1.02,.03,.072,light);plate(.99,.106,.058,gold);plate(.91,.16,.107,red);plate(.825,.26,.027,light);plate(.78,.275,.08,red)
 const bead=new T.SphereGeometry(.026,10,8)
 shape.getSpacedPoints(100).forEach(p=>add(bead,light,.213).position.set(p.x*.985,p.y*.985,.21))
 const sh=new T.CurvePath(),vec=(x,y)=>new T.Vector3(x,y,0)
 sh.add(new T.LineCurve3(vec(-.62,.5),vec(-.62,1.16)))
 sh.add(new T.CubicBezierCurve3(vec(-.62,1.16),vec(-.62,1.99),vec(.62,1.99),vec(.62,1.16)))
 sh.add(new T.LineCurve3(vec(.62,1.16),vec(.62,.72)))
 let hook=add(new T.TubeGeometry(sh,80,.135,24,false),gold,-.09);
 const hole=new T.Shape()
 hole.absarc(0,.18,.19,-1.07,Math.PI+1.07,false);hole.lineTo(-.165,-.295);hole.lineTo(.165,-.295);hole.closePath()
 plate(1.12,.404,.033,light,hole);plate(.92,.478,.008,black,hole)
 const key=new T.DirectionalLight(0xffecd9,2.6);key.position.set(-3,5,3);scene.add(key)
 const rim=new T.PointLight(0xffd296,12);rim.position.set(2,-2,2);scene.add(rim)
 scene.add(new T.AmbientLight(0xffe1ee,.42))
 let x=0,y=0,start=0,alive=true,prev=0
 function move(e){x=(e.clientX/innerWidth-.5)*.73;y=(e.clientY/innerHeight-.5)*.44}
 function frame(t){
 if(!alive)return
 if(!still)requestAnimationFrame(frame)
 if(t-prev<32&&prev)return;prev=t;
 let u=start?Math.min(1,(t-start)/950):0
 group.rotation.y+=(x+.23*Math.cos(t*.0013)-group.rotation.y)*.08;
 group.rotation.x+=(y-.08-group.rotation.x)*.08
 group.rotation.z=.065*Math.sin(t*.001)
 group.position.y=-.26+.045*Math.sin(t*.002)-u*.3
 hook.position.y=u*.79;hook.rotation.z=u*.22
 render.render(scene,cam)
 }
 group.rotation.y=.22;frame(0)
 node.append(render.domElement);node.classList.add('loaded')
 if(!still)window.addEventListener('pointermove',move)
 return {open(){start=performance.now()},dispose(){alive=false;window.removeEventListener('pointermove',move);group.children.forEach(m=>{m.geometry.dispose();m.material.dispose()});env.dispose();render.dispose();render.forceContextLoss()}}
}
