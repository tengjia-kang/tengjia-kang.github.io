// Fixed camera and three lanes keep the controls two-dimensional.
function drive() {
  const T = window.THREE, view = $('view');
  const renderer = new T.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  view.append(renderer.domElement);
  const scene = new T.Scene();
  scene.background = new T.Color(0xffe7be);
  scene.fog = new T.Fog(0xffe7be, 15, 56);
  const camera = new T.PerspectiveCamera(46, 1, .1, 100);
  camera.position.set(0,5,9);
  camera.lookAt(0,0,-5);
  scene.add(new T.HemisphereLight(0xfff9e6,0xa9bad5,2));
  const sun = new T.DirectionalLight(0xffedc8,2);
  sun.position.set(-5,9,4);
  scene.add(sun);
  const cube = new T.BoxGeometry(), pine = new T.ConeGeometry(1,1,7);
  const materials = new Map();
  function add(parent,color,x,y,z,w,h,d,shape=cube) {
    if (!materials.has(color)) materials.set(color,new T.MeshLambertMaterial({color}));
    const mesh = new T.Mesh(shape,materials.get(color));
    mesh.position.set(x,y,z);
    mesh.scale.set(w,h,d);
    parent.add(mesh);
    return mesh;
  }
  add(scene,0x95bf79,0,-.12,-20,160,.2,100);
  add(scene,0x465467,0,0,-20,7,.04,100);
  for (let i=-6;i<=6;i++) add(scene,0x497d76,i*8,0,-37+Math.sin(i)*4,12,12+9*Math.cos(i*4)**2,12,pine);
  const rows = [];
  for(let i=0;i<16;i++){
    const row = new T.Group();
    scene.add(row);
    rows.push(row);
    for(const side of [-1,1]){
      add(row,0xfff3d6,side,.03,0,.075,.02,1.5);
      add(row,0xfff3d6,side*3.26,.03,0,.11,.02,4);
      add(row,0xe96b49,side*3.5,.06,0,.24,.12,2);
      add(row,0xfff3d6,side*3.5,.06,2,.24,.12,2);
      for(let j=0;j<3;j++){
        const x = side*(5+j*4+Math.sin(i*7+side+j)), z = j*1.3;
        const h = 2+Math.cos(i*3+j+side);
        add(row,0x765039,x,.6,z,.32,1.2,.32);
        add(row,j%2?0x397963:0x226451,x,1+h/2,z,1.2,h,1.2,pine);
        add(row,0x43936b,x,1.5+h/2,z,.89,h,.89,pine);
        add(row,0x699e65,x+.6,0,z,2,.05,1.1,pine);
      }
    }
  }
  const car = new T.Group();
  scene.add(car);
  car.position.z = 2;
  add(car,0x283142,0,.05,0,1.6,.04,2.55);
  add(car,0xed3924,0,.52,0,1.52,.62,2.35);
  add(car,0x203e53,0,.97,0,1.27,.57,1.41);
  add(car,0xff5731,0,1.28,0,1.36,.12,1.48);
  add(car,0x273041,0,.33,1.18,1.48,.15,.11);
  add(car,0xfff6de,0,.52,1.19,.4,.17,.04);
  for(const s of [-1,1]){
    add(car,0xffdb70,s*.53,.64,1.19,.31,.16,.06);
    for(const z of [-.73,.73]) add(car,0x202233,s*.74,.31,z,.22,.56,.54);
  }
  const coin = add(scene,0xffb300,0,.85,0,1,1,.24,new T.CylinderGeometry(.5,.5,.24,16));
  coin.rotation.x = Math.PI/2;
  coin.scale.set(1,1,1);
  const lanes = [0,-1,1,0,1,-1,0,-1,1,0];
  let state='ready', lane=0, distance=0, count=0, points=0, last=0;
  function labels(){
    $('title').textContent = zh?'松林之旅':'Pine Drive';
    $('hint').textContent = zh?'用 ← → 或点击箭头换道，收集 10 枚金币。':'Switch lanes with ← → or tap the arrows to collect 10 coins.';
    $('left').ariaLabel = zh?'向左':'Move left';
    $('right').ariaLabel = zh?'向右':'Move right';
    $('score').textContent = (state==='done'?(zh?'终点 · ':'Finish · '):(zh?'金币 · ':'Coins · '))+points+' / 10';
    $('start').textContent = ({ready:zh?'开始':'Start',running:zh?'暂停':'Pause',paused:zh?'继续':'Resume',done:zh?'再来一次':'Replay'})[state];
  }
  function draw(){
    rows.forEach((row,i)=>row.position.z=6-i*4+distance%4);
    coin.visible = count<10;
    coin.position.set(2*(lanes[count]||0),.85, distance-12-count*18);
    coin.rotation.z = distance*.3;
    renderer.render(scene,camera);
  }
  function frame(now){
    if(state!=='running') return;
    const dt=Math.min(.06,(now-last)/1000);
    last=now;
    distance+=dt*9;
    car.position.x+=(lane*2-car.position.x)*Math.min(1,dt*13);
    car.rotation.y=(car.position.x-lane*2)*.12;
    if(distance>=14+18*count){
      if(Math.abs(car.position.x-lanes[count]*2)<1) points++;
      if(++count===10) state='done';
      labels();
    }
    draw();
    if(state==='running') raf=requestAnimationFrame(frame);
  }
  let raf;
  function toggle(){
    cancelAnimationFrame(raf);
    if(state==='done') distance=count=points=lane=car.position.x=0;
    state=state==='running'?'paused':'running';
    last=performance.now();
    labels();
    if(state==='running') raf=requestAnimationFrame(frame);
  }
  function steer(step){
    if(state==='ready') toggle();
    if(state==='running') lane=Math.max(-1,Math.min(1,lane+step));
  }
  $('start').onclick=toggle;
  $('left').onclick=()=>steer(-1);
  $('right').onclick=()=>steer(1);
  window.addEventListener('keydown',e=>{
    if(state!=='running'||!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    if(!e.repeat) steer(e.key==='ArrowLeft'?-1:1);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='running') toggle()});
  new ResizeObserver(()=>{
    const w=view.clientWidth,h=view.clientHeight;
    camera.aspect=w/h;
    camera.fov=Math.max(46, 54/camera.aspect);
    camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
    draw();
  }).observe(view);
  window.addEventListener('languagechange',labels);
  labels();
}
try { drive(); } catch { $('game').hidden=true; }
