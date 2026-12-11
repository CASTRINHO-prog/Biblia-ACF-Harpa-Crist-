let tela = document.getElementById("tela");
let titulo = document.getElementById("titulo");
let historico = [];

let livrosAntigo = ["Gênesis","Êxodo","Levítico","Números","Deuteronómio","Josué","Juízes","Rute","1 Samuel","2 Samuel","1 Reis","2 Reis","1 Crónicas","2 Crónicas","Esdras","Neemias","Ester","Jó","Salmos","Provérbios","Eclesiastes","Cânticos","Isaías","Jeremias","Lamentações","Ezequiel","Daniel","Oseias","Joel","Amós","Obadias","Jonas","Miqueias","Naum","Habacuque","Sofonias","Ageu","Zacarias","Malaquias"];
let livrosNovo = ["Mateus","Marcos","Lucas","João","Atos","Romanos","1 Coríntios","2 Coríntios","Gálatas","Efésios","Filipenses","Colossenses","1 Tessalonicenses","2 Tessalonicenses","1 Timóteo","2 Timóteo","Tito","Filemom","Hebreus","Tiago","1 Pedro","2 Pedro","1 João","2 João","3 João","Judas","Apocalipse"];

let harpa = [];
try{ harpa = HARPA_DATA.map(h=>({n:h.numero, t:h.titulo, l:h.letra})); }catch(e){}
let dicionario = [
{"palavra":"Abel","categoria":"Nomes Bíblicos","definicao":"Filho de Adão, tipo do verdadeiro adorador, que ofereceu sangue por revelação.","versiculo":"Génesis 4:4"},
{"palavra":"Abraão","categoria":"Nomes Bíblicos","definicao":"Pai da fé, chamado para fora, que creu na promessa.","versiculo":"Génesis 12:1"},
{"palavra":"Adonai","categoria":"Divindade","definicao":"Senhor, Mestre, Dono. Deus como Senhor de tudo.","versiculo":"Génesis 15:2"},
{"palavra":"Alfa e Ómega","categoria":"Divindade","definicao":"O Princípio e o Fim, o mesmo Deus do Génesis ao Apocalipse.","versiculo":"Apocalipse 1:8"},
{"palavra":"Anjo do Senhor","categoria":"Divindade","definicao":"O próprio Deus em forma de Anjo, o Logos antes de vir em carne.","versiculo":"Génesis 22:11"},
{"palavra":"Anticristo","categoria":"Palavras Profundas","definicao":"Espírito contra Cristo, que começa como engano e termina como homem encarnado.","versiculo":"1 João 2:18"},
{"palavra":"Apostasia","categoria":"Palavras Profundas","definicao":"Afastar-se da Palavra original, caindo em credos e tradições.","versiculo":"2 Tessalonicenses 2:3"},
{"palavra":"Arrependimento","categoria":"Palavras Profundas","definicao":"Mudança total de mente, voltar-se para Deus e Sua Palavra.","versiculo":"Atos 2:38"},
{"palavra":"Árvore da Vida","categoria":"Palavras Profundas","definicao":"Jesus, a fonte de vida eterna, no Éden e na Nova Jerusalém.","versiculo":"Génesis 2:9"},
{"palavra":"Árvore do Conhecimento","categoria":"Palavras Profundas","definicao":"A escolha entre a Palavra de Deus e o raciocínio humano.","versiculo":"Génesis 2:17"},
{"palavra":"Babilónia","categoria":"Palavras Profundas","definicao":"Confusão, sistema religioso misturado, que será julgada.","versiculo":"Apocalipse 17:5"},
{"palavra":"Batismo","categoria":"Palavras Profundas","definicao":"Imersão em água em Nome do Senhor Jesus Cristo para remissão dos pecados.","versiculo":"Atos 2:38"},
{"palavra":"Batismo do Espírito Santo","categoria":"Palavras Profundas","definicao":"Ser cheio do Espírito, com vida mudada e Palavra revelada.","versiculo":"Atos 2:4"},
{"palavra":"Caim","categoria":"Nomes Bíblicos","definicao":"Filho da serpente, tipo do religioso que oferece culto sem sangue.","versiculo":"Génesis 4:8"},
{"palavra":"Coluna de Fogo","categoria":"Divindade","definicao":"Forma visível de Deus, que guiou Israel e apareceu nesta era.","versiculo":"Êxodo 13:21"},
{"palavra":"Cordeiro","categoria":"Nomes Bíblicos","definicao":"Jesus, o Cordeiro de Deus que tira o pecado do mundo.","versiculo":"João 1:29"},
{"palavra":"Cristo","categoria":"Nomes Bíblicos","definicao":"O Ungido, o Messias. Não é sobrenome, é o ofício.","versiculo":"Mateus 16:16"},
{"palavra":"Cura Divina","categoria":"Palavras Profundas","definicao":"Deus sarando o corpo pela fé na expiação.","versiculo":"Isaías 53:5"},
{"palavra":"Céu Novo e Terra Nova","categoria":"Palavras Profundas","definicao":"Restauração final, onde Deus habitará com Seu povo.","versiculo":"Apocalipse 21:1"},
{"palavra":"Daniel","categoria":"Nomes Bíblicos","definicao":"Profeta no cativeiro, que viu os reinos e o fim dos tempos.","versiculo":"Daniel 2:19"},
{"palavra":"Davi","categoria":"Nomes Bíblicos","definicao":"Homem segundo o coração de Deus, rei e profeta, tipo de Cristo Rei.","versiculo":"1 Samuel 13:14"},
{"palavra":"Denominação","categoria":"Palavras Profundas","definicao":"Sistema do homem que prende a Palavra e impede a revelação.","versiculo":"Apocalipse 17:5"},
{"palavra":"Discernimento","categoria":"Palavras Profundas","definicao":"Sinal do Filho do Homem, conhecer os pensamentos do coração.","versiculo":"João 4:18"},
{"palavra":"Dons","categoria":"Palavras Profundas","definicao":"Manifestações do Espírito na Igreja para edificação, quando em ordem.","versiculo":"1 Coríntios 12:7"},
{"palavra":"Éden","categoria":"Palavras Profundas","definicao":"Jardim original, lar perfeito de Deus com o homem, que será restaurado.","versiculo":"Génesis 2:8"},
{"palavra":"El Elyon","categoria":"Divindade","definicao":"O Deus Altíssimo, possuidor dos céus e da terra.","versiculo":"Génesis 14:18"},
{"palavra":"El Olam","categoria":"Divindade","definicao":"O Deus Eterno, sem princípio nem fim.","versiculo":"Génesis 21:33"},
{"palavra":"El Shaddai","categoria":"Divindade","definicao":"O Deus Todo-Poderoso, que nutre como mãe nutre o filho.","versiculo":"Génesis 17:1"},
{"palavra":"Elias","categoria":"Nomes Bíblicos","definicao":"Profeta do fogo, que deve vir antes do grande dia, espírito que restaura.","versiculo":"Malaquias 4:5"},
{"palavra":"Eliseu","categoria":"Nomes Bíblicos","definicao":"Sucessor de Elias, com porção dobrada.","versiculo":"2 Reis 2:9"},
{"palavra":"Elohim","categoria":"Divindade","definicao":"Deus Criador, todo-suficiente, que existe por Si mesmo.","versiculo":"Génesis 1:1"},
{"palavra":"Emanuel","categoria":"Nomes Bíblicos","definicao":"Deus connosco. Deus habitando entre os homens em carne.","versiculo":"Mateus 1:23"},
{"palavra":"Enoque","categoria":"Nomes Bíblicos","definicao":"Andou com Deus e foi arrebatado sem ver a morte, tipo do rapto.","versiculo":"Génesis 5:24"},
{"palavra":"Espírito Santo","categoria":"Divindade","definicao":"O próprio Deus em Espírito, habitando no crente.","versiculo":"Atos 2:38"},
{"palavra":"Expiação","categoria":"Palavras Profundas","definicao":"O Sangue de Jesus cobrindo e tirando o pecado.","versiculo":"Romanos 5:11"},
{"palavra":"Eu Sou","categoria":"Divindade","definicao":"O nome de Deus, Eu Sou o que Sou.","versiculo":"Êxodo 3:14"},
{"palavra":"Fé","categoria":"Palavras Profundas","definicao":"Revelação da Palavra, certeza do que se espera.","versiculo":"Hebreus 11:1"},
{"palavra":"Filadélfia","categoria":"Palavras Profundas","definicao":"Era do amor fraternal, porta aberta que ninguém fecha.","versiculo":"Apocalipse 3:7"},
{"palavra":"Filho de Davi","categoria":"Nomes Bíblicos","definicao":"O Rei, herdeiro do trono de Davi, que reinará no Milénio.","versiculo":"Mateus 21:9"},
{"palavra":"Filho de Deus","categoria":"Nomes Bíblicos","definicao":"Deus manifestado em carne, nascido da virgem.","versiculo":"Lucas 1:35"},
{"palavra":"Filho do Homem","categoria":"Nomes Bíblicos","definicao":"Deus como Profeta, manifestado entre o povo.","versiculo":"João 5:27"},
{"palavra":"Graça","categoria":"Palavras Profundas","definicao":"Favor imerecido de Deus, Deus descendo para salvar.","versiculo":"Efésios 2:8"},
{"palavra":"Isaque","categoria":"Nomes Bíblicos","definicao":"Filho da promessa, tipo de Cristo, oferecido em sacrifício.","versiculo":"Génesis 22:2"},
{"palavra":"Jacó","categoria":"Nomes Bíblicos","definicao":"Transformado em Israel, príncipe com Deus, após lutar com o Anjo.","versiculo":"Génesis 32:28"},
{"palavra":"Jeová","categoria":"Divindade","definicao":"Nome de Deus em relação com o homem, Deus Redentor.","versiculo":"Êxodo 3:14"},
{"palavra":"Jeová-Jireh","categoria":"Divindade","definicao":"O Senhor proverá.","versiculo":"Génesis 22:14"},
{"palavra":"Jeová-Nissi","categoria":"Divindade","definicao":"O Senhor é a minha bandeira, nossa vitória.","versiculo":"Êxodo 17:15"},
{"palavra":"Jeová-Raah","categoria":"Divindade","definicao":"O Senhor é o meu Pastor.","versiculo":"Salmos 23:1"},
{"palavra":"Jeová-Rafa","categoria":"Divindade","definicao":"O Senhor que sara.","versiculo":"Êxodo 15:26"},
{"palavra":"Jeová-Shalom","categoria":"Divindade","definicao":"O Senhor é paz.","versiculo":"Juízes 6:24"},
{"palavra":"Jeová-Shammah","categoria":"Divindade","definicao":"O Senhor está ali, presente no meio do Seu povo.","versiculo":"Ezequiel 48:35"},
{"palavra":"Jeová-Tsidkenu","categoria":"Divindade","definicao":"O Senhor é a nossa justiça.","versiculo":"Jeremias 23:6"},
{"palavra":"Jesus","categoria":"Nomes Bíblicos","definicao":"Jeová-Salvador. O nome humano dado a Deus em carne para redimir.","versiculo":"Mateus 1:21"},
{"palavra":"Jó","categoria":"Nomes Bíblicos","definicao":"Homem íntegro provado, que viu Deus e disse: agora meus olhos Te veem.","versiculo":"Jó 42:5"},
{"palavra":"João Batista","categoria":"Nomes Bíblicos","definicao":"Precursor da primeira vinda, voz no deserto.","versiculo":"Mateus 3:3"},
{"palavra":"Josué","categoria":"Nomes Bíblicos","definicao":"Capitão que levou o povo à terra prometida.","versiculo":"Josué 1:6"},
{"palavra":"Julgamento do Trono Branco","categoria":"Palavras Profundas","definicao":"Julgamento final dos ímpios, após o Milénio.","versiculo":"Apocalipse 20:11"},
{"palavra":"Justificação","categoria":"Palavras Profundas","definicao":"Ser declarado justo pela fé, como se nunca tivesse pecado.","versiculo":"Romanos 5:1"},
{"palavra":"Laodiceia","categoria":"Palavras Profundas","definicao":"Última era, morna, rica e cega, mas Cristo está à porta.","versiculo":"Apocalipse 3:14"},
{"palavra":"Lázaro","categoria":"Nomes Bíblicos","definicao":"Amigo de Jesus, ressuscitado por Ele depois de 4 dias morto.","versiculo":"João 11:43"},
{"palavra":"Cordeiro","categoria":"Nomes Bíblicos","definicao":"Jesus, o Cordeiro de Deus que tira o pecado do mundo.","versiculo":"João 1:29"},
{"palavra":"Espírito Santo","categoria":"Divindade","definicao":"Terceira Pessoa da Trindade, que habita e guia o crente.","versiculo":"João 14:26"},
{"palavra":"Maná","categoria":"Palavras Profundas","definicao":"Pão do céu que Deus deu a Israel no deserto.","versiculo":"Êxodo 16:15"},
{"palavra":"Milagre","categoria":"Palavras Profundas","definicao":"Obra sobrenatural de Deus que mostra o Seu poder.","versiculo":"João 2:11"},
{"palavra":"Parábola","categoria":"Palavras Profundas","definicao":"História contada por Jesus para ensinar uma verdade espiritual.","versiculo":"Mateus 13:3"},
{"palavra":"Páscoa","categoria":"Palavras Profundas","definicao":"Festa da libertação do Egito, e sacrifício de Jesus por nós.","versiculo":"1 Coríntios 5:7"},
{"palavra":"Pentecostes","categoria":"Palavras Profundas","definicao":"Dia em que o Espírito Santo desceu sobre a igreja.","versiculo":"Atos 2:1"},
{"palavra":"Perdão","categoria":"Palavras Profundas","definicao":"Deus perdoa os nossos pecados quando confessamos com fé.","versiculo":"1 João 1:9"},
{"palavra":"Profecia","categoria":"Palavras Profundas","definicao":"Palavra de Deus revelada sobre o futuro e o presente.","versiculo":"2 Pedro 1:21"},
{"palavra":"Sacerdote","categoria":"Nomes Bíblicos","definicao":"Aquele que intercede pelo povo diante de Deus.","versiculo":"Hebreus 5:1"},
{"palavra":"Sacrifício","categoria":"Palavras Profundas","definicao":"Oferta dada a Deus, Jesus foi o sacrifício perfeito.","versiculo":"Hebreus 10:12"},
{"palavra":"Sábado","categoria":"Palavras Profundas","definicao":"Dia de descanso dado por Deus.","versiculo":"Êxodo 20:8"},
{"palavra":"Sangue","categoria":"Palavras Profundas","definicao":"Sangue de Jesus que nos limpa de todo o pecado.","versiculo":"1 João 1:7"},
{"palavra":"Santidade","categoria":"Palavras Profundas","definicao":"Vida separada para Deus, longe do pecado.","versiculo":"Hebreus 12:14"},
{"palavra":"Unção","categoria":"Palavras Profundas","definicao":"Poder do Espírito Santo para servir a Deus.","versiculo":"1 João 2:20"},
{"palavra":"Visão","categoria":"Palavras Profundas","definicao":"Revelação de Deus mostrada a um profeta.","versiculo":"Habacuque 2:2"},
{"palavra":"Adoração","categoria":"Palavras Profundas","definicao":"Entregar-se a Deus em amor, louvor e obediência.","versiculo":"João 4:24"},
{"palavra":"Jejum","categoria":"Palavras Profundas","definicao":"Abster-se de comida para buscar a Deus em oração.","versiculo":"Mateus 6:16"},
{"palavra":"Louvor","categoria":"Palavras Profundas","definicao":"Exaltar a Deus com cânticos e gratidão.","versiculo":"Salmos 150:6"},
{"palavra":"Obediência","categoria":"Palavras Profundas","definicao":"Ouvir e fazer o que Deus manda.","versiculo":"1 Samuel 15:22"},
{"palavra":"Humildade","categoria":"Palavras Profundas","definicao":"Reconhecer que dependemos de Deus em tudo.","versiculo":"Tiago 4:10"},
{"palavra":"Paciência","categoria":"Palavras Profundas","definicao":"Esperar em Deus sem murmurar, mesmo na prova.","versiculo":"Romanos 12:12"},
{"palavra":"Amor","categoria":"Palavras Profundas","definicao":"Deus é amor, e quem ama mostra que conhece a Deus.","versiculo":"1 João 4:8"},
{"palavra":"Esperança","categoria":"Palavras Profundas","definicao":"Confiança firme de que Deus cumprirá as Suas promessas.","versiculo":"Romanos 15:13"},
{"palavra":"Alegria","categoria":"Palavras Profundas","definicao":"Gozo que vem de Deus, não depende das circunstâncias.","versiculo":"Neemias 8:10"},
{"palavra":"Benção","categoria":"Palavras Profundas","definicao":"Favor de Deus sobre a nossa vida.","versiculo":"Números 6:24"},
{"palavra":"Comunhão","categoria":"Palavras Profundas","definicao":"União com Deus e com os irmãos na fé.","versiculo":"1 João 1:7"},
{"palavra":"Consagração","categoria":"Palavras Profundas","definicao":"Entregar-se totalmente a Deus para o Seu serviço.","versiculo":"Romanos 12:1"},
{"palavra":"Discípulo","categoria":"Nomes Bíblicos","definicao":"Seguidor de Jesus que aprende e obedece a Ele.","versiculo":"Mateus 28:19"},
{"palavra":"Evangelista","categoria":"Nomes Bíblicos","definicao":"Aquele que anuncia o Evangelho de Jesus.","versiculo":"Atos 21:8"},
{"palavra":"Gratidão","categoria":"Palavras Profundas","definicao":"Agradecer a Deus por tudo o que Ele fez.","versiculo":"1 Tessalonicenses 5:18"},
{"palavra":"Intercessão","categoria":"Palavras Profundas","definicao":"Orar por outras pessoas diante de Deus.","versiculo":"1 Timóteo 2:1"},
{"palavra":"Libertação","categoria":"Palavras Profundas","definicao":"Ser livre do pecado e das cadeias do inimigo por Jesus.","versiculo":"João 8:32"},
{"palavra":"Madureira","categoria":"Palavras Profundas","definicao":"Crescimento espiritual, deixar de ser criança na fé.","versiculo":"Hebreus 5:14"},
{"palavra":"Testemunho","categoria":"Palavras Profundas","definicao":"Contar o que Deus fez na nossa vida.","versiculo":"Apocalipse 12:11"},
{"palavra":"Vigília","categoria":"Palavras Profundas","definicao":"Ficar acordado em oração, vigiando espiritualmente.","versiculo":"Mateus 26:41"},
{"palavra":"Zelo","categoria":"Palavras Profundas","definicao":"Dedicação ardente pelas coisas de Deus.","versiculo":"Romanos 12:11"},
{"palavra":"Aliança","categoria":"Palavras Profundas","definicao":"Acordo de Deus com o Seu povo, selado com sangue.","versiculo":"Hebreus 9:15"},
{"palavra":"Culto","categoria":"Palavras Profundas","definicao":"Encontro para adorar a Deus em espírito e em verdade.","versiculo":"João 4:24"},
{"palavra":"Fidelidade","categoria":"Palavras Profundas","definicao":"Ser fiel a Deus em tudo, mesmo na prova.","versiculo":"Apocalipse 2:10"}
];

