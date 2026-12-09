let biblia=[], harpa=[], dicionario=[];
async function carregar(){
  biblia = await (await fetch('data/biblia-acf.json')).json();
  harpa = await (await fetch('data/harpa.json')).json();
  dicionario = await (await fetch('data/dicionario.json')).json();
  const livros=[...new Set(biblia.map(b=>b.livro))];
  document.getElementById('livro').innerHTML=livros.map(l=>`<option>${l}</option>`).join('');
}
let biblia=[], harpa=[], dicionario=[];

const NOMES = {
gn:"Génesis", ex:"Êxodo", lv:"Levítico", nm:"Números", dt:"Deuteronómio",
js:"Josué", jz:"Juízes", rt:"Rute", "1sm":"1 Samuel", "2sm":"2 Samuel",
"1rs":"1 Reis", "2rs":"2 Reis", "1cr":"1 Crónicas", "2cr":"2 Crónicas",
ed:"Esdras", ne:"Neemias", et:"Ester", jo:"Jó", sl:"Salmos",
pv:"Provérbios", ec:"Eclesiastes", ct:"Cântico dos Cânticos",
is:"Isaías", jr:"Jeremias", lm:"Lamentações", ez:"Ezequiel", dn:"Daniel",
os:"Oseias", jl:"Joel", am:"Amós", ob:"Obadias", jn:"Jonas",
mq:"Miqueias", na:"Naum", hc:"Habacuque", sf:"Sofonias", ag:"Ageu",
zc:"Zacarias", ml:"Malaquias", mt:"Mateus", mc:"Marcos", lc:"Lucas",
jo2:"João", at:"Atos", rm:"Romanos", "1co":"1 Coríntios", "2co":"2 Coríntios",
gl:"Gálatas", ef:"Efésios", fp:"Filipenses", cl:"Colossenses",
"1ts":"1 Tessalonicenses", "2ts":"2 Tessalonicenses",
"1tm":"1 Timóteo", "2tm":"2 Timóteo", tt:"Tito", fm:"Filemom",
hb:"Hebreus", tg:"Tiago", "1pe":"1 Pedro", "2pe":"2 Pedro",
"1jo":"1 João", "2jo":"2 João", "3jo":"3 João", jd:"Judas", ap:"Apocalipse"
};

async function carregar(){
  let raw = await (await fetch('data/pt_aa (1).txt')).json();
  biblia = [];
  raw.forEach(livroObj => {
    let nome = NOMES[livroObj.abbrev] || livroObj.abbrev;
    // João aparece 2x: 'jo' é Jó, 'jo' no NT é João - corrigir
    // No ficheiro, João evangelho vem como 'jo' também, então usamos a ordem:
    // Se já temos Jó, o segundo 'jo' é João
    if(livroObj.abbrev==="jo" && biblia.some(b=>b.livro==="Jó")) nome="João";
    livroObj.chapters.forEach((cap, ci) => {
      cap.forEach((texto, vi) => {
        biblia.push({livro: nome, capitulo: ci+1, versiculo: vi+1, texto: texto});
      });
    });
  });
  harpa = await (await fetch('data/harpa.json')).json();
  dicionario = await (await fetch('data/dicionario.json')).json();
  const livros=[...new Set(biblia.map(b=>b.livro))];
  document.getElementById('livro').innerHTML=livros.map(l=>`<option>${l}</option>`).join('');
}
carregar();
function abrir(id,btn){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.tabs button').forEach(b=>b.classList.remove('active'));
  document.getElementById(id).classList.add('active');btn.classList.add('active');
}
function lerBiblia(){
  const livro=document.getElementById('livro').value;
  const cap=document.getElementById('capitulo').value||1;
  const a=biblia.find(b=>b.livro===livro && b.capitulo==cap);
  document.getElementById('outBiblia').innerHTML=a?`<div class="card"><h3>${livro} ${cap}</h3>`+a.versiculos.map(v=>`<p><b>${v.v}</b> ${v.t}</p>`).join('')+`</div>`:'Não encontrado';
}
function buscarHarpa(){
  const q=document.getElementById('buscaHarpa').value.toLowerCase();
  const r=harpa.filter(h=>h.titulo.toLowerCase().includes(q)||String(h.n)===q);
  document.getElementById('outHarpa').innerHTML=r.map(h=>`<div class="card"><h3>${h.n} - ${h.titulo}</h3><p style="white-space:pre-line">${h.letra}</p></div>`).join('');
}
function buscarDic(){
  const q=document.getElementById('buscaDic').value.toLowerCase();
  const r=dicionario.filter(d=>d.termo.toLowerCase().includes(q));
  document.getElementById('outDic').innerHTML=r.map(d=>`<div class="card"><h3>${d.termo}</h3><p>${d.significado}</p></div>`).join('');
}

let currentVerseIndex = 0;
let verses = []; // aqui vão os versículos do capítulo atual

document.getElementById('navModeBtn').onclick = () => {
  document.body.classList.toggle('nav-mode');
  if (document.body.classList.contains('nav-mode')) {
    // tenta girar para horizontal
    if (screen.orientation && screen.orientation.lock) {
      screen.orientation.lock('landscape').catch(()=>{});
    }
        verses = [...document.querySelectorAll('#biblia .card p')].map(p => p.textContent);
    currentVerseIndex = 0;
    showVerse(currentVerseIndex);
  } else {
    if (screen.orientation && screen.orientation.unlock) {
      screen.orientation.unlock();
    }
  }
};

function showVerse(i) {
  document.querySelector('#verseViewer .verse-text').textContent = verses[i];
}
document.getElementById('prevVerse').onclick = () => {
  if (currentVerseIndex > 0) currentVerseIndex--;
  showVerse(currentVerseIndex);
};
document.getElementById('nextVerse').onclick = () => {
  if (currentVerseIndex < verses.length - 1) currentVerseIndex++;
  showVerse(currentVerseIndex);
};
