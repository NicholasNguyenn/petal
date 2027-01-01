// DOM flights use transparent renders of the real flower, never a substitute drawing.
export const stallFlower=()=>'<span class="stall-loading" aria-hidden="true">⋯</span>';
export function createStemFlight(src,button,stage){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return null;
  const source=button.querySelector('.stall-bunch').getBoundingClientRect(),box=stage.getBoundingClientRect();
  const image=document.createElement('img');image.className='picked-flower';image.alt='';image.src=src;image.style.width='100px';image.style.height='190px';image.style.transformOrigin='50% 20%';
  const start={x:source.left+source.width/2-50,y:source.top+source.height/2-38},wait={x:box.left+box.width*.5-50,y:Math.max(12,box.top+box.height*.16)};
  image.style.left=`${start.x}px`;image.style.top=`${start.y}px`;document.body.append(image);
  let removed=false,landed=false;const first=image.animate([{transform:'translate(0,0) scale(.5) rotate(-5deg)'},{transform:'translate(0,-65px) scale(.9) rotate(8deg)',offset:.3},{transform:`translate(${wait.x-start.x}px,${wait.y-start.y}px) rotate(-4deg)`}],{duration:650,easing:'cubic-bezier(.22,.65,.3,1)',fill:'forwards'});
  const remove=()=>{if(removed)return;removed=true;first.cancel();image.remove();};
  const timeout=setTimeout(remove,61000);
  return {cancel(){clearTimeout(timeout);remove();},async land(target,done){
    if(landed||removed){done();return;}if(matchMedia('(prefers-reduced-motion: reduce)').matches){clearTimeout(timeout);remove();done();return;}landed=true;
    try{await first.finished;}catch{}if(removed){done();return;}
    const at=image.getBoundingClientRect();first.cancel();image.src=target.src;image.style.left=`${target.x}px`;image.style.top=`${target.y}px`;image.style.width=`${target.width}px`;image.style.height=`${target.height}px`;
    const dx=at.left-target.x,dy=at.top-target.y,sx=at.width/target.width,sy=at.height/target.height;image.style.transformOrigin='0 0';
    const landing=image.animate([{transform:`translate(${dx}px,${dy}px) scale(${sx},${sy})`},{transform:'translate(0,0) scale(1,1)'}],{duration:360,easing:'cubic-bezier(.2,.8,.25,1)',fill:'forwards'});
    try{await landing.finished;}catch{}done();clearTimeout(timeout);remove();
  }};
}
