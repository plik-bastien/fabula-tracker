export function mountSplash(doc=document,win=window){
  const splash=doc.getElementById('appSplash');
  if(!splash)return;
  const started=Date.now();
  let closed=false,waiting=false;
  const dismiss=()=>{
    if(closed||waiting)return;
    const remaining=2000-(Date.now()-started);
    if(remaining>0){waiting=true;win.setTimeout(()=>{waiting=false;dismiss();},remaining);return;}
    closed=true;win.clearTimeout(fallback);splash.classList.add('is-ready');win.setTimeout(()=>splash.remove(),300);
  };
  const fallback=win.setTimeout(dismiss,3500);
  if(doc.readyState==='complete')dismiss();
  else win.addEventListener('load',dismiss,{once:true});
  splash.addEventListener('click',dismiss,{once:true});
}
if(typeof document!=='undefined')mountSplash();