function mostrar(html, tit){ tela.innerHTML = html; titulo.innerText = tit; }
function ir(fn){ historico.push(fn); fn(); }
function voltar(){ historico.pop(); let f = historico.pop(); if(f) ir(f); else inicio(); }

function inicio(){
  historico = [];
  mostrar(`
    <div class="card" onclick="ir(menuBiblia)"><b>📖 1. BÍBLIA</b><br><span>Antigo e Novo Testamento</span></div>
    <div class="card" onclick="ir(menuHarpa)"><b>🎵 2. HARPA CRISTÃ</b><br><span>200 hinos</span></div>
    <div class="card" onclick="ir(menuDicionario)"><b>📚 3. DICIONÁRIO BÍBLICO</b><br><span>Palavras e significados</span></div>
    <div class="card" onclick="ir(menuFavoritos)"><b>⭐ 4. FAVORITOS</b><br><span>Os teus versículos guardados</span></div>
  `,"Bíblia ACF");
}

function menuBiblia(){
  let todos = [...livrosAntigo, ...livrosNovo];
  let opLivros = todos.map(l=>`<option value="${l}">${l}</option>`).join("");
  let opCaps = "";
  for(let i=1;i<=50;i++) opCaps += `<option value="${i}">${i}</option>`;
  mostrar(`
    <h3>Bíblia ACF</h3>
    <select id="selLivro" onchange="atualizarCaps()" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px">${opLivros}</select>
    <select id="selCap" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px">${opCaps}</select>
    <button onclick="lerSelecionado()" style="padding:12px 22px;background:#d4a017;border:0;border-radius:10px;font-size:16px;font-weight:bold;margin-bottom:10px">Ler</button>
    <input placeholder="Pesquisar..." oninput="pesqBiblia(this.value)" style="margin-bottom:16px">
    <div id="resPesq"></div>
    <div class="card" onclick="ir(()=>listaLivros('Antigo'))"><b>📖 ANTIGO TESTAMENTO</b><br><span>39 livros - Génesis a Malaquias</span></div>
    <div class="card" onclick="ir(()=>listaLivros('Novo'))"><b>📖 NOVO TESTAMENTO</b><br><span>27 livros - Mateus a Apocalipse</span></div>
  `,"BÍBLIA");
}

