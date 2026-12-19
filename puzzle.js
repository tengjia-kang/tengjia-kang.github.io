function puzzle(T) {
  const view = $('view');
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2',{alpha:true,antialias:true}) ||
    canvas.getContext('webgl',{alpha:true,antialias:true});
  if (!context) return;
  const renderer = new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.autoClear = false;
  view.append(canvas);
  $('game').hidden = false;
  const camera = new T.OrthographicCamera(-4,4,4,-4,.1,60);
  camera.position.set(12,12,12);
  camera.lookAt(0,0,0);
  const scene = new T.Scene();
  const light = new T.DirectionalLight(0xfff5df,2.3);
  light.position.set(4,9,1);
  scene.add(light,new T.HemisphereLight(0xffffff,0x99b4c5,1.75));
  const shape = new T.Group(), target = new T.Group();
  scene.add(shape,target);
  const cube = new T.BoxGeometry(1,1,1);
  const colors = [0x189988,0x56cdb0,0xffab56,0x3284ad].map(color=>new T.MeshLambertMaterial({color}));
  const ink = new T.MeshBasicMaterial();
  const axes = {
    Left:[0,-1,0], Right:[0,1,0], Up:[-1,0,0], Down:[1,0,0]
  };
  const rotation = key => new T.Quaternion().setFromAxisAngle(new T.Vector3(...axes[key]),Math.PI/2);
  const orientation = new T.Quaternion();
  let cells, goal, level=1, solved, animation, radius;

  // Along (1,1,1), projected unit cubes tile the plane with regular hexagons.
  // Normalize translation and discard cells hidden behind another cube.
  function silhouette(q) {
    const points = cells.map(cell=>{
      const {x,y,z} = cell.clone().applyQuaternion(q);
      return [Math.round(x-z),Math.round(2*y-x-z)];
    });
    const minX = Math.min(...points.map(p=>p[0]));
    const minY = Math.min(...points.map(p=>p[1]));
    return [...new Set(points.map(([x,y])=>[x-minX,y-minY].join(',')))].sort().join('|');
  }
  function draw() {
    const w=view.clientWidth/2, h=view.clientHeight;
    renderer.clear();
    ink.color.set(root.dataset.theme==='dark'?0x98c8c4:0x345567);
    for (const group of [shape,target]) {
      shape.visible=group===shape;
      target.visible=group===target;
      renderer.setViewport(group===shape?0:w,0,w,h-26);
      renderer.render(scene,camera);
    }
  }
  function resize() {
    const w=view.clientWidth, h=view.clientHeight;
    renderer.setSize(w,h,false);
    const aspect=w/2/(h-26);
    camera.top=radius/Math.min(1,aspect);
    camera.bottom=-camera.top;
    camera.right=camera.top*aspect;
    camera.left=-camera.right;
    camera.updateProjectionMatrix();
    draw();
  }
  function scramble() {
    orientation.identity();
    for (const key of ['Right','Down','Right','Up'].slice(0,Math.min(level,4)))
      orientation.premultiply(rotation(key));
  }
  function reset() {
    cancelAnimationFrame(animation);
    solved=false;
    $('game').classList.remove('solved');
    $('score').textContent='Level '+level;
    $('next').textContent='Reset';
    scramble();
    shape.quaternion.copy(orientation);
    draw();
  }
  function build() {
    const blocks=[[0,0,0],[1,0,0],[2,0,0],[0,1,0],[0,0,1]];
    const pick = list => list[Math.floor(Math.random()*list.length)];
    while(blocks.length<Math.min(12,level+4)){
      const neighbor=pick(blocks).slice();
      neighbor[pick([0,1,2])]+=pick([-1,1]);
      if(!blocks.some(b=>b.join()===neighbor.join())) blocks.push(neighbor);
    }
    cells=blocks.map(b=>new T.Vector3(...b));
    const center=new T.Box3().setFromPoints(cells).getCenter(new T.Vector3());
    cells.forEach(c=>c.sub(center));
    radius=Math.max(...cells.map(c=>c.length()))+1;
    goal=silhouette(new T.Quaternion());
    scramble();
    if(silhouette(orientation)===goal) return build();
    shape.clear();
    target.clear();
    cells.forEach((cell,i)=>{
      const block=new T.Mesh(cube,colors[i%colors.length]);
      block.position.copy(cell);
      block.scale.setScalar(.965);
      shape.add(block);
      const shadow=new T.Mesh(cube,ink);
      shadow.position.copy(cell);
      target.add(shadow);
    });
    reset();
    resize();
  }
  function turn(key) {
    if(solved) return;
    cancelAnimationFrame(animation);
    const from=shape.quaternion.clone(), start=performance.now();
    orientation.premultiply(rotation(key)).normalize();
    const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:210;
    function step(now){
      const t=duration?Math.min(1,(now-start)/duration):1;
      shape.quaternion.slerpQuaternions(from,orientation,1-(1-t)**3);
      draw();
      if(t<1) animation=requestAnimationFrame(step);
      else if(silhouette(orientation)===goal){
        solved=true;
        $('game').classList.add('solved');
        $('score').textContent='Matched!';
        $('next').textContent='Next level';
        $('hint').textContent='Perfect match! Try the next shape.';
      }
    }
    step(start);
  }
  $('next').onclick=()=>{
    if(solved){
      level++;
      $('hint').textContent='Drag or use the arrows to match the target silhouette.';
      build();
    } else reset();
    view.focus({preventScroll:true});
  };
  for(const button of $('turns').children) button.onclick=()=>turn(button.dataset.turn);
  $('game').onkeydown=e=>{
    const key=e.key.replace(/^Arrow/,'');
    if(Object.hasOwn(axes,key)){
      e.preventDefault();
      if(!e.repeat) turn(key);
    }
  };
  let origin;
  view.onpointerdown=e=>{
    if(!e.isPrimary) return;
    view.setPointerCapture(e.pointerId);
    origin=e;
  };
  view.onpointermove=e=>{
    if(!origin || origin.pointerId!==e.pointerId) return;
    const dx=e.clientX-origin.clientX, dy=e.clientY-origin.clientY;
    if(Math.max(Math.abs(dx),Math.abs(dy))<28) return;
    turn(Math.abs(dx)>Math.abs(dy)?(dx>0?'Right':'Left'):(dy>0?'Down':'Up'));
    origin=null;
  };
  view.onlostpointercapture=()=>origin=null;
  build();
  new ResizeObserver(resize).observe(view);
  new MutationObserver(draw).observe(root,{attributeFilter:['data-theme']});
}
if(window.THREE) puzzle(window.THREE);
