import * as THREE from 'three';

const $=s=>document.querySelector(s);
const stage=$('#stage'),landing=$('#landing'),notice=$('#notice'),exitButton=$('#exit');
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));
renderer.setSize(innerWidth,innerHeight);
renderer.xr.enabled=true;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.08;
renderer.setClearColor(0x000000,0);
stage.appendChild(renderer.domElement);

const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(68,innerWidth/innerHeight,.05,100);
camera.position.set(0,1.62,3.2);
const hemi=new THREE.HemisphereLight(0xd9caff,0x161020,1.35);scene.add(hemi);
const violetLight=new THREE.PointLight(0x9b70ff,17,14);violetLight.position.set(0,2.5,-1.6);scene.add(violetLight);
const cyanLight=new THREE.PointLight(0x59d7ff,8,12);cyanLight.position.set(-3,1.8,-3);scene.add(cyanLight);

const world=new THREE.Group();scene.add(world);
const floor=new THREE.Mesh(new THREE.CircleGeometry(22,96),new THREE.MeshStandardMaterial({color:0x100d19,metalness:.5,roughness:.72}));floor.rotation.x=-Math.PI/2;floor.position.y=-1.55;world.add(floor);
const grid=new THREE.GridHelper(40,80,0x65478f,0x292139);grid.position.y=-1.545;world.add(grid);
const rings=new THREE.Group();world.add(rings);
for(let i=0;i<5;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.5+i*.85,.008,8,160),new THREE.MeshBasicMaterial({color:i%2?0x68518e:0x44315f,transparent:true,opacity:.5-i*.065}));ring.rotation.x=Math.PI/2;ring.position.y=-1.53+i*.001;rings.add(ring)}
const starGeo=new THREE.BufferGeometry(),starPos=[];
for(let i=0;i<850;i++){const r=9+Math.random()*32,a=Math.random()*Math.PI*2;starPos.push(Math.cos(a)*r,(Math.random()-.3)*18,-Math.sin(a)*r-8)}
starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPos,3));
world.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xc7b5ff,size:.019,transparent:true,opacity:.72})));