function atualizarCaps(){
  // Por agora todos os livros têm 1 a 50, depois ajustamos por livro
}

function lerSelecionado(){
  let livro = document.getElementById("selLivro").value;
  let cap = parseInt(document.getElementById("selCap").value);
  if(livro !== "Gênesis"){ mostrar(`<p>O livro de ${livro} ainda está a ser digitado. Volta em breve.</p>`, livro); return; }
  ir(()=>mostraCapitulo(cap));
}

function pesqBiblia(v){
  if(!v || v.length < 3){ document.getElementById("resPesq").innerHTML = ""; return; }
  // Só pesquisa em Génesis por agora, porque é o único livro carregado
  let achados = [];
  for(let c in GENESIS){
    GENESIS[c].forEach((verso, i)=>{
      if(verso.toLowerCase().includes(v.toLowerCase())) achados.push(`<div class="card" onclick="ir(()=>mostraCapitulo(${c}))"><b>Gênesis ${c}:${i+1}</b><br>${verso}</div>`);
    });
  }
  document.getElementById("resPesq").innerHTML = achados.length ? achados.join("") : "<p>Nenhum resultado em Génesis.</p>";
}
function listaLivros(tipo){
  let lista = tipo === 'Antigo' ? livrosAntigo : livrosNovo;
  let h = lista.map(l=>`<div class="card" onclick="ir(()=>listaCapitulos('${l}'))"><b>${l}</b></div>`).join("");
  mostrar(h, tipo === 'Antigo' ? "ANTIGO TESTAMENTO" : "NOVO TESTAMENTO");
}

