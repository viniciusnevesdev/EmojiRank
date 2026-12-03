import {catalogMeta} from './catalog-meta.mjs';
import {search,parse,explain} from './engine.mjs';
const $=id=>document.getElementById(id);
const quantity=$('quantity');
function syncQuantity(){const n=Number(quantity.value);$('quantity-value').value=String(n);quantity.parentElement.style.setProperty('--range-progress',((n-1)/9*100)+'%');}
quantity.addEventListener('input',syncQuantity);
syncQuantity();
let ranking=[],shown=[],subject='';
const iconHash='62708df98d4cd1301bb5f7575574937c87ef7e2880b37a1b95e7ee68d4f0040b';
let copyIcon='';
function getSavedIcon(){try{return localStorage.getItem('er-copy-svg')||''}catch{return ''}}
async function verifiedIcon(svg){const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(svg)))].map(x=>x.toString(16).padStart(2,'0')).join('');return hash===iconHash}
function glyph(){const el=document.createElement('span');el.className='copy-glyph';el.setAttribute('aria-hidden','true');return el}
function applyCopyIcon(svg){copyIcon=svg;document.documentElement.style.setProperty('--copy-icon','url("data:image/svg+xml;base64,'+btoa(String.fromCharCode(...new TextEncoder().encode(svg)))+'")');const b=$('copy');if(!b.querySelector('.copy-glyph'))b.prepend(glyph());render();}
const savedIcon=getSavedIcon();if(savedIcon)verifiedIcon(savedIcon).then(ok=>{if(ok)applyCopyIcon(savedIcon)}).catch(()=>{});
$('copy-icon-file').addEventListener('change',async e=>{try{const file=e.target.files[0];if(!file||file.size>100000)throw Error();const svg=await file.text();if(!await verifiedIcon(svg))throw Error();try{localStorage.setItem('er-copy-svg',svg)}catch{}applyCopyIcon(svg);$('icon-status').textContent='Ícone original carregado neste dispositivo.'}catch{$('icon-status').textContent='Arquivo diferente do SVG original do MMU.'}});
$('catalog-info').textContent='Emoji '+catalogMeta.emojiVersion+' · CLDR '+catalogMeta.cldrVersion+' · '+catalogMeta.count+' sequências · atualizado em '+new Date(catalogMeta.updated).toLocaleDateString('pt-BR');
async function checkUpdate(manual=false){if(!navigator.onLine){if(manual)$('update-status').textContent='Sem conexão. Catálogo local preservado.';return}try{const r=await fetch('./catalog-meta.json',{cache:'no-store'});if(!r.ok)throw Error();const remote=await r.json();if(remote.catalogSha256!==catalogMeta.catalogSha256){$('update-status').textContent='Novo catálogo disponível. Reabra o aplicativo para aplicar.';if('serviceWorker'in navigator){const reg=await navigator.serviceWorker.getRegistration();await reg?.update()}}else if(manual)$('update-status').textContent='Catálogo local atualizado em relação à versão publicada.';}catch{if(manual)$('update-status').textContent='Não foi possível verificar. Catálogo local preservado.';}}
$('check-update').onclick=()=>checkUpdate(true);
checkUpdate();
window.addEventListener('online',()=>checkUpdate());

function msg(t){$('status').textContent=t}
async function copy(t){try{await navigator.clipboard.writeText(t);msg('Copiado.')}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}finally{a.remove()}msg(ok?'Copiado.':'Não foi possível copiar.');}}
function render(){const ol=$('list');ol.replaceChildren();shown.forEach((h,i)=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.className='result';b.setAttribute('aria-label','Copiar '+h.name);for(const [cl,txt] of [['rank',String(i+1)+'.'],['emoji',h.emoji],['copyhint','Copiar']]){const s=document.createElement('span');s.className=cl;s.textContent=txt;if(cl==='copyhint'&&copyIcon){s.className='copy-glyph';s.textContent='';s.setAttribute('aria-hidden','true')}b.append(s)}b.onclick=()=>copy(h.emoji);li.append(b);ol.append(li)});$('count').textContent=shown.length+' emojis';$('copy').disabled=!shown.length;$('more').disabled=shown.length>=ranking.length;}
function append(n){if(!subject){msg('Pesquise um assunto primeiro.');return}if(!n){msg('Informe uma quantidade positiva.');return}shown.push(...ranking.slice(shown.length,shown.length+n));render();msg(shown.length?'Pesquisa: '+subject+(shown.length===ranking.length?' · opções pertinentes esgotadas.':''):'Nenhum resultado. Tente outro termo.')}
$('search').onsubmit=e=>{e.preventDefault();const p=parse($('query').value,Number($('quantity').value));if(p.type==='more'){append(p.n);return}subject=p.q;ranking=search(subject);shown=[];append(p.n);const why=$('why');why.replaceChildren();shown.slice(0,3).forEach(h=>{const li=document.createElement('li');li.textContent=h.emoji+' '+explain(h)+(Number(h.emojiVersion)>=18?' (Emoji '+h.emojiVersion+'; exibição depende do sistema.)':'');why.append(li)});$('reasons').hidden=!shown.length;$('reasons').open=!!shown.length;};
$('more').onclick=()=>append(10);$('copy').onclick=()=>copy(shown.map(h=>h.emoji).join(' '));
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>msg('Cache offline indisponível.'));
