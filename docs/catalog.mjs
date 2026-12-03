import {catalog as curated} from './curated.mjs';
import {official,components} from './official.mjs';
export {components};
const curatedById=new Map(curated.map(x=>[x.id,x]));
const distinct=(...xs)=>[...new Set(xs.flat())];
export const catalog=official.map(o=>{
 const c=curatedById.get(o.id);
 if(!c){
  const n=o.name.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  const colors={vermelho:'vermelho',vermelha:'vermelho',azul:'azul',amarelo:'amarelo',amarela:'amarelo',verde:'verde',laranja:'laranja',roxo:'violeta',roxa:'violeta',violeta:'violeta',preto:'preto',preta:'preto',branco:'branco',branca:'branco',marrom:'marrom',rosa:'rosa',cinza:'cinza'};
  const shapeMap={quadrado:'quadrado',quadrada:'quadrado',circulo:'círculo',circular:'círculo',triangulo:'triângulo',retangulo:'retângulo',losango:'losango',coracao:'coração'};
  const tokens=n.split(/[^a-z]+/);const shape=shapeMap[tokens[0]]||'';const color=(shape||tokens[0]==='bandeira')?tokens.map(t=>colors[t]).find(Boolean)||'':'';
  return {...o,color,shape,visualStatus:color||shape?'inferido do nome; não revisado Apple':'não revisado Apple'};
 }
 return {...o,...c,officialName:o.officialName,aliases:distinct(c.aliases,o.aliases,o.name!==c.name?[o.name]:[]),source:'Unicode/CLDR + curadoria piloto',visualStatus:'pendente de revisão Apple'};
});