function listaCapitulos(livro){
  if(typeof GENESIS === "undefined"){ mostrar("<p>Erro: GENESIS não carregou. O ficheiro dados/genesis.js tem erro ou não foi encontrado.</p>"); return; }
  if(livro !== "Gênesis"){
    mostrar(`<p>O livro de ${livro} ainda está a ser digitado. Volta em breve.</p>`,""+livro);
    return;
  }
  let total = Object.keys(GENESIS).length;
  let h = `<p>Escolhe o capítulo:</p>`;
  for(let i=1;i<=50;i++){
    if(GENESIS[i]) h += `<span class="cap" onclick="ir(()=>mostraCapitulo(${i}))">${i}</span>`;
    else h += `<span class="cap" style="opacity:0.4">${i}</span>`;
  }
  mostrar(h, "GÊNESIS");
}

let versosAtual = [];
let capAtual = 1;
let versoAtual = 1;

function mostraCapitulo(n){
  let versos = GENESIS[n];
  if(!versos){ mostrar("Capítulo ainda não disponível.", `Gênesis ${n}`); return; }
  versosAtual = versos;
  capAtual = n;
  versoAtual = 1;
  let h = `<h2>Gênesis ${n}</h2>` + versos.map((v,i)=>`<p><b>${i+1}.</b> ${v}</p>`).join("");
  mostrar(h, `Gênesis ${n}`);
}

