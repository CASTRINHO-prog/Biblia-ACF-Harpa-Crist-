let biblia=[], harpa=[], dicionario=[];
async function carregar(){
  biblia = await (await fetch('data/biblia-acf.json')).json();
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
