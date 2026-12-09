let biblia=[], harpa=[], dicionario=[];

const NOMES = { gn:"Génesis", ex:"Êxodo", lv:"Levítico", nm:"Números", dt:"Deuteronómio", js:"Josué", jz:"Juízes", rt:"Rute", "1sm":"1 Samuel", "2sm":"2 Samuel", "1rs":"1 Reis", "2rs":"2 Reis", "1cr":"1 Crónicas", "2cr":"2 Crónicas", ed:"Esdras", ne:"Neemias", et:"Ester", jo:"Jó", sl:"Salmos", pv:"Provérbios", ec:"Eclesiastes", ct:"Cântico dos Cânticos", is:"Isaías", jr:"Jeremias", lm:"Lamentações", ez:"Ezequiel", dn:"Daniel", os:"Oseias", jl:"Joel", am:"Amós", ob:"Obadias", jn:"Jonas", mq:"Miqueias", na:"Naum", hc:"Habacuque", sf:"Sofonias", ag:"Ageu", zc:"Zacarias", ml:"Malaquias", mt:"Mateus", mc:"Marcos", lc:"Lucas", jo2:"João", at:"Atos", rm:"Romanos", "1co":"1 Coríntios", "2co":"2 Coríntios", gl:"Gálatas", ef:"Efésios", fp:"Filipenses", cl:"Colossenses", "1ts":"1 Tessalonicenses", "2ts":"2 Tessalonicenses", "1tm":"1 Timóteo", "2tm":"2 Timóteo", tt:"Tito", fm:"Filemon", hb:"Hebreus", tg:"Tiago", "1pe":"1 Pedro", "2pe":"2 Pedro", "1jo":"1 João", "2jo":"2 João", "3jo":"3 João", jd:"Judas", ap:"Apocalipse" };

async function carregar(){
  let raw = await (await fetch('data/pt_acf (1).txt')).json();
  biblia = [];
  raw.forEach(livroObj=>{
    let nome = NOMES[livroObj.abbrev] || livroObj.abbrev;
    // João aparece 2x - o 1º é João no NT e João é o 4º evangelho, então usamos a ordem: se já temos João e o abbrev é João, mantém como João
    if(livroObj.abbrev==="jo" && biblia.some(b=>b.livro==="João")) nome="João";
    livroObj.chapters.forEach((cap, ci)=>{
      cap.forEach((texto, vi)=>{
        biblia.push({livro:nome, capitulo:ci+1, versiculo:vi+1, texto:texto});
      });
    });
  });
  harpa = await (await fetch('data/harpa.json')).json();
  dicionario = await (await fetch('data/dicionario.json')).json();
  const livros = [...new Set(biblia.map(b=>b.livro))];
  document.getElementById('livro').innerHTML = livros.map(l=>`<option>${l}</option>`).join('');
  carregar();
}

function abrir(id,btn){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.tabs button').forEach(b=>b.classList.remove('active'));
  document.getElementById(id).classList.add('active'); btn.classList.add('active');
}

function lerBiblia(){
  const livro = document.getElementById('livro').value;
  const cap = document.getElementById('capitulo').value;
  const aBiblia = biblia.filter(b=>b.livro==livro && b.capitulo==cap);
  document.getElementById('outBiblia').innerHTML = aBiblia.map(v=>`<div class="card"><h3>${v.livro} ${v.capitulo}:${v.versiculo}</h3><p class="verse-text">${v.texto}</p></div>`).join('');
}

// HARPA CORRIGIDA - usa numero, titulo, letra
function buscarHarpa(){
  const q = document.getElementById('buscaHarpa').value.toLowerCase();
  const lista = harpa.filter(h=> (h.titulo||'').toLowerCase().includes(q) || String(h.numero).includes(q) || (h.letra||'').toLowerCase().includes(q));
  document.getElementById('outHarpa').innerHTML = lista.map(h=>`<div class="card"><h3>${h.numero} - ${h.titulo}</h3><p style="white-space:pre-line; text-align:left;">${h.letra}</p></div>`).join('');
}

// DICIONARIO CORRIGIDO - usa palavra / termo e definicao / significado
function buscarDic(){
  const q = document.getElementById('buscaDic').value.toLowerCase();
  const lista = dicionario.filter(d=>{ const termo=(d.palavra||d.termo||'').toLowerCase(); const def=(d.definicao||d.significado||'').toLowerCase(); return termo.includes(q) || def.includes(q); });
  document.getElementById('outDic').innerHTML = lista.map(d=>`<div class="card"><h3>${d.palavra||d.termo}</h3><p><b>${d.categoria||''}</b></p><p>${d.definicao||d.significado||''}</p><p><i>${d.versiculo||''}</i></p></div>`).join('');
}

let currentVerseIndex = 0;
let verses = [];

// BOTÃO SCREEN CORRIGIDO - não some, não trava rotação
document.getElementById('navModeBtn').onclick = () => {
  document.body.classList.toggle('nav-mode');
  // Não faz lock de orientação - deixa rodar livre
  // Recarrega versos para o modo tela cheia
  verses = [...document.querySelectorAll('#outBiblia .card p')].map(p=>p.textContent);
  currentVerseIndex = 0;
  showVerse(currentVerseIndex);
};

function showVerse(i){
  document.querySelectorAll('#verseViewer .verse-text').forEach(el=>el.textContent = verses[i] || '');
}
document.getElementById('prevVerse').onclick = () => {
  if(currentVerseIndex>0) currentVerseIndex--;
  showVerse(currentVerseIndex);
};
document.getElementById('nextVerse').onclick = () => {
  if(currentVerseIndex < verses.length-1) currentVerseIndex++;
  showVerse(currentVerseIndex);
};
carregar();