let cores = ["#FFEB3B","#A5D6A7","#90CAF9","#F48FB1","#FFCC80","#CE93D8","#EF9A9A","#CFD8DC","#BCAAA4","#E6EE9C"];
let marcacoes = JSON.parse(localStorage.getItem("marcacoes") || "{}");
let favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");

function chaveVersiculo(){ return `Gênesis ${capAtual}:${versoAtual}`; }

function mostrarUmVersiculo(){
  let total = versosAtual.length;
  let texto = versosAtual[versoAtual-1];
  let chave = chaveVersiculo();
  let corAtual = marcacoes[chave] || "#ffffff";
  let ehFav = favoritos.includes(chave) ? "★" : "☆";
  let botoesCores = cores.map(c=>`<span onclick="marcarVersiculo('${c}')" style="display:inline-block;width:30px;height:30px;border-radius:50%;background:${c};margin:3px;border:2px solid ${corAtual===c ? '#000' : '#ccc'};cursor:pointer"></span>`).join("");
  mostrar(`
  <div style="aspect-ratio:16/9;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;min-height:70vh">
    <div style="font-size:26px;line-height:1.6;padding:20px;background:${corAtual};border-radius:12px"><b>${chave}</b><br><br>${texto}</div>
    <div style="margin-top:15px">${botoesCores}</div>
    <div style="display:flex;gap:10px;margin-top:15px;flex-wrap:wrap;justify-content:center">
      <button onclick="copiarVersiculo()" style="padding:12px 16px;font-size:16px;border-radius:10px">📋 Copiar</button>
      <button onclick="partilharVersiculo()" style="padding:12px 16px;font-size:16px;border-radius:10px">↗ Partilhar</button>
      <button onclick="alternarFavorito()" style="padding:12px 16px;font-size:16px;border-radius:10px">${ehFav} Favorito</button>
    </div>
    <div style="display:flex;justify-content:space-between;width:100%;margin-top:20px">
      <button onclick="versoAnterior()" style="padding:14px 20px;font-size:18px;border-radius:10px">◀ ANTERIOR</button>
      <span style="font-size:16px;padding-top:14px">${versoAtual} / ${total}</span>
      <button onclick="versoProximo()" style="padding:14px 20px;font-size:18px;border-radius:10px">PRÓXIMO ▶</button>
    </div>
    <button onclick="sairZoom()" style="margin-top:15px;padding:10px 16px">✕ Sair</button>
  </div>
  `, chave);
}

