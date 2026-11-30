/* Interactive garment colour choices. Recolour only matching garment pixels;
   keep the face, orange fur, white trims, embroidery and existing texture. */
(() => {
 'use strict';
 let picture=null,loading=null;
 function hsl(r,g,b){r/=255;g/=255;b/=255;const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=max===r?((g-b)/d)%6:max===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360;}return [h,s,l];}
 function rgb(h,s,l){const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;const parts=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return parts.map(v=>Math.round((v+m)*255));}
 function texture(){
  const path='assets/characters/lumi-winter-clothes-sheet-v2.png';
  if(typeof location==='undefined'||location.protocol!=='file:')return Promise.resolve(path);
  if(window.LUMI_CLOTHES_TEXTURE)return Promise.resolve(window.LUMI_CLOTHES_TEXTURE);
  return new Promise(resolve=>{const script=document.createElement('script');script.src='assets/clothes-texture.js';script.onload=()=>resolve(window.LUMI_CLOTHES_TEXTURE||path);script.onerror=()=>resolve(path);document.head.append(script);});
 }
 function load(){if(picture)return Promise.resolve(picture);if(!loading)loading=texture().then(src=>new Promise(resolve=>{const im=new Image();im.onload=()=>{picture=im;resolve(im);};im.onerror=()=>resolve(null);im.src=src;}));return loading;}
 window.LUMI_PAINT_CLOTHES=async function(canvas,state){
  if(typeof Image==='undefined'||!canvas?.getContext)return;
  const current={character:state.character,costume:state.costume,hat:state.hat,coat:state.coat,boots:state.boots};
  const image=await load();if(!image||!canvas.isConnected)return;
  const ctx=canvas.getContext('2d'),index=current.character==='Lumi'?current.costume==='dress'?4:3:2;
  ctx.drawImage(image,index%3*512,Math.floor(index/3)*512,512,512,0,0,512,512);
  try{
   const frame=ctx.getImageData(0,0,512,512),p=frame.data,table=window.LUMI_REVIEW.colours;
   const targets=Object.fromEntries(['hat','coat','boots'].map(part=>{const hex=table[current[part]];return [part,hsl(parseInt(hex.slice(1,3),16),parseInt(hex.slice(3,5),16),parseInt(hex.slice(5,7),16))];}));
   for(let y=0;y<512;y++)for(let x=0;x<512;x++){
    const i=(y*512+x)*4,[h,s,l]=hsl(p[i],p[i+1],p[i+2]);if(s<.18||l<.05||l>.88)continue;
    // Reserve the entire face, including reddish shadows near the hat rim.
    if(x>175&&x<435&&y>145&&y<270)continue;
    let part=null;
    if(y<205&&x>90&&x<430&&current.costume!=='dress'&&(current.character==='Lumi'?(h<14||h>344):(h>58&&h<160)))part='hat';
    if(y>226&&y<441&&x>145&&x<455&&h>182&&h<262)part='coat';
    if(y>444&&x>175&&x<425&&(current.character==='Lumi'?(current.costume==='dress'?h>180&&h<260:h<17||h>344):h>25&&h<65))part='boots';
    if(!part)continue;
    const [th,ts,tl]=targets[part],light=current[part]==='white'?.68+l*.26:current[part]==='black'?.08+l*.22:Math.min(.82,Math.max(.12,l+(tl-.48)*.3));
    const [r,g,b]=rgb(th,ts<.1?ts:Math.min(.95,Math.max(.3,s*.85+ts*.15)),light);p[i]=r;p[i+1]=g;p[i+2]=b;
   }
   ctx.putImageData(frame,0,0);
  }catch{ /* Local-file browsers may disallow pixel reads; keep the original drawing. */ }
 };
})();
