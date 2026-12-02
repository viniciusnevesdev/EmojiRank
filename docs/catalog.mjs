// Catálogo piloto autoral. Não representa dados oficiais CLDR nem inspeção Apple homologada.
// Formato: caractere|nome|sinônimos|conceitos|contexto|cor predominante|forma|outras cores
const raw = `🚨|sirene|giroflex,luz policial,sinalizador|alerta,urgência,emergência,perigo,atenção|polícia,resgate|vermelho|cúpula|branco
⚠️|aviso de perigo|advertência|alerta,atenção,risco,importância|segurança,urgência|amarelo|triângulo|preto
❗|exclamação|ponto de exclamação|atenção,ênfase,importância,urgência|aviso|vermelho|vertical|
‼️|dupla exclamação||urgência,ênfase,importância,atenção|aviso|vermelho|vertical|
🔔|sino|campainha|notificação,alerta,lembrete,atenção|aviso|amarelo|arredondado|
📢|megafone|alto falante|anúncio,comunicação,atenção,alerta|divulgação|branco|cone|azul
📣|megafone de torcida||anúncio,atenção,incentivo|torcida|vermelho|cone|branco
🆘|pedido de socorro|sos|emergência,urgência,ajuda,alerta|resgate|vermelho|quadrado|branco
🛑|placa pare|stop|parada,proibição,rigidez,regras,alerta|trânsito,segurança|vermelho|octógono|branco
⛔|entrada proibida||proibição,restrição,regras,impedimento|trânsito|vermelho|círculo|branco
🚫|proibido|proibição|restrição,regras,rigidez,impedimento|segurança|vermelho|círculo|branco
🚷|proibido pedestres||restrição,proibição,regras|trânsito|vermelho|círculo|preto,branco
🚩|bandeira triangular||alerta,atenção,sinal,risco|marcação|vermelho|triângulo|
🚓|carro de polícia|viatura|polícia,autoridade,emergência|segurança,sirene|branco||azul,vermelho,preto
🚑|ambulância||resgate,emergência,urgência|saúde,sirene|branco||vermelho
🚒|caminhão de bombeiros||incêndio,resgate,emergência|segurança,sirene|vermelho||
🫡|saudação militar|continência|disciplina,obediência,autoridade,respeito,rigidez|militar,hierarquia,regras|amarelo|círculo|
🪖|capacete militar||militar,disciplina,rigidez,exército|guerra,proteção,obediência|verde|arredondado|
💂|guarda||disciplina,autoridade,obediência|militar,hierarquia|preto||vermelho
👮|policial||autoridade,regras,obediência,disciplina|polícia,segurança,militar|azul||amarelo
🎖️|medalha militar||mérito,honra,disciplina,hierarquia|militar,exército|amarelo||vermelho,azul
🏅|medalha esportiva||mérito,conquista,disciplina|esporte|amarelo|círculo|
🔒|cadeado||segurança,bloqueio,restrição,rigidez|privacidade,regras|amarelo||cinza
🔐|cadeado com chave||privacidade,segurança,restrição|proteção|amarelo||cinza
📋|prancheta||lista,regras,controle,disciplina|organização,trabalho|marrom|retângulo|branco
⚖️|balança||justiça,equilíbrio,regras,rigor|direito,autoridade|cinza||
📏|régua||medida,distância,precisão,calibração,rigidez|matemática,ajuste|amarelo|retângulo|
📐|esquadro||ângulo,precisão,medida,calibração|geometria|amarelo|triângulo|
🎓|chapéu de formatura|capelo|educação,formação,ensino,universidade|pedagogia,estudo|preto||
🧑‍🏫|professor|docente,educador|educação,ensino,pedagogia|escola,aprendizado|||
📚|livros||estudo,educação,conhecimento,ensino|escola,pedagogia|multicolorido|retângulo|
🏫|escola||educação,ensino,pedagogia|estudo|marrom||amarelo
🧠|cérebro||inteligência,conhecimento,aprendizado|educação|rosa||
📝|anotação|nota|escrita,estudo,registro|educação,ensino|branco|retângulo|amarelo
📖|livro aberto||leitura,estudo,conhecimento,educação|ensino|branco||marrom
✏️|lápis||escrita,desenho,estudo|escola,educação|amarelo|alongado|
🖊️|caneta||escrita,registro,estudo|escola,trabalho|azul|alongado|
🖍️|giz de cera||desenho,arte,educação|escola|vermelho|alongado|
🔬|microscópio||ciência,estudo,análise,precisão|educação,laboratório|cinza||
🔭|telescópio||observação,distância,ciência|astronomia,educação|cinza||
🧪|tubo de ensaio||ciência,experimento,calibração|laboratório|verde|cilindro|
⚙️|engrenagem||configuração,ajuste,mecanismo,calibração|tecnologia,engenharia|cinza|círculo|
🎚️|controle deslizante|slider|ajuste,calibração,configuração,regulagem|áudio,controle|cinza|retângulo|
🎛️|botões de controle||ajuste,calibração,regulagem,configuração|áudio,controle|cinza|retângulo|
🔧|chave inglesa||ajuste,manutenção,configuração,calibração|mecânica|cinza|alongado|
🪛|chave de fenda||ajuste,reparo,manutenção|ferramenta|vermelho|alongado|cinza
🛠️|ferramentas||reparo,ajuste,configuração|manutenção|cinza||
🔩|parafuso||fixação,ajuste,precisão|mecânica|cinza||
🧰|caixa de ferramentas||manutenção,ajuste,configuração|mecânica|vermelho|retângulo|
🎯|alvo||precisão,foco,calibração,objetivo|atenção,meta|vermelho|círculo|branco,azul
⏱️|cronômetro||tempo,precisão,calibração|medição,urgência|cinza|círculo|
⏰|despertador||tempo,alarme,urgência,lembrete|atenção|vermelho|círculo|branco
⌛|ampulheta||tempo,espera,urgência|prazo|amarelo||marrom
↔️|seta esquerda direita||distância,separação,afastamento|movimento,medição|azul|quadrado|branco
↕️|seta cima baixo||distância,altura,separação|movimento|azul|quadrado|branco
🛣️|rodovia||distância,viagem,afastamento|transporte|cinza||
🌉|ponte noturna||distância,conexão,separação|viagem|azul||
🧍|pessoa em pé||presença,isolamento,distância|comportamento|||
🚶|pessoa caminhando||afastamento,movimento,distância|viagem|||
✈️|avião||viagem,distância,afastamento|transporte|branco||azul
🧭|bússola||orientação,direção,distância|viagem|cinza|círculo|vermelho
📍|alfinete de mapa||localização,marcação,distância|mapa|vermelho||
🌍|globo terrestre||mundo,distância,geografia|viagem|azul|círculo|verde
🟥|quadrado vermelho||cor,geometria||vermelho|quadrado|
🟧|quadrado laranja||cor,geometria||laranja|quadrado|
🟨|quadrado amarelo||cor,geometria||amarelo|quadrado|
🟩|quadrado verde||cor,geometria||verde|quadrado|
🟦|quadrado azul||cor,geometria||azul|quadrado|
🟪|quadrado violeta||cor,geometria||violeta|quadrado|
🟫|quadrado marrom||cor,geometria||marrom|quadrado|
⬛|quadrado preto||cor,geometria||preto|quadrado|
⬜|quadrado branco||cor,geometria||branco|quadrado|
🔴|círculo vermelho||cor,geometria||vermelho|círculo|
🟠|círculo laranja||cor,geometria||laranja|círculo|
🟡|círculo amarelo||cor,geometria||amarelo|círculo|
🟢|círculo verde||cor,geometria||verde|círculo|
🔵|círculo azul||cor,geometria||azul|círculo|
🟣|círculo violeta||cor,geometria||violeta|círculo|
🟤|círculo marrom||cor,geometria||marrom|círculo|
⚫|círculo preto||cor,geometria||preto|círculo|
⚪|círculo branco||cor,geometria||branco|círculo|
🔺|triângulo vermelho||cor,geometria||vermelho|triângulo|
🔻|triângulo vermelho invertido||cor,geometria||vermelho|triângulo|
🔶|losango laranja||cor,geometria||laranja|losango|
🔷|losango azul||cor,geometria||azul|losango|
❤️|coração vermelho||amor,afeto,carinho,paixão|emoção|vermelho|coração|
🧡|coração laranja||amor,afeto,carinho|emoção|laranja|coração|
💛|coração amarelo||amor,afeto,amizade|emoção|amarelo|coração|
💚|coração verde||amor,afeto,esperança|emoção|verde|coração|
💙|coração azul||amor,afeto,confiança|emoção|azul|coração|
💜|coração violeta||amor,afeto,carinho|emoção|violeta|coração|
🖤|coração preto||amor,luto,afeto|emoção|preto|coração|
🤍|coração branco||amor,paz,afeto|emoção|branco|coração|
🩷|coração rosa||amor,carinho,afeto|emoção|rosa|coração|
😈|rosto sorridente com chifres||travessura,maldade|humor|violeta|círculo|
👿|rosto zangado com chifres||raiva,maldade|emoção|violeta|círculo|
🔮|bola de cristal||magia,previsão,mistério|fantasia|violeta|círculo|
🍆|berinjela||vegetal,alimento|culinária|violeta|alongado|verde
🍇|uvas||fruta,alimento|culinária|violeta||verde
💡|lâmpada|luz|ideia,criatividade,solução|inovação|amarelo|arredondado|
💅|esmalte de unhas|manicure|unhas,beleza,estética|salão|rosa||vermelho
✨|brilhos||brilhante,brilho,beleza,destaque|estética|amarelo|estrela|
💎|diamante||luxo,beleza,precisão|estética|azul|losango|
🅰️|botão letra a||letra,símbolo||vermelho|quadrado|branco
🅱️|botão letra b||letra,símbolo||vermelho|quadrado|branco
🅾️|botão letra o||letra,símbolo||vermelho|quadrado|branco
🆎|botão letras ab||letra,símbolo||vermelho|quadrado|branco
🔋|bateria||energia,carga,nível|tecnologia|verde|retângulo|cinza
🔌|plugue||energia,conexão|tecnologia|preto||
📱|celular|telefone|comunicação,tecnologia|trabalho|preto|retângulo|
💻|notebook|computador|tecnologia,trabalho,configuração|informática|cinza|retângulo|
🖥️|computador de mesa||tecnologia,configuração|informática|cinza|retângulo|
🔍|lupa||pesquisa,busca,investigação,atenção|análise|azul|círculo|cinza
🟰|sinal de igualdade||igualdade,equilíbrio,precisão|matemática|cinza||
✅|marca de seleção||aprovação,confirmação,correto|controle|verde|quadrado|branco
❌|marca de erro||erro,rejeição,proibição|controle|vermelho||
🆕|novo||novidade,atualização|informação|azul|quadrado|branco
🔄|setas circulares||atualização,repetição,ajuste|configuração|azul|quadrado|branco
`;
export const catalog=raw.trim().split('\n').map(line=>{const [emoji,name,aliases,meaning,context,color,shape,secondary]=line.split('|'); return {emoji,id:[...emoji].map(c=>c.codePointAt(0).toString(16)).join('-'),name,aliases:aliases?aliases.split(','):[],meaning:meaning?meaning.split(','):[],context:context?context.split(','):[],color:color||'',shape:shape||'',secondary:secondary?secondary.split(','):[],priority:({'❤️':5,'🧑‍🏫':5,'🫡':4,'🚨':5}[emoji]||0),visualStatus:'pendente de revisão Apple',source:'curadoria piloto'}});