function copiarVersiculo(){
  let t = chaveVersiculo() + " - " + versosAtual[versoAtual-1];
  navigator.clipboard.writeText(t).then(()=>alert("Copiado!"));
}

function partilharVersiculo(){
  let t = chaveVersiculo() + " - " + versosAtual[versoAtual-1];
  if(navigator.share){ navigator.share({text:t}); }
  else { navigator.clipboard.writeText(t).then(()=>alert("Copiado para partilhar!")); }
}

function marcarVersiculo(cor){
  let chave = chaveVersiculo();
  if(marcacoes[chave] === cor) delete marcacoes[chave];
  else marcacoes[chave] = cor;
  localStorage.setItem("marcacoes", JSON.stringify(marcacoes));
  mostrarUmVersiculo();
}

function alternarFavorito(){
  let chave = chaveVersiculo();
  if(favoritos.includes(chave)) favoritos = favoritos.filter(f=>f!==chave);
  else favoritos.push(chave);
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  mostrarUmVersiculo();
    }
function modoZoom(){
  if(!versosAtual.length){ alert("Abre primeiro um capítulo de Génesis"); return; }
  try{ document.documentElement.requestFullscreen(); }catch(e){}
  try{ screen.orientation.lock("landscape"); }catch(e){}
  mostrarUmVersiculo();
}

