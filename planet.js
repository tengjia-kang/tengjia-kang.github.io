function tinyPlanet(T) {
  const view = $('view'), canvas = document.createElement('canvas');
  const options = {alpha:true,antialias:true};
  const context = canvas.getContext('webgl2',options) || canvas.getContext('webgl',options);
  if (!context) return;
  const renderer = new T.WebGLRenderer({canvas,context,...options});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  view.append(canvas);
  $('game').hidden=false;
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-6,6,6.5,-4.5,.1,60);
  camera.position.z=24;
  const sky=new T.HemisphereLight(0xfffaff,0x98addd,1.9);
  const sunlight=new T.DirectionalLight(0xffefca,2.3);
  sunlight.position.set(-5,8,5);
  scene.add(sky,sunlight);
  const box=new T.BoxGeometry(), ball=new T.IcosahedronGeometry(1,1);
  const cone=new T.ConeGeometry(1,1,7), materials=new Map();
  function group(parent,x=0,y=0,z=0){
    const g=new T.Group();
    g.position.set(x,y,z);
    parent.add(g);
    return g;
  }
  function part(parent,color,x,y,z,w,h,d,geometry=box){
    if(!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,flatShading:true}));
    const mesh=new T.Mesh(geometry,materials.get(color));
    mesh.position.set(x,y,z);
    mesh.scale.set(w,h,d);
    parent.add(mesh);
    return mesh;
  }
  const world=group(scene);
  part(world,0x299dc5,0,0,0,3.19,3.19,3.19,new T.IcosahedronGeometry(1,3));
  const red=0xe44429, white=0xfff8e3, navy=0x233852;
  // Local Y points away from the planet at every landing site.
  function site(angle,latitude,r){
    const normal=new T.Vector3(Math.sin(angle)*Math.cos(latitude),Math.cos(angle)*Math.cos(latitude),Math.sin(latitude));
    const g=group(world);
    g.position.copy(normal).multiplyScalar(r);
    g.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),normal);
    return g;
  }
  for(let i=0;i<24;i++){
    const a=i*2.4, lat=Math.asin(1-(i+.5)/12);
    const island=site(a,lat,2.89);
    part(island,0xecd08d,0,0,0,1.39,.46,1.06,ball);
    part(island,i%2?0x8fc95b:0x63bb72,0,.07,0,1.31,.46,1,ball);
    for(let j=0;j<4;j++){
      const tree=site(a+.23*Math.cos(j*1.6),lat+.17*Math.sin(j*1.6),3.31);
      part(tree,0x865339,0,.1,0,.07,.31,.07);
      part(tree,j%2?0x147858:0x259568,0,.32,0,.18,.45+j*.055,.18,cone);
    }
    if(i%3===0){
      part(island,white,0,.68,0,.38,.38,.38);
      part(island,red,0,.98,0,.36,.32,.36,new T.ConeGeometry(1,1,4)).rotation.y=.785;
      for(const side of [-1,1]) part(island,navy,0,.66,side*.195,.12,.22,.02);
    }
  }
  const tower=site(-.73,.2,3.3);
  tower.scale.setScalar(.78);
  for(let i=0;i<4;i++) part(tower,i%2?red:white,0,.1+i*.2,0,.32-i*.03,.2,.32-i*.03);
  part(tower,navy,0,.82,0,.42,.07,.42);
  part(tower,0xffc044,0,.97,0,.24,.25,.24);
  part(tower,red,0,1.18,0,.29,.23,.29,cone);
  const clouds=group(scene,0,0,-5);
  for(let i=0;i<12;i++){
    const puff=group(clouds,(i%2?1:-1)*(4.6+i%6*1.24),-3+(i*3.71)%9);
    for(let j=-1;j<=1;j++) part(puff,white,j*.56,j?0:.19,0,.66,j?.29:.48,.44,ball);
  }
  const stars=group(scene);
  for(let i=0;i<140;i++){
    const s=.015+Math.random()*.025;
    part(stars,white,Math.random()*28-14,Math.random()*11-4.5,-8,s,s,s,ball);
  }
  const sun=part(scene,0xffdb80,-5,4.4,-7,.86,.86,.86,ball);
  sun.material=new T.MeshBasicMaterial();
  function theme(){
    stars.visible=root.dataset.theme==='dark';
    sun.material.color.set(stars.visible?0xfff8da:0xffdc86);
    sunlight.intensity=stars.visible?1.25:2.3;
    sky.intensity=stars.visible?1.2:1.9;
    render();
  }
  const orbit=group(scene);
  const plane=group(orbit,0,5.1,0);
  plane.rotation.x=.42;
  part(plane,red,0,0,0,.77,.22,.22,ball);
  part(plane,navy,.04,.17,0,.28,.15,.17,ball);
  part(plane,red,.08,0,0,.4,.085,1.8);
  part(plane,red,-.59,.18,0,.21,.39,.08).rotation.z=.3;
  part(plane,white,-.52,.05,0,.23,.06,.7);
  part(plane,white,.61,0,0,.15,.32,.32);
  const prop=part(plane,navy,.79,0,0,.055,.84,.075);
  const hoop=group(scene);
  const rim=new T.Mesh(new T.TorusGeometry(.52,.085,8,48),new T.MeshStandardMaterial({color:0xffb000,emissive:0xa04b00}));
  rim.rotation.y=1.05;
  hoop.add(rim);
  const course=[1,2,0,1,0,2,1,2];
  let state='ready', lane=1, passed=0, points=0, angle=.88, frame, previous;
  const height=n=>4.55+n*.72;
  // A dotted arc previews the current flight path relative to the next ring.
  const path=group(scene);
  for(let i=0;i<18;i++){
    const a=.2+i*.065;
    part(path,white,Math.sin(a),Math.cos(a),0,.006,.006,.006,ball);
  }
  function render(){
    path.scale.setScalar(plane.position.y);
    path.visible=hoop.visible=state==='running'||state==='paused';
    const r=height(course[passed]??1);
    hoop.position.set(Math.sin(angle)*r,Math.cos(angle)*r,0);
    hoop.rotation.z=-angle;
    renderer.render(scene,camera);
  }
  function labels(){
    $('score').textContent=(state==='done'?'Finish':'Rings')+' · '+points+' / '+course.length;
    $('next').textContent=({ready:'Start flight',running:'Pause',paused:'Resume',done:'Fly again'})[state];
    $('up').disabled=$('down').disabled=state!=='running';
  }
  function tick(now){
    const dt=Math.min(.08,(now-previous)/1000);
    previous=now;
    const speed=.48+passed*.025;
    world.rotation.z+=speed*dt;
    prop.rotation.x+=dt*25;
    plane.position.y+=(height(lane)-plane.position.y)*(1-Math.exp(-9*dt));
    plane.rotation.z=(height(lane)-plane.position.y)*.25;
    angle-=speed*dt;
    if(angle<=0){
      if(Math.abs(plane.position.y-height(course[passed]))<.4) points++;
      angle=1.22;
      if(++passed===course.length){
        state='done';

      }
      labels();
    }
    render();
    if(state==='running') frame=requestAnimationFrame(tick);
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false;
  function idle(now){
    const dt=(now-previous)/1000;
    if(dt>=1/30){
      previous=now;
      world.rotation.z+=dt*.065;
      orbit.rotation.z-=dt*.26;
      prop.rotation.x+=dt*12;
      render();
    }
    frame=requestAnimationFrame(idle);
  }
  function preview(){
    if(state!=='ready') return;
    cancelAnimationFrame(frame);
    previous=performance.now();
    if(visible&&!document.hidden&&!reduced.matches) frame=requestAnimationFrame(idle);
  }
  function toggle(){
    cancelAnimationFrame(frame);
    if(state==='ready'||state==='done'){
      orbit.rotation.z=0;
      camera.position.y=0;
      camera.zoom=1;
      camera.updateProjectionMatrix();
      lane=1; passed=points=0; angle=.88;
      plane.position.y=height(lane);
      plane.rotation.z=0;
    }
    state=state==='running'?'paused':'running';
    labels();
    previous=performance.now();
    if(state==='running') frame=requestAnimationFrame(tick);
  }
  $('next').onclick=toggle;
  $('up').onclick=()=>lane=Math.min(2,lane+1);
  $('down').onclick=()=>lane=Math.max(0,lane-1);
  $('game').onkeydown=e=>{
    if(state!=='running'||!['ArrowUp','ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    if(!e.repeat) $(e.key==='ArrowUp'?'up':'down').click();
  };
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&state==='running') toggle();
    preview();
  });
  reduced.addEventListener('change',preview);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    preview();
  }).observe(view);
  new MutationObserver(theme).observe(root,{attributeFilter:['data-theme']});
  new ResizeObserver(()=>{
    const w=view.clientWidth,h=view.clientHeight;
    camera.right=5.5*w/h;
    camera.left=-camera.right;
    if(state==='ready'){
      // Center the full orbit and leave room for the wings on narrow screens.
      camera.zoom=Math.min(.89,camera.right/6.1);
      camera.position.y=-1/camera.zoom;
    }
    sun.position.x=-Math.min(5,camera.right-1.1);
    camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
    render();
  }).observe(view);
  labels();
  theme();
}
if(window.THREE) tinyPlanet(window.THREE);
