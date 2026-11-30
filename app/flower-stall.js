// Small botanical illustrations keep the picker light and sharp at every screen size.
const petals=(n,draw)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n})">${draw(i)}</g>`).join('');
const heads={
  rose:()=>`<g fill="#e979a5" stroke="#b94976" stroke-width=".7">${petals(7,()=>'<path d="M0 4C-23 5-27-13-13-23Q-6-13 5-16C21-12 19 10 0 4Z"/>')}<circle r="13" fill="#f4a5c4"/><path d="M-9 3C-14-12 10-16 11-3S-7 10-6 0 6-7 5 0 0 3 0-1" fill="none" stroke="#b84073" stroke-width="3" stroke-linecap="round"/></g>`,
  daisy:()=>`<g fill="#fffdf1" stroke="#d7cfa5" stroke-width=".6">${petals(13,()=>'<ellipse cy="-16" rx="5.1" ry="14"/>')}<circle r="10" fill="#efbf34"/>${petals(9,()=>'<circle cy="-5" r="1" fill="#b38b24" stroke="none"/>')}</g>`,
  tulip:()=>'<path d="M-20-15Q-24 18 0 22 23 17 20-16L9-7 0-24-9-7Z" fill="#e96d9d" stroke="#ad426f" stroke-width="1"/><path d="M-19-14Q-9-10 0 21M19-15Q8-9 0 21" fill="none" stroke="#f5a2bf" stroke-width="2"/>',
  dahlia:()=>`<g stroke="#b56869" stroke-width=".6">${[1,.72,.45].map((s,k)=>`<g transform="scale(${s})" fill="${['#efaa8d','#f7c2a2','#ffe1b4'][k]}">${petals(12,i=>`<path transform="rotate(${k*14})" d="M0 4Q-12-5 0-30 12-5 0 4Z"/>`)}</g>`).join('')}<circle r="4" fill="#edbd56"/></g>`,
  lavender:()=>`<path d="M0 24V-38" stroke="#5d7951" stroke-width="2"/>${Array.from({length:8},(_,i)=>`<ellipse cx="${i%2?4:-4}" cy="${19-i*7}" rx="${7-i*.4}" ry="5.5" transform="rotate(${i%2?25:-25} ${i%2?4:-4} ${19-i*7})" fill="${i%2?'#9c8cc7':'#c0addc'}" stroke="#76659d" stroke-width=".5"/>`).join('')}`,
};
export function stallFlower(species,bunch=true){
  if(!Object.hasOwn(heads,species))throw new Error('Unknown stall flower');
  const stem=(x,y,angle,scale)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"><path d="M0 128Q-5 78 0 4" stroke="#487650" stroke-width="3" fill="none"/><path d="M-2 91Q-28 89-28 66-5 68-2 91ZM0 72Q24 70 25 51 5 54 0 72Z" fill="#4e895d"/><g>${heads[species]()}</g></g>`;
  return `<svg viewBox="0 0 160 180" aria-hidden="true" focusable="false">${bunch?'<ellipse cx="80" cy="169" rx="45" ry="6" fill="#173e3020"/>':''}${bunch?stem(48,49,-13,.78)+stem(108,51,15,.78)+stem(80,35,0,.9):stem(80,43,-8,.9)}${bunch?'<path d="M40 117H120L111 165Q80 176 49 165Z" fill="#a3b4ab" stroke="#6b8277"/><path d="M44 120 52 163M116 120 108 163" fill="none" stroke="#d8e0d8" stroke-width="3"/><ellipse cx="80" cy="117" rx="40" ry="6" fill="#c6d0c6" stroke="#6b8277"/><path d="M57 120 59 141M103 120 101 142" stroke="#6e8a70" stroke-width="2"/><path d="M36 126Q20 148 49 154M124 126Q140 148 111 154" fill="none" stroke="#7c9184" stroke-width="2"/>':''}</svg>`;
}
export function flyPickedFlower(button,species,stage){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const from=button.getBoundingClientRect(),to=stage.getBoundingClientRect();
  // On a phone the preview can be above the viewport; let the stem leave towards it.
  const x=from.left+from.width/2-40,y=from.top+20,dx=to.left+to.width*.52-40-x,dy=to.top+to.height*.42-70-y;
  const flower=document.createElement('span');flower.className='picked-flower';flower.innerHTML=stallFlower(species,false);flower.style.left=`${x}px`;flower.style.top=`${y}px`;document.body.append(flower);
  const animation=flower.animate([{transform:'translate(0,0) rotate(-8deg) scale(1)',opacity:1},{transform:`translate(${dx*.48}px,${dy*.45-65}px) rotate(16deg) scale(.95)`,opacity:1,offset:.48},{transform:`translate(${dx}px,${dy}px) rotate(-4deg) scale(.45)`,opacity:0}],{duration:620,easing:'cubic-bezier(.22,.65,.3,1)'});
  animation.finished.catch(()=>{}).finally(()=>flower.remove());
}
