/* Decorative, finite Three.js flower celebration. The quiz works without WebGL. */
(()=>{
 const host=document.querySelector('.journey');let cleanup=()=>{};
 document.addEventListener('bee:flower',()=>{
  if(!window.THREE||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  cleanup();let renderer;
  try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});}catch(_error){return;}
  const width=host.clientWidth,height=Math.max(host.clientHeight,65);
  if(!width){renderer.dispose();return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(width,height);renderer.setClearColor(0x000000,0);
  const canvas=renderer.domElement;canvas.className='flower-sparkles';canvas.setAttribute('aria-hidden','true');host.append(canvas);
  const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-4,4,1,-1,.1,20);camera.position.z=8;
  const geometry=new THREE.SphereGeometry(.085,12,8),materials=[new THREE.MeshBasicMaterial({color:0xffd14a}),new THREE.MeshBasicMaterial({color:0xff89ac}),new THREE.MeshBasicMaterial({color:0xffffff})],particles=[];
  for(let i=0;i<12;i++){let dot=new THREE.Mesh(geometry,materials[i%materials.length]);dot.position.set((i-5.5)*.52,-.5,0);scene.add(dot);particles.push(dot)}
  let frame=0,start;const draw=time=>{if(start===undefined)start=time;let t=Math.min((time-start)/1100,1);particles.forEach((p,i)=>{p.position.y=-.5+Math.sin(t*Math.PI)*(.4+(i%3)*.12);p.scale.setScalar(Math.max(.001,Math.sin(t*Math.PI)))});renderer.render(scene,camera);if(t<1)frame=requestAnimationFrame(draw);else cleanup()};
  cleanup=()=>{cancelAnimationFrame(frame);geometry.dispose();materials.forEach(m=>m.dispose());renderer.dispose();canvas.remove();cleanup=()=>{}};frame=requestAnimationFrame(draw);
 });
})();