const ui=new THREE.Group();scene.add(ui);
const hitTargets=[];
function rounded(w,h,r,color,opacity=1){
 const s=new THREE.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshBasicMaterial({color,transparent:opacity<1,opacity,side:THREE.DoubleSide,depthWrite:false}));
}
function label(text,size,color,w=900,h=150){
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.font='600 '+size+'px Arial';x.fillStyle=color;x.textBaseline='middle';x.fillText(text,16,h/2);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 return new THREE.Mesh(new THREE.PlaneGeometry(w/h*.25,.25),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
}
function putLabel(parent,text,size,color,x,y,z,scale=1,w=1000,h=150){const m=label(text,size,color,w,h);m.position.set(x,y,z);m.scale.setScalar(scale);parent.add(m);return m}
function addTarget(mesh,fn){mesh.userData.action=fn;hitTargets.push(mesh);return mesh}
function clearTargets(group){for(let i=hitTargets.length-1;i>=0;i--)if(group===hitTargets[i].parent||group===hitTargets[i].parent?.parent)hitTargets.splice(i,1)}
function button(parent,text,x,y,w,fn,selected=false){
 const b=rounded(w,.42,.09,selected?0x7053a8:0x30283e,.98);b.position.set(x,y,.035);parent.add(b);addTarget(b,fn);
 putLabel(parent,text,22,selected?'#ffffff':'#d8cce9',x-w*.42,y,.06,.72,700,120);
 return b;
}

const header=rounded(4.25,.58,.12,0x171321,.95);header.position.set(0,1.03,-.025);ui.add(header);
const headerEdge=new THREE.LineSegments(new THREE.EdgesGeometry(header.geometry),new THREE.LineBasicMaterial({color:0x9f7bdd,transparent:true,opacity:.58}));headerEdge.position.copy(header.position);headerEdge.position.z=-.02;ui.add(headerEdge);
putLabel(ui,'VOIDLUX',56,'#eee6ff',-1.8,1.03,.01,.72,600,140);
putLabel(ui,'SPATIAL HOME  /  03',21,'#a99abf',-.38,1.03,.01,.65,650,130);
const online=new THREE.Mesh(new THREE.CircleGeometry(.027,24),new THREE.MeshBasicMaterial({color:0x8cffc1}));online.position.set(1.66,1.03,.02);ui.add(online);
putLabel(ui,'ONLINE',19,'#9dffca',1.82,1.03,.02,.58,260,100);

const dock=new THREE.Group();dock.position.set(0,-.91,.03);ui.add(dock);
const dockBg=rounded(4.35,.66,.16,0x171321,.97);dockBg.position.z=-.035;dock.add(dockBg);
const dockEdge=new THREE.LineSegments(new THREE.EdgesGeometry(dockBg.geometry),new THREE.LineBasicMaterial({color:0x9d7bd2,transparent:true,opacity:.72}));dockEdge.position.z=-.03;dock.add(dockEdge);
const pages={
 home:{title:'Your space, at a glance',sub:'A calmer, more useful home for everything you do in VR.',cards:[['QUICK START','Choose a module from the dock below.'],['INTERACTION','Point + trigger, or pinch thumb and index finger.'],['YOUR VOID','Change the environment from Worlds.']]},
 apps:{title:'Applications',sub:'A home for spatial tools and experiences.',cards:[['SPATIAL DESKTOP','A flexible workspace for future web apps.'],['BROWSER','Open web experiences from Quest Browser.'],['MEDIA SPACE','A future home for video and immersive media.'],['TOOLS','Utilities and lightweight spatial tools.']]},
 worlds:{title:'Worlds & environments',sub:'Choose the atmosphere around your workspace.',cards:[['DEEP VOID','Dark space · violet ambient lighting.'],['LAVENDER','Soft purple atmosphere.'],['ICE','Cool blue-violet atmosphere.'],['GRID','Toggle the spatial floor grid.']]},
 files:{title:'Files & storage',sub:'A place for your local content and saved work.',cards:[['LOCAL STORAGE','Browser storage is available to this prototype.'],['IMPORT','Native file access needs a dedicated file workflow.'],['SYNC','Cloud sync can be added with a backend.']]},
 system:{title:'System controls',sub:'Tune your VoidLux experience.',cards:[['RECENTER','Place the interface in front of you again.'],['ENVIRONMENT','Toggle the floor grid.'],['AMBIENCE','Toggle ambient lighting.'],['ABOUT','VoidLux WebXR · prototype 0.3.']]}
};
const moduleNames=[['home','⌂','HOME'],['apps','▦','APPS'],['worlds','◉','WORLDS'],['files','▤','FILES'],['system','⚙','SYSTEM']];
let active='home',panel=new THREE.Group();ui.add(panel);
function showPanel(id){
 active=id;clearTargets(panel);ui.remove(panel);panel=new THREE.Group();ui.add(panel);
 const data=pages[id];const bg=rounded(4.12,1.48,.15,0x211a30,.97);bg.position.set(0,0,-.02);panel.add(bg);
 const edge=new THREE.LineSegments(new THREE.EdgesGeometry(bg.geometry),new THREE.LineBasicMaterial({color:0xb99aff,transparent:true,opacity:.62}));edge.position.z=-.01;panel.add(edge);
 putLabel(panel,data.title,37,'#f1eaff',-1.91,.51,.02,.72,1100,150);
 putLabel(panel,data.sub,19,'#bcb1cd',-1.91,.25,.02,.66,1450,120);
 const count=data.cards.length,cols=count>3?4:Math.min(count,3),gap=3.82/cols,cardW=Math.min(.91,gap-.08);
 data.cards.forEach((card,i)=>{
  const row=Math.floor(i/cols),col=i%cols,x=-1.91+gap*col+cardW/2,y=-.28-row*.42;
  const tile=rounded(cardW,.36,.07,0x332941,.98);tile.position.set(x,y,.035);panel.add(tile);
  addTarget(tile,()=>cardAction(id,card[0]));
  putLabel(panel,card[0],15,'#e5d9f8',x-cardW*.43,y+.055,.06,.53,520,100);
 });
 const close=rounded(.25,.25,.06,0x61468d,.98);close.position.set(1.86,.57,.04);panel.add(close);addTarget(close,()=>showPanel('home'));putLabel(panel,'×',35,'#ffffff',1.86,.57,.06,.55,100,100);
}
function cardAction(id,title){
 if(id==='worlds'){
  if(title==='DEEP VOID')setWorld(0x08070e,0x9b70ff);
  if(title==='LAVENDER')setWorld(0x171022,0xb58cff);
  if(title==='ICE')setWorld(0x08121e,0x68cfff);
  if(title==='GRID'){grid.visible=!grid.visible;notice.textContent='Floor grid '+(grid.visible?'on':'off')}
 }else if(id==='system'){
  if(title==='RECENTER'){placeUI();notice.textContent='Interface recentered'}
  if(title==='ENVIRONMENT'){grid.visible=!grid.visible;notice.textContent='Floor grid '+(grid.visible?'on':'off')}
  if(title==='AMBIENCE'){hemi.intensity=hemi.intensity>.5?.25:1.35;notice.textContent='Ambient lighting adjusted'}
  if(title==='ABOUT')notice.textContent='VoidLux 0.3 · WebXR spatial interface prototype'
 }else if(id==='apps')notice.textContent=title+' · module space reserved for the next build';
 else if(id==='files')notice.textContent='File access is browser-limited; native storage integration is a future build.';
 else notice.textContent='Welcome to VoidLux.';
}
function setWorld(color,light){scene.background=new THREE.Color(color);floor.material.color.set(color);violetLight.color.set(light);notice.textContent='Environment updated';}
moduleNames.forEach((m,i)=>{
 const x=-1.72+i*.86;
 const b=rounded(.76,.49,.1,i===0?0x684b9c:0x30283d,.99);b.position.set(x,0,.012);dock.add(b);addTarget(b,()=>{showPanel(m[0]);notice.textContent=m[2]+' · '+pages[m[0]].title});
 putLabel(dock,m[1],44,'#eee4ff',x,-.005,.035,.52,180,140);
 putLabel(dock,m[2],14,'#c7bbd8',x,-.20,.035,.48,250,100);
});
showPanel('home');

const raycaster=new THREE.Raycaster();
function hitRay(origin,direction){raycaster.set(origin,direction);const hits=raycaster.intersectObjects(hitTargets,false);if(hits.length)hits[0].object.userData.action?.()}
for(let i=0;i<2;i++){
 const controller=renderer.xr.getController(i);scene.add(controller);
 const ray=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3(0,0,-1)]),new THREE.LineBasicMaterial({color:0xc4aaff,transparent:true,opacity:.78}));
 ray.scale.z=5;controller.add(ray);
 controller.addEventListener('select',()=>{const o=new THREE.Vector3().setFromMatrixPosition(controller.matrixWorld),d=new THREE.Vector3(0,0,-1).applyQuaternion(controller.quaternion);hitRay(o,d)});
}
const hands=[];
for(let i=0;i<2;i++){const hand=renderer.xr.getHand(i);scene.add(hand);hands.push({hand,pinch:false,last:0})}
const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
function updateHands(){
 for(const h of hands){
  const tip=h.hand.getObjectByName('index-finger-tip'),thumb=h.hand.getObjectByName('thumb-tip'),base=h.hand.getObjectByName('index-finger-metacarpal');
  if(!tip||!thumb||!base||!tip.visible||!thumb.visible||!base.visible)continue;
  tip.getWorldPosition(a);thumb.getWorldPosition(b);base.getWorldPosition(c);
  const pin=a.distanceTo(b)<.03;
  if(pin&&!h.pinch&&performance.now()-h.last>450){hitRay(c,a.clone().sub(c).normalize());h.last=performance.now()}
  h.pinch=pin;
 }
}
function desktopSelect(e){
 if(renderer.xr.isPresenting)return;
 const r=renderer.domElement.getBoundingClientRect(),m=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height*2-1));
 raycaster.setFromCamera(m,camera);const hits=raycaster.intersectObjects(hitTargets,false);if(hits.length)hits[0].object.userData.action?.();
}
renderer.domElement.addEventListener('pointerdown',desktopSelect);

