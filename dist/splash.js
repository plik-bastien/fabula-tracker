export function mountSplash(doc=document,win=window){
  const splash=doc.getElementById('appSplash');
  if(!splash)return;
  let closed=false;
  const dismiss=()=>{if(closed)return;closed=true;win.clearTimeout(fallback);splash.classList.add('is-ready');win.setTimeout(()=>splash.remove(),300);};
  const fallback=win.setTimeout(dismiss,3500);
  if(doc.readyState==='complete')dismiss();
  else win.addEventListener('load',dismiss,{once:true});
  splash.addEventListener('click',dismiss,{once:true});
}
if(typeof document!=='undefined')mountSplash();