function versoProximo(){
  if(versoAtual < versosAtual.length){ versoAtual++; mostrarUmVersiculo(); }
}

function versoAnterior(){
  if(versoAtual > 1){ versoAtual--; mostrarUmVersiculo(); }
}

function sairZoom(){
  try{ document.exitFullscreen(); }catch(e){}
  try{ screen.orientation.unlock(); }catch(e){}
  mostraCapitulo(capAtual);
  }
function menuHarpa(){
  let h = `<input placeholder="Pesquisar hino..." oninput="pesqHarpa(this.value)"> <div id="lh">` + harpa.map(x=>`<div class="card" onclick="ir(()=>verHino(${x.n}))"><b>${x.n}. ${x.t}</b></div>`).join("") + `</div>`;
  mostrar(h,"HARPA CRISTÃ");
}
function verHino(n){ let x = harpa.find(a=>a.n===n); mostrar(`<h2>${x.n}. ${x.t}</h2><p style="white-space:pre-line;line-height:1.8">${x.l}</p>`,"Harpa "+n); }
function pesqHarpa(v){ let f = harpa.filter(x=>x.t.toLowerCase().includes(v.toLowerCase())); document.getElementById("lh").innerHTML = f.map(x=>`<div class="card" onclick="ir(()=>verHino(${x.n}))"><b>${x.n}. ${x.t}</b></div>`).join(""); }

