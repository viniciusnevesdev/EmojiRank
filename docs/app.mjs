import {catalogMeta} from './catalog-meta.mjs';
import {search,parse,explain} from './engine.mjs';
const $=id=>document.getElementById(id);
const quantity=$('quantity');
function syncQuantity(){const n=Number(quantity.value);$('quantity-value').value=String(n);quantity.parentElement.style.setProperty('--range-progress',((n-1)/9*100)+'%');}
quantity.addEventListener('input',syncQuantity);
syncQuantity();
let ranking=[],shown=[],subject='';
$('catalog-info').textContent='Emoji '+catalogMeta.emojiVersion+' · CLDR '+catalogMeta.cldrVersion+' · '+catalogMeta.count+' sequências · atualizado em '+new Date(catalogMeta.updated).toLocaleDateString('pt-BR');
async function checkUpdate(manual=false){if(!navigator.onLine){if(manual)$('update-status').textContent='Sem conexão. Catálogo local preservado.';return}try{const r=await fetch('./catalog-meta.json',{cache:'no-store'});if(!r.ok)throw Error();const remote=await r.json();if(remote.catalogSha256!==catalogMeta.catalogSha256){$('update-status').textContent='Novo catálogo disponível. Reabra o aplicativo para aplicar.';if('serviceWorker'in navigator){const reg=await navigator.serviceWorker.getRegistration();await reg?.update()}}else if(manual)$('update-status').textContent='Catálogo local atualizado em relação à versão publicada.';}catch{if(manual)$('update-status').textContent='Não foi possível verificar. Catálogo local preservado.';}}
$('check-update').onclick=()=>checkUpdate(true);
checkUpdate();
window.addEventListener('online',()=>checkUpdate());

function msg(t){$('status').textContent=t}
async function copy(t){try{await navigator.clipboard.writeText(t);msg('Copiado.')}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}finally{a.remove()}msg(ok?'Copiado.':'Não foi possível copiar.');}}
function render(){const ol=$('list');ol.replaceChildren();shown.forEach((h,i)=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.className='result';b.setAttribute('aria-label','Copiar '+h.name);for(const [cl,txt] of [['rank',String(i+1)+'.'],['emoji',h.emoji],['copyhint','Copiar']]){const s=document.createElement('span');s.className=cl;s.textContent=txt;if(cl==='copyhint'){s.className='copy-glyph';s.textContent='';s.setAttribute('aria-hidden','true')}b.append(s)}b.onclick=()=>copy(h.emoji);li.append(b);ol.append(li)});$('count').textContent=shown.length+' emojis';$('copy').disabled=!shown.length;$('more').disabled=shown.length>=ranking.length;}
function append(n){if(!subject){msg('Pesquise um assunto primeiro.');return}if(!n){msg('Informe uma quantidade positiva.');return}shown.push(...ranking.slice(shown.length,shown.length+n));render();msg(shown.length?'Pesquisa: '+subject+(shown.length===ranking.length?' · opções pertinentes esgotadas.':''):'Nenhum resultado. Tente outro termo.')}
$('search').onsubmit=e=>{e.preventDefault();const p=parse($('query').value,Number($('quantity').value));if(p.type==='more'){append(p.n);return}subject=p.q;ranking=search(subject);shown=[];append(p.n);const why=$('why');why.replaceChildren();shown.slice(0,3).forEach(h=>{const li=document.createElement('li');li.textContent=h.emoji+' '+explain(h)+(Number(h.emojiVersion)>=18?' (Emoji '+h.emojiVersion+'; exibição depende do sistema.)':'');why.append(li)});$('reasons').hidden=!shown.length;$('reasons').open=!!shown.length;};
$('more').onclick=()=>append(10);$('copy').onclick=()=>copy(shown.map(h=>h.emoji).join(' '));
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>msg('Cache offline indisponível.'));
