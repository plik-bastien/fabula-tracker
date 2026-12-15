export function mountInstaller(){
const $=s=>document.querySelector(s),button=$('#installApp'),label=$('#installLabel'),dialog=$('#installDialog'),help=$('#installHelp'),status=$('#installStatus');if(!button)return;
const mode=matchMedia('(display-mode: standalone)');let pending=null,installed=mode.matches||navigator.standalone===true;
function render(){label.textContent=installed?'Application installée':'Installer';button.disabled=installed;}
function instructions(){const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),android=/Android/.test(navigator.userAgent);help.innerHTML=ios?'<ol><li>Ouvrez ce tracker dans <strong>Safari</strong>.</li><li>Touchez le bouton <strong>Partager</strong>.</li><li>Choisissez <strong>Sur l’écran d’accueil</strong> ou <strong>Ajouter à l’écran d’accueil</strong>.</li><li>Confirmez avec <strong>Ajouter</strong>.</li></ol>':android?'<ol><li>Ouvrez ce tracker dans <strong>Chrome</strong> ou <strong>Samsung Internet</strong>.</li><li>Ouvrez le menu du navigateur.</li><li>Choisissez <strong>Installer l’application</strong> ou <strong>Ajouter à l’écran d’accueil</strong>.</li><li>Confirmez l’installation.</li></ol>':'<p>Ouvrez le menu de votre navigateur et choisissez <strong>Installer l’application</strong> ou <strong>Ajouter à l’écran d’accueil</strong>.</p><p>Sur iPhone ou iPad : dans Safari, utilisez <strong>Partager</strong>, puis <strong>Sur l’écran d’accueil</strong>.</p>';dialog.showModal();}
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();pending=event;render();});
window.addEventListener('appinstalled',()=>{installed=true;pending=null;status.textContent='Application installée.';render();if(dialog.open)dialog.close();});
mode.addEventListener?.('change',()=>{installed=mode.matches||navigator.standalone===true;render();});
$('#closeInstall').onclick=()=>dialog.close();dialog.onclose=()=>button.focus();
button.onclick=async()=>{if(installed)return;status.textContent='';if(typeof navigator.install==='function'){try{await navigator.install();installed=true;render();return;}catch(error){if(error?.name==='AbortError')return;instructions();return;}}
if(pending){const request=pending;pending=null;button.disabled=true;try{await request.prompt();await request.userChoice;}catch{instructions();}finally{render();}return;}instructions();};
render();return {instructions};}
if(typeof document!=='undefined')mountInstaller();