function placeUI(){
 const dir=new THREE.Vector3();camera.getWorldDirection(dir);
 const pos=camera.getWorldPosition(new THREE.Vector3()).add(dir.multiplyScalar(1.55));pos.y-=.08;
 ui.position.copy(pos);ui.quaternion.copy(camera.getWorldQuaternion(new THREE.Quaternion()));
}
let currentMode='vr';
function setMode(mode){
 currentMode=mode;const ar=mode==='ar';world.visible=!ar;floor.visible=!ar;grid.visible=!ar;rings.visible=!ar;
 scene.background=ar?null:new THREE.Color(0x08070e);
 scene.fog=ar?null:new THREE.FogExp2(0x08070e,.024);
}
async function startSession(type){
 if(!navigator.xr){notice.textContent='WebXR is unavailable. Open the HTTPS site in Meta Quest Browser.';return}
 try{
  if(!await navigator.xr.isSessionSupported(type)){notice.textContent=type==='immersive-ar'?'Passthrough is not exposed by this browser. Update Quest Browser or use Void Space.':'Immersive VR is not supported here.';return}
  const session=await navigator.xr.requestSession(type,{optionalFeatures:['local-floor','bounded-floor','hand-tracking','layers']});
  setMode(type==='immersive-ar'?'ar':'vr');
  renderer.xr.setReferenceSpaceType('local-floor');
  await renderer.xr.setSession(session);
  landing.classList.add('hidden');exitButton.style.display='none';placeUI();
  notice.textContent=type==='immersive-ar'?'PASSTHROUGH ACTIVE · VoidLux is in your room':'VOID SPACE ACTIVE · Welcome to VoidLux';
  session.addEventListener('end',()=>{landing.classList.remove('hidden');exitButton.style.display='none';notice.textContent='Session ended · ready when you are';setMode('vr')},{once:true});
 }catch(e){notice.textContent='Could not start session: '+(e.message||e)}
}
$('#enterVR').addEventListener('click',()=>startSession('immersive-vr'));
$('#enterAR').addEventListener('click',()=>startSession('immersive-ar'));
$('#preview').addEventListener('click',()=>{setMode('vr');landing.classList.add('hidden');exitButton.style.display='block';camera.position.set(0,1.62,3.2);camera.lookAt(0,1.25,-1.65);placeUI();notice.textContent='DESKTOP PREVIEW · Click the dock to explore'});
exitButton.addEventListener('click',async()=>{if(renderer.xr.isPresenting){const s=renderer.xr.getSession();if(s)await s.end()}else{landing.classList.remove('hidden');exitButton.style.display='none'}});
const clock=new THREE.Clock();
renderer.setAnimationLoop(()=>{
 updateHands();
 const t=clock.getElapsedTime();
 online.material.color.setHSL(.38+Math.sin(t*1.4)*.025,.8,.68);
 rings.rotation.y=Math.sin(t*.08)*.025;
 renderer.render(scene,camera);
});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.35))});
if(navigator.xr){
 navigator.xr.isSessionSupported('immersive-ar').then(ok=>{$('#enterAR').disabled=!ok;if(!ok)$('#enterAR').querySelector('small').textContent='Not exposed by this browser · check Quest Browser support'}).catch(()=>{$('#enterAR').disabled=true});
 navigator.xr.isSessionSupported('immersive-vr').then(ok=>{$('#enterVR').disabled=!ok}).catch(()=>{});
}else{$('#enterAR').disabled=true;$('#enterVR').disabled=true;notice.textContent='WebXR requires a compatible browser and HTTPS hosting.'}