function menuDicionario(){
let h = `<input placeholder="Pesquisar palavra..." oninput="pesqDic(this.value)"> <div id="ld">` + dicionario.map(x=>`<div class="card"><b>${x.palavra}</b><br><small>${x.categoria}</small><br>${x.definicao}<br><i>${x.versiculo}</i></div>`).join("") + `</div>`;
mostrar(h, "3. DICIONARIO BIBLICO");
}
function pesqDic(v){ let f = dicionario.filter(x=>x.palavra.toLowerCase().includes(v.toLowerCase())); document.getElementById("ld").innerHTML = f.map(x=>`<div class="card"><b>${x.palavra}</b><br><small>${x.categoria}</small><br>${x.definicao}<br><i>${x.versiculo}</i></div>`).join(""); }

tela.innerHTML = `<div style="text-align:center;padding-top:120px;font-size:18px">Aguardando o conteúdo...<br><br><br><br><br><br><br><br><br><br>Powered by<br><b>Adelson De Castro</b></div>`;
tela.innerHTML = `<style>@keyframes girar{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}.engrenagem{animation:girar 1.5s linear infinite}</style>
<div style="height:92vh;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center">
<div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center">
<div style="font-size:20px;color:#777;font-weight:bold">Aguardando o conteúdo...</div>
<div class="engrenagem" style="font-size:45px;margin-top:20px">⚙️</div>
</div>
<div style="font-size:19px;font-weight:bold;padding-bottom:10px">Powered by<br>Adelson De Castro</div>
</div>`;
function menuFavoritos(){
  if(favoritos.length === 0){ mostrar("<p>Ainda não tens favoritos. Abre um versículo e carrega em ☆ Favorito.</p>", "FAVORITOS"); return; }
  let h = favoritos.map(f=>`<div class="card"><b>${f}</b><br><span>${marcacoes[f] ? 'Marcado' : ''}</span></div>`).join("");
  mostrar(h, "FAVORITOS");
}
setTimeout(()=>{ inicio(); }, 6000);
