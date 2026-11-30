const bound = (value, min, max) => Math.max(min, Math.min(max, value));

// Resistance increases as a drag stretches past its resting limit; reversing stays immediate.
export function rubberDelta(value, delta, min, max, stretch) {
  const next = value + delta;
  if (delta > 0 && next > max) {
    const over = Math.max(0, value-max), push = delta-Math.max(0,max-value);
    return max+stretch-(stretch-Math.min(stretch,over))*Math.exp(-push/stretch);
  }
  if (delta < 0 && next < min) return -rubberDelta(-value,-delta,-max,-min,stretch);
  return next;
}
export const elasticAxis = value => ({value, velocity:0, target:null});
export function releaseAxis(axis, min, max, reduced = false) {
  const target = bound(axis.value,min,max);
  if (reduced) { axis.value=target; axis.velocity=0; axis.target=null; }
  else if (target !== axis.value) { axis.target=target; axis.velocity=0; }
}
export function stepAxis(axis, dt, min, max, stretch, reduced = false) {
  if (reduced) { releaseAxis(axis,min,max,true); return; }
  dt=bound(dt,0,.05);
  if (axis.target !== null) {
    const stiffness=220, decay=10, frequency=Math.sqrt(stiffness-decay*decay), e=axis.value-axis.target, v=axis.velocity;
    const cos=Math.cos(frequency*dt), sin=Math.sin(frequency*dt), fade=Math.exp(-decay*dt);
    axis.value=axis.target+fade*(e*cos+(v+decay*e)/frequency*sin);
    axis.velocity=fade*(v*cos-(decay*v+stiffness*e)/frequency*sin);
    if (Math.abs(axis.value-axis.target)<.00005 && Math.abs(axis.velocity)<.0005) { axis.value=axis.target; axis.velocity=0; axis.target=null; }
  } else if (Math.abs(axis.velocity)>.0001) {
    const fade=Math.exp(-9*dt), delta=axis.velocity*(1-fade)/9;
    axis.value=rubberDelta(axis.value,delta,min,max,stretch); axis.velocity*=fade;
    if (axis.value<min || axis.value>max) { axis.target=bound(axis.value,min,max); axis.velocity*=.35; }
  }
}
export const springOffset = (t, velocity, frequency=15, decay=7) => t<=0 ? 0 : velocity/frequency*Math.exp(-decay*t)*Math.sin(frequency*t);

// Rotation only: the receiving scene has no zoom or pan.
export function createElasticOrbit(camera, element, {reduced=()=>false} = {}) {
  const target=camera.position.clone().set(0,0,0), offset=camera.position.clone();
  const yaw=elasticAxis(0), pitch=elasticAxis(1.3);
  let enabled=false, radius=1, drag=null;
  function sync() {
    offset.copy(camera.position).sub(target); radius=Math.max(1,offset.length());
    yaw.value=Math.atan2(offset.x,offset.z); pitch.value=Math.acos(bound(offset.y/radius,-1,1));
    yaw.velocity=pitch.velocity=0; yaw.target=pitch.target=null;
  }
  function paint() {
    const sin=Math.sin(pitch.value);
    camera.position.set(radius*sin*Math.sin(yaw.value),radius*Math.cos(pitch.value),radius*sin*Math.cos(yaw.value)).add(target);
    camera.lookAt(target);
  }
  function finish(cancelled=false, event=null) {
    if (!drag || event && event.pointerId!==drag.id) return;
    const id=drag.id;
    if (cancelled || event && event.timeStamp-drag.at>80) yaw.velocity=pitch.velocity=0;
    drag=null;
    releaseAxis(yaw,controls.minAzimuthAngle,controls.maxAzimuthAngle,reduced());
    releaseAxis(pitch,controls.minPolarAngle,controls.maxPolarAngle,reduced());
    if (element.hasPointerCapture(id)) element.releasePointerCapture(id);
    element.style.cursor=enabled?'grab':'default';
  }
  function down(e) {
    if (!enabled || drag || e.isPrimary===false || e.pointerType==='mouse' && e.button!==0) return;
    sync(); drag={id:e.pointerId,x:e.clientX,y:e.clientY,at:e.timeStamp};
    element.setPointerCapture(e.pointerId); element.style.cursor='grabbing'; e.preventDefault();
  }
  function move(e) {
    if (!drag || e.pointerId!==drag.id) return;
    const dt=bound((e.timeStamp-drag.at)/1000,.008,.06), speed=2*Math.PI/Math.max(1,element.clientHeight)*controls.rotateSpeed;
    const a=yaw.value,b=pitch.value;
    yaw.value=rubberDelta(a,-(e.clientX-drag.x)*speed,controls.minAzimuthAngle,controls.maxAzimuthAngle,.16);
    pitch.value=rubberDelta(b,-(e.clientY-drag.y)*speed,controls.minPolarAngle,controls.maxPolarAngle,.075);
    yaw.velocity=bound(yaw.velocity*.5+(yaw.value-a)/dt*.5,-2,2);
    pitch.velocity=bound(pitch.velocity*.5+(pitch.value-b)/dt*.5,-2,2);
    drag.x=e.clientX; drag.y=e.clientY; drag.at=e.timeStamp; paint(); e.preventDefault();
  }
  const up=e=>finish(false,e), cancel=e=>finish(true,e);
  const hide=()=>{ if (element.ownerDocument.hidden) { finish(true); releaseAxis(yaw,controls.minAzimuthAngle,controls.maxAzimuthAngle,true); releaseAxis(pitch,controls.minPolarAngle,controls.maxPolarAngle,true); } };
  const controls={target,minAzimuthAngle:-.6,maxAzimuthAngle:.6,minPolarAngle:.85,maxPolarAngle:1.48,rotateSpeed:.72,
    get enabled(){return enabled;}, set enabled(value){enabled=!!value;if(!enabled)finish(true);sync();},
    get dragging(){return drag!==null;}, sync,
    update(dt=1/60){
      if(!enabled){sync();return;}
      if(!drag){stepAxis(yaw,dt,controls.minAzimuthAngle,controls.maxAzimuthAngle,.16,reduced());stepAxis(pitch,dt,controls.minPolarAngle,controls.maxPolarAngle,.075,reduced());}
      paint();
    },
    dispose(){finish(true);element.removeEventListener('pointerdown',down);element.removeEventListener('pointermove',move);element.removeEventListener('pointerup',up);element.removeEventListener('pointercancel',cancel);element.removeEventListener('lostpointercapture',cancel);element.ownerDocument.removeEventListener('visibilitychange',hide);}
  };
  element.addEventListener('pointerdown',down);element.addEventListener('pointermove',move);element.addEventListener('pointerup',up);element.addEventListener('pointercancel',cancel);element.addEventListener('lostpointercapture',cancel);element.ownerDocument.addEventListener('visibilitychange',hide);
  sync(); return controls;
}
