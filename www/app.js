let tela = document.getElementById("tela");
let titulo = document.getElementById("titulo");
let historico = [];

let livrosAntigo = ["Génesis","Êxodo","Levítico","Números","Deuteronómio","Josué","Juízes","Rute","1 Samuel","2 Samuel","1 Reis","2 Reis","1 Crónicas","2 Crónicas","Esdras","Neemias","Ester","Jó","Salmos","Provérbios","Eclesiastes","Cânticos","Isaías","Jeremias","Lamentações","Ezequiel","Daniel","Oseias","Joel","Amós","Obadias","Jonas","Miqueias","Naum","Habacuque","Sofonias","Ageu","Zacarias","Malaquias"];
let livrosNovo = ["Mateus","Marcos","Lucas","João","Atos","Romanos","1 Coríntios","2 Coríntios","Gálatas","Efésios","Filipenses","Colossenses","1 Tessalonicenses","2 Tessalonicenses","1 Timóteo","2 Timóteo","Tito","Filemom","Hebreus","Tiago","1 Pedro","2 Pedro","1 João","2 João","3 João","Judas","Apocalipse"];

let harpa = [];
fetch("dados/harpa.json").then(r=>r.json()).then(d=>{
  harpa = d.map(h=>({n:h.numero, t:h.titulo, l:h.letra}));
});
let dicionario = [{p:"Amém",s:"Assim seja. Expressão de concordância e certeza."},{p:"Aleluia",s:"Louvai ao Senhor."}];

function mostrar(html, tit){ tela.innerHTML = html; titulo.innerText = tit; }
function ir(fn){ historico.push(fn); fn(); }
function voltar(){ historico.pop(); let f = historico.pop(); if(f) ir(f); else inicio(); }

function inicio(){
  historico = [];
  mostrar(`
    <div class="card" onclick="ir(menuBiblia)"><b>📖 1. BÍBLIA</b><br><span>Antigo e Novo Testamento</span></div>
    <div class="card" onclick="ir(menuHarpa)"><b>🎵 2. HARPA CRISTÃ</b><br><span>200 hinos</span></div>
    <div class="card" onclick="ir(menuDicionario)"><b>📚 3. DICIONÁRIO BÍBLICO</b><br><span>Palavras e significados</span></div>
  `,"Bíblia ACF");
}

function menuBiblia(){
  mostrar(`
    <div class="card" onclick="ir(()=>listaLivros('Antigo'))"><b>📖 ANTIGO TESTAMENTO</b><br><span>39 livros - Génesis a Malaquias</span></div>
    <div class="card" onclick="ir(()=>listaLivros('Novo'))"><b>📖 NOVO TESTAMENTO</b><br><span>27 livros - Mateus a Apocalipse</span></div>
  `,"BÍBLIA");
}

function listaLivros(tipo){
  let lista = tipo === 'Antigo' ? livrosAntigo : livrosNovo;
  let h = lista.map(l=>`<div class="card" onclick="ir(()=>listaCapitulos('${l}'))"><b>${l}</b></div>`).join("");
  mostrar(h, tipo === 'Antigo' ? "ANTIGO TESTAMENTO" : "NOVO TESTAMENTO");
}

function listaCapitulos(livro){
  if(livro !== "Génesis"){
    mostrar(`<p>O livro de ${livro} ainda está a ser digitado. Volta em breve.</p>`,""+livro);
    return;
  }
  let total = Object.keys(GENESIS).length;
  let h = `<p>Escolhe o capítulo:</p>`;
  for(let i=1;i<=50;i++){
    if(GENESIS[i]) h += `<span class="cap" onclick="ir(()=>mostraCapitulo(${i}))">${i}</span>`;
    else h += `<span class="cap" style="opacity:0.4">${i}</span>`;
  }
  mostrar(h, "GÉNESIS");
}

function mostraCapitulo(n){
  let versos = GENESIS[n];
  let h = `<h2>Génesis ${n}</h2>` + versos.map((v,i)=>`<div class="verso"><b>${i+1}</b> ${v}</div>`).join("");
  h += `<br><button onclick="ir(()=>mostraCapitulo(${n-1}))">◀ Anterior</button> <button onclick="ir(()=>mostraCapitulo(${n+1}))">Próximo ▶</button>`;
  if(!versos) h = "Capítulo ainda não disponível.";
  mostrar(h, `Génesis ${n}`);
}

function menuHarpa(){
  let h = `<input placeholder="Pesquisar hino..." oninput="pesqHarpa(this.value)"> <div id="lh">` + harpa.map(x=>`<div class="card" onclick="ir(()=>verHino(${x.n}))"><b>${x.n}. ${x.t}</b></div>`).join("") + `</div>`;
  mostrar(h,"HARPA CRISTÃ");
}
function verHino(n){ let x = harpa.find(a=>a.n===n); mostrar(`<h2>${x.n}. ${x.t}</h2><p style="white-space:pre-line;line-height:1.8">${x.l}</p>`,"Harpa "+n); }
function pesqHarpa(v){ let f = harpa.filter(x=>x.t.toLowerCase().includes(v.toLowerCase())); document.getElementById("lh").innerHTML = f.map(x=>`<div class="card" onclick="ir(()=>verHino(${x.n}))"><b>${x.n}. ${x.t}</b></div>`).join(""); }

function menuDicionario(){
  let h = `<input placeholder="Pesquisar palavra..." oninput="pesqDic(this.value)"> <div id="ld">` + dicionario.map(x=>`<div class="card"><b>${x.p}</b><br>${x.s}</div>`).join("") + `</div>`;
  mostrar(h,"DICIONÁRIO BÍBLICO");
}
function pesqDic(v){ let f = dicionario.filter(x=>x.p.toLowerCase().includes(v.toLowerCase())); document.getElementById("ld").innerHTML = f.map(x=>`<div class="card"><b>${x.p}</b><br>${x.s}</div>`).join(""); }

tela.innerHTML = `<div style="text-align:center;padding-top:120px;font-size:18px">Aguardando o conteúdo...<br><br><br><br><br><br><br><br><br><br>Powered by<br><b>Adelson De Castro</b></div>`;
tela.innerHTML = `<style>@keyframes girar{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}.engrenagem{animation:girar 1.5s linear infinite}</style>
<div style="height:92vh;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center">
<div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center">
<div style="font-size:20px;color:#777;font-weight:bold">Aguardando o conteúdo...</div>
<div class="engrenagem" style="font-size:45px;margin-top:20px">⚙️</div>
</div>
<div style="font-size:19px;font-weight:bold;padding-bottom:10px">Powered by<br>Adelson De Castro</div>
</div>`;
setTimeout(()=>{ inicio(); }, 6000);
