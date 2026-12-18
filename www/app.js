let tela = document.getElementById("tela");
let titulo = document.getElementById("titulo");
let historico = [];
let versaoAtual = localStorage.getItem("versaoAtual") || "POR";

let livrosAntigo = ["Gênesis","Êxodo","Levítico","Números","Deuteronómio","Josué","Juízes","Rute","1 Samuel","2 Samuel","1 Reis","2 Reis","1 Crónicas","2 Crónicas","Esdras","Neemias","Ester","Jó","Salmos","Provérbios","Eclesiastes","Cânticos","Isaías","Jeremias","Lamentações","Ezequiel","Daniel","Oseias","Joel","Amós","Obadias","Jonas","Miqueias","Naum","Habacuque","Sofonias","Ageu","Zacarias","Malaquias"];
let livrosNovo = ["Mateus","Marcos","Lucas","João","Atos","Romanos","1 Coríntios","2 Coríntios","Gálatas","Efésios","Filipenses","Colossenses","1 Tessalonicenses","2 Tessalonicenses","1 Timóteo","2 Timóteo","Tito","Filemom","Hebreus","Tiago","1 Pedro","2 Pedro","1 João","2 João","3 João","Judas","Apocalipse"];

// FILTRO TESTAMENTO / LIVRO
let testamentoAtual = "Todos";

let nomesSEH = {
  "Gênesis":"GENESESI","Salmos":"MASALIMO","Provérbios":"MISANGANI","Obadias":"OBADIYA","Ageu":"AJEWU","Joel":"YOWELI","Naum":"NAUMI","Jonas":"YONA","Daniel":"DANYELI","Malaquias":"MALAKIYA",
  "Mateus":"MATEWU","Marcos":"MARKU","Lucas":"LUKA","João":"JUWAU","Atos":"MACITIRO","Romanos":"AROMA","1 Coríntios":"1 AKORINTO","2 Coríntios":"2 AKORINTO","Gálatas":"AGALATIYA","Efésios":"AEFEZO","Filipenses":"AFILIPI","Colossenses":"AKOLOSI","1 Tessalonicenses":"1 ATESALONIKA","2 Tessalonicenses":"2 ATESALONIKA","1 Timóteo":"1 TIMOTI","2 Timóteo":"2 TIMOTI","Tito":"TITU","Filemom":"FILEMONI","Hebreus":"AHEBERE","Tiago":"TIYAGO","1 Pedro":"1 PEDRU","2 Pedro":"2 PEDRU","1 João":"1 JUWAU","2 João":"2 JUWAU","3 João":"3 JUWAU","Judas":"YUDA","Apocalipse":"APOKALIPSI",
  "Êxodo":"EZODU","Levítico":"LEVITIKU","Números":"NUMERU","Deuteronómio":"DEUTERONOMYO","Josué":"YOSWA","Juízes":"ATONGI","Rute":"RUTI","1 Samuel":"1 SAMWELI","2 Samuel":"2 SAMWELI","1 Reis":"1 MAPFUMU","2 Reis":"2 MAPFUMU","1 Crónicas":"1 MBIRI","2 Crónicas":"2 MBIRI","Esdras":"ESDRA","Neemias":"NEHEMIYA","Ester":"ESTERI","Jó":"YOBI","Eclesiastes":"EKLEZIAXTI","Cânticos":"NYIMBO YA ZONSE","Isaías":"IZAIYA","Jeremias":"JEREMIYA","Lamentações":"MALIRO","Ezequiel":"EZEKIYELI","Oseias":"OZEYA","Amós":"AMOSI","Miqueias":"MIKEYA","Habacuque":"HABAKUKI","Sofonias":"SOFONIYA","Zacarias":"ZAKARIYA"
};
function nomeExibir(nome){
  if(versaoAtual === "SEH" && nomesSEH[nome]) return nomesSEH[nome];
  return nome;
}

let hinario = [];
try{
  let bruto = [];
  if(typeof HINARIO_DATA !== "undefined") bruto = HINARIO_DATA;
  else if(typeof HINARIO !== "undefined") bruto = HINARIO;
  else if(typeof HARPA_DATA !== "undefined") bruto = HARPA_DATA;
  else if(typeof HARPA !== "undefined") bruto = HARPA;
  else if(typeof HINOS !== "undefined") bruto = HINOS;
  if(Array.isArray(bruto)){
    hinario = bruto.map((h, idx)=>({n:h.numero||h.n||h.id||idx+1, t:h.titulo||h.t||h.nome, l:h.letra||h.l||h.texto||""}));
  }
}catch(e){ hinario = []; }
if(hinario.length === 0){
  hinario = [{n:1, t:"DOCE CARRUAGEM", l:"Além do Jordão está o meu Lar\nVem, logo, me buscar\nAli, com os Anjos, quero morar\nVem me levar ao Lar\n\nRefrão\nVem, logo, doce Carruagem\nVem me levar ao Lar\nVem, logo, doce Carruagem\nVem me levar ao Lar\n\nOh, meus irmãos, estais vós prontos,\nPra serdes levados ao Lar?\nPois Cristo vem logo, com Seus Anjos\nVêm nos levar ao Lar"}];
}
let harpa = hinario;

function getLivro(nome){
  let d = null;
  let seh = (versaoAtual === "SEH");
  if(nome==="Gênesis") d = seh ? (typeof GENESIS_SEH!=="undefined"?GENESIS_SEH:null) : (typeof GENESIS!=="undefined"?GENESIS:null);
  if(nome==="Salmos") d = seh ? (typeof SALMOS_SEH!=="undefined"?SALMOS_SEH:null) : (typeof SALMOS!=="undefined"?SALMOS:null);
  if(nome==="Provérbios") d = seh ? (typeof PROVERBIOS_SEH!=="undefined"?PROVERBIOS_SEH:null) : (typeof PROVERBIOS!=="undefined"?PROVERBIOS:null);
  if(nome==="Obadias") d = seh ? (typeof OBADIAS_SEH!=="undefined"?OBADIAS_SEH:null) : (typeof OBADIAS!=="undefined"?OBADIAS:null);
  if(nome==="Ageu") d = seh ? (typeof AGEU_SEH!=="undefined"?AGEU_SEH:null) : (typeof AGEU!=="undefined"?AGEU:null);
  if(nome==="Joel") d = seh ? (typeof JOEL_SEH!=="undefined"?JOEL_SEH:null) : (typeof JOEL!=="undefined"?JOEL:null);
  if(nome==="Naum") d = seh ? (typeof NAUM_SEH!=="undefined"?NAUM_SEH:null) : (typeof NAUM!=="undefined"?NAUM:null);
  if(nome==="Jonas") d = seh ? (typeof JONAS_SEH!=="undefined"?JONAS_SEH:null) : (typeof JONAS!=="undefined"?JONAS:null);
  if(nome==="Daniel") d = seh ? (typeof DANIEL_SEH!=="undefined"?DANIEL_SEH:null) : (typeof DANIEL!=="undefined"?DANIEL:null);
  if(nome==="Malaquias") d = seh ? (typeof MALAQUIAS_SEH!=="undefined"?MALAQUIAS_SEH:null) : (typeof MALAQUIAS!=="undefined"?MALAQUIAS:null);
  if(nome==="Mateus") d = seh ? (typeof MATEUS_SEH!=="undefined"?MATEUS_SEH:null) : (typeof MATEUS!=="undefined"?MATEUS:null);
  if(nome==="Marcos") d = seh ? (typeof MARCOS_SEH!=="undefined"?MARCOS_SEH:null) : (typeof MARCOS!=="undefined"?MARCOS:null);
  if(nome==="Lucas") d = seh ? (typeof LUCAS_SEH!=="undefined"?LUCAS_SEH:null) : (typeof LUCAS!=="undefined"?LUCAS:null);
  if(nome==="João") d = seh ? (typeof JOAO_SEH!=="undefined"?JOAO_SEH:null) : (typeof JOAO!=="undefined"?JOAO:null);
  if(nome==="Atos") d = seh ? (typeof ATOS_SEH!=="undefined"?ATOS_SEH:null) : (typeof ATOS!=="undefined"?ATOS:null);
  if(nome==="Romanos") d = seh ? (typeof ROMANOS_SEH!=="undefined"?ROMANOS_SEH:null) : (typeof ROMANOS!=="undefined"?ROMANOS:null);
  if(nome==="1 Coríntios") d = seh ? (typeof PRIMEIRO_CORINTIOS_SEH!=="undefined"?PRIMEIRO_CORINTIOS_SEH:null) : (typeof PRIMEIRO_CORINTIOS!=="undefined"?PRIMEIRO_CORINTIOS:null);
  if(nome==="2 Coríntios") d = seh ? (typeof SEGUNDO_CORINTIOS_SEH!=="undefined"?SEGUNDO_CORINTIOS_SEH:null) : (typeof SEGUNDO_CORINTIOS!=="undefined"?SEGUNDO_CORINTIOS:null);
  if(nome==="Gálatas") d = seh ? (typeof GALATAS_SEH!=="undefined"?GALATAS_SEH:null) : (typeof GALATAS!=="undefined"?GALATAS:null);
  if(nome==="Efésios") d = seh ? (typeof EFESIOS_SEH!=="undefined"?EFESIOS_SEH:null) : (typeof EFESIOS!=="undefined"?EFESIOS:null);
  if(nome==="Filipenses") d = seh ? (typeof FILIPENSES_SEH!=="undefined"?FILIPENSES_SEH:null) : (typeof FILIPENSES!=="undefined"?FILIPENSES:null);
  if(nome==="Colossenses") d = seh ? (typeof COLOSSENSES_SEH!=="undefined"?COLOSSENSES_SEH:null) : (typeof COLOSSENSES!=="undefined"?COLOSSENSES:null);
  if(nome==="1 Tessalonicenses") d = seh ? (typeof PRIMEIRO_TESSALONICENSES_SEH!=="undefined"?PRIMEIRO_TESSALONICENSES_SEH:null) : (typeof PRIMEIRO_TESSALONICENSES!=="undefined"?PRIMEIRO_TESSALONICENSES:null);
  if(nome==="2 Tessalonicenses") d = seh ? (typeof SEGUNDO_TESSALONICENSES_SEH!=="undefined"?SEGUNDO_TESSALONICENSES_SEH:null) : (typeof SEGUNDO_TESSALONICENSES!=="undefined"?SEGUNDO_TESSALONICENSES:null);
  if(nome==="1 Timóteo") d = seh ? (typeof PRIMEIRO_TIMOTEO_SEH!=="undefined"?PRIMEIRO_TIMOTEO_SEH:null) : (typeof PRIMEIRO_TIMOTEO!=="undefined"?PRIMEIRO_TIMOTEO:null);
  if(nome==="2 Timóteo") d = seh ? (typeof SEGUNDO_TIMOTEO_SEH!=="undefined"?SEGUNDO_TIMOTEO_SEH:null) : (typeof SEGUNDO_TIMOTEO!=="undefined"?SEGUNDO_TIMOTEO:null);
  if(nome==="Tito") d = seh ? (typeof TITO_SEH!=="undefined"?TITO_SEH:null) : (typeof TITO!=="undefined"?TITO:null);
  if(nome==="Filemom") d = seh ? (typeof FILEMON_SEH!=="undefined"?FILEMON_SEH:null) : (typeof FILEMON!=="undefined"?FILEMON:null);
  if(nome==="Hebreus") d = seh ? (typeof HEBREUS_SEH!=="undefined"?HEBREUS_SEH:null) : (typeof HEBREUS!=="undefined"?HEBREUS:null);
  if(nome==="Tiago") d = seh ? (typeof TIAGO_SEH!=="undefined"?TIAGO_SEH:null) : (typeof TIAGO!=="undefined"?TIAGO:null);
  if(nome==="1 Pedro") d = seh ? (typeof PRIMEIRO_PEDRO_SEH!=="undefined"?PRIMEIRO_PEDRO_SEH:null) : (typeof PRIMEIRO_PEDRO!=="undefined"?PRIMEIRO_PEDRO:null);
  if(nome==="2 Pedro") d = seh ? (typeof SEGUNDO_PEDRO_SEH!=="undefined"?SEGUNDO_PEDRO_SEH:null) : (typeof SEGUNDO_PEDRO!=="undefined"?SEGUNDO_PEDRO:null);
  if(nome==="1 João") d = seh ? (typeof PRIMEIRO_JOAO_SEH!=="undefined"?PRIMEIRO_JOAO_SEH:null) : (typeof PRIMEIRO_JOAO!=="undefined"?PRIMEIRO_JOAO:null);
  if(nome==="2 João") d = seh ? (typeof SEGUNDO_JOAO_SEH!=="undefined"?SEGUNDO_JOAO_SEH:null) : (typeof SEGUNDO_JOAO!=="undefined"?SEGUNDO_JOAO:null);
  if(nome==="3 João") d = seh ? (typeof TERCEIRO_JOAO_SEH!=="undefined"?TERCEIRO_JOAO_SEH:null) : (typeof TERCEIRO_JOAO!=="undefined"?TERCEIRO_JOAO:null);
  if(nome==="Judas") d = seh ? (typeof JUDAS_SEH!=="undefined"?JUDAS_SEH:null) : (typeof JUDAS!=="undefined"?JUDAS:null);
  if(nome==="Apocalipse") d = seh ? (typeof APOCALIPSE_SEH!=="undefined"?APOCALIPSE_SEH:null) : (typeof APOCALIPSE!=="undefined"?APOCALIPSE:null);
  if(!d) return null;
  if(d.capitulos) return d;
  let caps = {};
  for(let k in d){
    if(!isNaN(k)){
      let item = d[k];
      if(Array.isArray(item)) caps[k] = {versos: item, cabecalhos: []};
      else if(item && typeof item === "object") caps[k] = {versos: item.versos||[], cabecalhos: item.cabecalhos||[]};
      else caps[k] = {versos: [], cabecalhos: []};
    }
  }
  return {nome: d.nome||nome, prefacio: d.prefacio||"", capitulos: caps};
}

function getVersos(nome, cap){
  let l = getLivro(nome);
  if(!l || !l.capitulos || !l.capitulos[cap]) return null;
  return l.capitulos[cap].versos || null;
}

// ===== ABA BRANHAM =====
let temaBranhamAberto = null;

function telaBranham(){
  document.getElementById('titulo').innerText = "BRANHAM";
  esconderPlayerHino();
  let html = "";
  html += '<div style="text-align:center;padding:10px 0 6px 0">';
  html += '<img src="branham.png" style="width:180px;border-radius:12px;">';
  html += '<h2 style="margin:10px 0 4px 0">William Marrion Branham</h2>';
  html += '<p style="margin:0;color:#555">1909 - 1965<br>O profeta da Coluna de Fogo</p>';
  html += '</div>';
  html += '<div style="text-align:center;padding:10px 0 16px 0">';
  html += '<div style="font-size:28px;font-weight:bold;color:#0f3d2e;line-height:1.1">';
  html += 'O que o irmão<br>Branham diz sobre...';
  html += '</div></div>';
  html += '<div style="background:#f7f7f7;border-radius:12px;padding:14px;margin-bottom:14px;font-size:15px;line-height:1.5">';
  html += 'Aqui encontras o que o irmão Branham disse sobre vários temas, com trechos das mensagens e a referência de cada sermão. Toca num tema para ler.';
  html += '</div>';
  html += '<div style="font-size:16px;font-weight:bold;margin:14px 0 8px 0">Escolha um tema</div>';
  html += '<input id="pesquisaBranham" oninput="filtrarTemasBranham(this.value)" placeholder="Pesquise aqui..." style="margin-bottom:12px">';
  html += '<div id="listaTemasBranham"></div>';
  document.getElementById('tela').innerHTML = html;
  listarTemasBranham("");
}

function listarTemasBranham(filtro){
  let lista = (typeof TEMAS_BRANHAM !== "undefined" ? TEMAS_BRANHAM : []).filter(function(t){
    return t.titulo.toLowerCase().includes(filtro.toLowerCase());
  });
  let el = document.getElementById('listaTemasBranham');
  if(!el) return;
  if(lista.length === 0){
    el.innerHTML = "<div style='text-align:center;color:#777;padding:20px'>Nenhum tema encontrado.</div>";
    return;
  }
  let out = "";
  for(let i=0;i<lista.length;i++){
    let t = lista[i];
    out += '<div class="card" onclick="abrirTemaBranham(\''+t.id+'\')" style="font-weight:bold;font-size:17px">';
    out += t.titulo;
    out += ' <span style="float:right;color:#0f3d2e">›</span></div>';
  }
  el.innerHTML = out;
}

function filtrarTemasBranham(valor){
  listarTemasBranham(valor);
}

function abrirTemaBranham(id){
  let tema = null;
  for(let i=0;i<TEMAS_BRANHAM.length;i++){
    if(TEMAS_BRANHAM[i].id === id){ tema = TEMAS_BRANHAM[i]; }
  }
  if(!tema) return;
  document.getElementById('titulo').innerText = "BRANHAM";
  esconderPlayerHino();
  let html = "";
  html += '<div class="letra-topo">';
  html += '<button class="btn-voltar" onclick="telaBranham()">← Voltar</button>';
  html += '</div>';
  html += '<div style="font-size:22px;font-weight:bold;color:#0f3d2e;margin-bottom:16px">';
  html += tema.titulo;
  html += '</div>';
  for(let j=0;j<tema.trechos.length;j++){
    let tr = tema.trechos[j];
    let audioId = "audio_" + tema.id + "_" + j;
    html += '<div style="background:#f7f7f7;border-radius:12px;padding:14px;margin-bottom:12px">';
    html += '<div style="font-size:16px;line-height:1.6;white-space:pre-line">';
    html += tr.texto;
    html += '</div>';

    // PLAYER DO TRECHO - ENTRE TEXTO E REFERÊNCIA
    // Nos dados: audio: "audios/fe.mp3"
    if(tr.audio){
      html += `
      <div style="margin:14px 0 6px 0">
        <audio id="${audioId}" src="${tr.audio}" preload="metadata" ontimeupdate="atualizarPlayerTrecho('${audioId}')" onloadedmetadata="atualizarPlayerTrecho('${audioId}')" onended="pararPlayerTrecho('${audioId}')"></audio>
        <div style="display:flex;align-items:center;gap:10px">
          <input type="range" id="barra_${audioId}" value="0" min="0" max="100" step="0.1" oninput="pularParaTrecho('${audioId}', this.value)" style="flex:1;accent-color:#0f3d2e;cursor:pointer">
          <span id="tempo_${audioId}" style="font-size:14px;color:#555;min-width:45px;text-align:right">0:00</span>
        </div>
        <div style="display:flex;justify-content:center;align-items:center;gap:14px;margin-top:10px">
          <button onclick="recuar10Trecho('${audioId}')" style="background:#e53935;color:#fff;border:0;border-radius:12px;padding:10px 18px;font-size:18px;font-weight:bold">-10</button>
          <button id="btnPlay_${audioId}" onclick="tocarPararTrecho('${audioId}')" style="background:#a31621;color:#fff;border:0;width:64px;height:64px;border-radius:50%;font-size:26px;display:flex;align-items:center;justify-content:center">▶</button>
          <button onclick="avancar10Trecho('${audioId}')" style="background:#e53935;color:#fff;border:0;border-radius:12px;padding:10px 18px;font-size:18px;font-weight:bold">+10</button>
        </div>
      </div>`;
    }

    html += '<hr style="border:0;border-top:1px solid #ddd;margin:12px 0">';
    html += '<div style="font-size:13px;color:#777;font-style:italic">';
    html += tr.referencia;
    html += '</div></div>';
  }
  if(tema.verTambem){
    html += '<div style="font-size:16px;font-weight:bold;margin:20px 0 8px 0">Ver também:</div>';
    for(let k=0;k<tema.verTambem.length;k++){
      html += '<div style="background:#fff;border:1px solid #ddd;border-radius:12px;padding:12px;margin-bottom:8px;font-size:15px;line-height:1.5">';
      html += tema.verTambem[k];
      html += '</div>';
    }
  }
  document.getElementById('tela').innerHTML = html;
  window.scrollTo(0,0);
}

// ===== PLAYER DO TRECHO - BRANHAM =====
let audioTocandoTrecho = null;
function formatarTempoGeral(seg){
  seg = Math.max(0, Math.floor(seg));
  let m = Math.floor(seg / 60);
  let s = seg % 60;
  return m + ":" + (s < 10 ? "0" + s : s);
}
function tocarPararTrecho(audioId){
  let audio = document.getElementById(audioId);
  let btn = document.getElementById("btnPlay_" + audioId);
  if(!audio) return;
  if(audioTocandoTrecho && audioTocandoTrecho !== audio){
    audioTocandoTrecho.pause();
    let bAnt = document.getElementById("btnPlay_" + audioTocandoTrecho.id);
    if(bAnt) bAnt.innerText = "▶";
  }
  if(audio.paused){ audio.play(); audioTocandoTrecho = audio; if(btn) btn.innerText = "⏹"; }
  else { audio.pause(); audioTocandoTrecho = null; if(btn) btn.innerText = "▶"; }
}
function pararPlayerTrecho(audioId){
  let btn = document.getElementById("btnPlay_" + audioId);
  if(btn) btn.innerText = "▶";
  if(audioTocandoTrecho && audioTocandoTrecho.id === audioId) audioTocandoTrecho = null;
  atualizarPlayerTrecho(audioId);
}
function recuar10Trecho(audioId){
  let audio = document.getElementById(audioId);
  if(!audio) return;
  audio.currentTime = Math.max(0, audio.currentTime - 10);
  atualizarPlayerTrecho(audioId);
}
function avancar10Trecho(audioId){
  let audio = document.getElementById(audioId);
  if(!audio) return;
  audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10);
  atualizarPlayerTrecho(audioId);
}
function pularParaTrecho(audioId, valor){
  let audio = document.getElementById(audioId);
  if(!audio || !audio.duration) return;
  audio.currentTime = (valor / 100) * audio.duration;
  atualizarPlayerTrecho(audioId);
}
function atualizarPlayerTrecho(audioId){
  let audio = document.getElementById(audioId);
  let barra = document.getElementById("barra_" + audioId);
  let tempo = document.getElementById("tempo_" + audioId);
  if(!audio || !barra || !tempo) return;
  if(!audio.duration) return;
  barra.value = (audio.currentTime / audio.duration) * 100;
  let restante = audio.duration - audio.currentTime;
  tempo.innerText = formatarTempoGeral(restante);
}

function mostrar(html, tit){
  let ehLetraHino = hinario.some(x => x.t === tit);
  if(!ehLetraHino) esconderPlayerHino();
  let btnVoltar = historico.length > 0 ? `<button onclick="voltar()" style="padding:10px 16px;border:0;border-radius:10px;background:#e8e8e8;font-weight:bold">◀ Voltar</button>` : `<span></span>`;
  let ehCapitulo = /\d+$/.test(tit) && tit !== "BÍBLIA";
  let btnVersoesTopo = ehCapitulo ? `<button onclick="trocarVersao(versaoAtual==='POR'?'SEH':'POR')" title="Trocar versão" style="width:1cm;height:1cm;min-width:1cm;min-height:1cm;padding:0;border:0;border-radius:8px;background:#0f3d2e;color:#fff;font-size:11px;font-weight:bold;line-height:1">${versaoAtual}</button>` : ``;
  let topo = (historico.length > 0 || ehCapitulo) ? `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">${btnVoltar}${btnVersoesTopo}</div>` : ``;
  tela.innerHTML = topo + html + `<div style="height:2cm"></div>`;
  titulo.innerText = tit;
}
function ir(fn){ historico.push(fn); fn(); }
function voltar(){
  if(historico.length <= 1){ historico=[]; inicio(); return; }
  historico.pop();
  let f = historico.pop();
  if(f) ir(f); else inicio();
}
function setAba(aba){
  let nav = document.getElementById('bottomNav');
  if(nav) nav.style.display = 'flex';
  document.querySelectorAll('#bottomNav button').forEach(b=>b.classList.remove('ativo'));
  if(aba==='biblia'){ let b=document.getElementById('abaBiblia'); if(b) b.classList.add('ativo'); historico=[]; menuBiblia(); }
  if(aba==='harpa'){ let b=document.getElementById('abaHarpa'); if(b) b.classList.add('ativo'); historico=[()=>menuHarpa()]; menuHarpa(); }
  if(aba=='branham'){
    let b=document.getElementById('abaBranham'); if(b) b.classList.add('ativo');
    historico=[];
    telaBranham();
    return;
  }
  if(aba==='favoritos'){ let b=document.getElementById('abaFavoritos'); if(b) b.classList.add('ativo'); historico=[]; menuFavoritos(); }
}
function inicio(){
  const nav = document.getElementById('bottomNav');
  if(nav) nav.style.display = 'flex';
  setAba('biblia');
}
let capsPorLivro = {"Gênesis":50,"Êxodo":40,"Levítico":27,"Números":36,"Deuteronómio":34,"Josué":24,"Juízes":21,"Rute":4,"1 Samuel":31,"2 Samuel":24,"1 Reis":22,"2 Reis":25,"1 Crónicas":29,"2 Crónicas":36,"Esdras":10,"Neemias":13,"Ester":10,"Jó":42,"Salmos":150,"Provérbios":31,"Eclesiastes":12,"Cânticos":8,"Isaías":66,"Jeremias":52,"Lamentações":5,"Ezequiel":48,"Daniel":12,"Oseias":14,"Joel":3,"Amós":9,"Obadias":1,"Jonas":4,"Miqueias":7,"Naum":3,"Habacuque":3,"Sofonias":3,"Ageu":2,"Zacarias":14,"Malaquias":4,"Mateus":28,"Marcos":16,"Lucas":24,"João":21,"Atos":28,"Romanos":16,"1 Coríntios":16,"2 Coríntios":13,"Gálatas":6,"Efésios":6,"Filipenses":4,"Colossenses":4,"1 Tessalonicenses":5,"2 Tessalonicenses":3,"1 Timóteo":6,"2 Timóteo":4,"Tito":3,"Filemom":1,"Hebreus":13,"Tiago":5,"1 Pedro":5,"2 Pedro":3,"1 João":5,"2 João":1,"3 João":1,"Judas":1,"Apocalipse":22};

function atualizarCaps(){
  let livro = document.getElementById("selLivro").value;
  let sel = document.getElementById("selCap");
  if(!sel) return;
  if(livro === "Todos"){ sel.innerHTML = `<option value="1">1</option>`; return; }
  let total = capsPorLivro[livro] || 50;
  let l = getLivro(livro);
  if(l && l.capitulos && Object.keys(l.capitulos).length > 0) total = Object.keys(l.capitulos).length;
  let h = "";
  for(let i=1;i<=total;i++) h += `<option value="${i}">${i}</option>`;
  sel.innerHTML = h;
}

function preencherLivrosMenu(){
  let sel = document.getElementById("selLivro");
  if(!sel) return;
  let lista = [];
  if(testamentoAtual === "Antigo") lista = livrosAntigo;
  else if(testamentoAtual === "Novo") lista = livrosNovo;
  else lista = [...livrosAntigo, ...livrosNovo];
  let op = `<option value="Todos">Todos</option>` + lista.map(l=>`<option value="${l}">${nomeExibir(l)}</option>`).join("");
  sel.innerHTML = op;
  atualizarCaps();
}
function mudarTestamento(){
  testamentoAtual = document.getElementById("selTestamento").value;
  preencherLivrosMenu();
}

function menuBiblia(){
  mostrar(`
    <h3>Bíblia ACF</h3>
    <label>Testamento</label>
    <select id="selTestamento" onchange="mudarTestamento()" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px">
      <option value="Todos">Todos</option>
      <option value="Antigo">Antigo</option>
      <option value="Novo">Novo</option>
    </select>
    <label>Livro</label>
    <select id="selLivro" onchange="atualizarCaps()" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px"></select>
    <select id="selCap" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px"></select>
    <button onclick="lerSelecionado()" style="padding:12px 22px;background:#d4a017;border:0;border-radius:10px;font-size:16px;font-weight:bold;margin-bottom:10px">Ler</button>
    <input placeholder="Pesquisar..." oninput="pesqBiblia(this.value)" style="margin-bottom:16px">
    <div id="resPesq"></div>
    <div class="card" onclick="ir(()=>listaLivros('Antigo'))"><b>📖 ANTIGO TESTAMENTO</b><br><span>39 livros - Génesis a Malaquias</span></div>
    <div class="card" onclick="ir(()=>listaLivros('Novo'))"><b>📖 NOVO TESTAMENTO</b><br><span>27 livros - Mateus a Apocalipse</span></div>
    <div style="display:flex;justify-content:center;margin-top:60px">
      <button onclick="trocarVersao(versaoAtual==='POR'?'SEH':'POR')" title="Trocar versão" style="width:1cm;height:1cm;min-width:1cm;min-height:1cm;padding:0;border:0;border-radius:8px;background:#0f3d2e;color:#fff;font-size:11px;font-weight:bold;line-height:1">${versaoAtual}</button>
    </div>
    <div style="text-align:center;font-size:11px;color:#666;margin-top:4px">VERSÕES</div>
  `,"BÍBLIA");
  let selT = document.getElementById("selTestamento");
  if(selT) selT.value = testamentoAtual;
  preencherLivrosMenu();
}
function lerSelecionado(){
  let livro = document.getElementById("selLivro").value;
  if(livro === "Todos"){
    alert("Escolhe um livro primeiro.");
    return;
  }
  let cap = parseInt(document.getElementById("selCap").value);
  let l = getLivro(livro);
  if(!l){ mostrar(`<p>O livro de ${nomeExibir(livro)} ainda está a ser digitado. Volta em breve.</p>`, nomeExibir(livro)); return; }
  ir(()=>mostraCapitulo(livro, cap));
}
function pesqBiblia(v){
  if(!v || v.length < 3){ let el=document.getElementById("resPesq"); if(el) el.innerHTML=""; return; }
  let achados = [];
  [...livrosAntigo, ...livrosNovo].forEach(nome=>{
    let l = getLivro(nome);
    if(!l) return;
    for(let c in l.capitulos){
      (l.capitulos[c].versos||[]).forEach((verso,i)=>{
        let txt = String(verso||"");
        if(txt.toLowerCase().includes(v.toLowerCase())) achados.push(`<div class="card" onclick="ir(()=>mostraCapitulo('${nome}',${c}))"><b>${nomeExibir(nome)} ${c}:${i+1}</b><br>${txt}</div>`);
      });
    }
  });
  let el=document.getElementById("resPesq"); if(el) el.innerHTML = achados.length ? achados.join("") : "<p>Nenhum resultado.</p>";
}
function listaLivros(tipo){
  let lista = tipo === 'Antigo' ? livrosAntigo : livrosNovo;
  let h = lista.map(l=>{
    let ok = getLivro(l) ? "✅" : "⏳";
    return `<div class="card" onclick="ir(()=>listaCapitulos('${l}'))"><b>${ok} ${nomeExibir(l)}</b></div>`;
  }).join("");
  mostrar(h, tipo === 'Antigo' ? "ANTIGO TESTAMENTO" : "NOVO TESTAMENTO");
}
function listaCapitulos(livro){
  let l = getLivro(livro);
  if(!l){ mostrar(`<p>Erro: ${nomeExibir(livro)} não carregou.</p>`, nomeExibir(livro)); return; }
  let h = `<p>${l.prefacio||""}</p><p>Escolhe o capítulo:</p>`;
  let total = Object.keys(l.capitulos).length;
  for(let i=1;i<=Math.max(total,1);i++){
    if(l.capitulos[i]) h += `<span class="cap" onclick="ir(()=>mostraCapitulo('${livro}',${i}))">${i}</span>`;
  }
  if(total===0) h += "<p>Ainda sem capítulos.</p>";
  mostrar(h, nomeExibir(livro).toUpperCase());
}
let versosAtual = [];
let capAtual = 1;
let livroAtual = "Gênesis";
let versoAtual = 1;
function togglePainelOpcoes() {
  const painel = document.getElementById('painelOpcoes');
  if (painel) {
    painel.style.display = (painel.style.display === 'none' || painel.style.display === '') ? 'block' : 'none';
  }
}
function mostraCapitulo(livro, n){
  let versos = getVersos(livro, n);
  if(!versos){ mostrar("Capítulo ainda não disponível.", `${nomeExibir(livro)} ${n}`); return; }
  versosAtual = versos; capAtual = n; livroAtual = livro;
  if(!versoAtual || versoAtual > versos.length) versoAtual = 1;
  let l = getLivro(livro);
  let mapaCab = {};
  let listaCab = (l.capitulos[n] && l.capitulos[n].cabecalhos) ? l.capitulos[n].cabecalhos : [];
  listaCab.forEach((c, idx) => {
    let tituloTxt = c.titulo || c.texto || c.nome || c;
    let pos = c.verso || c.versiculo || c.inicio || c.de || c.pos || c.num || c.verse;
    pos = parseInt(pos);
    if(!pos || isNaN(pos)){
      pos = Math.floor(idx * versos.length / listaCab.length) + 1;
      if(livro === "Apocalipse" && n === 19 && idx === 1) pos = 11;
    }
    mapaCab[pos] = tituloTxt;
  });
  let topoIcones = `
    <div style="display:flex;gap:10px;margin-bottom:12px">
      <button onclick="mostrarUmVersiculo(1)" title="Ver 1 versiculo" style="flex:1;padding:14px;border:0;border-radius:12px;background:#0f3d2e;color:white;font-size:20px">👁️</button>
      <button onclick="togglePainelOpcoes()" title="Opcoes" style="flex:1;padding:14px;border:0;border-radius:12px;background:#e8e8e8;color:#0f3d2e;font-size:20px">⚙️</button>
    </div>
    <div id="painelOpcoes" style="display:none">${painelOpcoes()}</div>`;
  let estiloLeitura = `font-family:${configLeitura.fonte};font-size:${configLeitura.tamanho}px;color:${configLeitura.corTexto};background:${configLeitura.corFundo}`;
  let corpo = versos.map((v,i)=>{
    let num = i+1;
    let cabHtml = mapaCab[num] ? `<h3 style="margin:18px 0 8px 0;color:#0f3d2e">${mapaCab[num]}</h3>` : ``;
    return `${cabHtml}<p onclick="ir(()=>mostrarUmVersiculo(${num}))" style="cursor:pointer"><b>${num}.</b> ${v}</p>`;
  }).join("");
  let h = `<h2>${nomeExibir(livro)} ${n}</h2>${topoIcones}<div style="${estiloLeitura};padding:6px;border-radius:10px">${corpo}</div>`;
  mostrar(h, `${nomeExibir(livro)} ${n}`);
}
let cores = ["#FFEB3B","#A5D6A7","#90CAF9","#F48FB1","#FFCC80","#CE93D8","#EF9A9A","#CFD8DC","#BCAAA4","#E6EE9C"];
let marcacoes = JSON.parse(localStorage.getItem("marcacoes") || "{}");
let favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");
let configLeitura = JSON.parse(localStorage.getItem("configLeitura") || '{"fonte":"Arial","tamanho":20,"dark":false,"corTexto":"#000000","corFundo":"#ffffff"}');
let fontes = ["Arial","Georgia","Times New Roman","Verdana","Courier New","Tahoma","Trebuchet MS","Palatino","Comic Sans MS","Impact"];
let coresTexto = ["#000000","#0f3d2e","#1a237e","#4a148c","#b71c1c","#e65100","#33691e","#5d4037","#37474f","#6a1b9a"];
let coresFundo = ["#ffffff","#fdf6e9","#fff9c4","#e8f5e9","#e3f2fd"];
function salvarConfig(){ localStorage.setItem("configLeitura", JSON.stringify(configLeitura)); }
function mudarFonte(f){ configLeitura.fonte=f; salvarConfig(); mostrarUmVersiculo(); }
function mudarTamanho(v){ configLeitura.tamanho=parseInt(v); salvarConfig(); mostrarUmVersiculo(); }
function mudarCorTexto(c){ configLeitura.corTexto=c; salvarConfig(); mostrarUmVersiculo(); }
function mudarCorFundo(c){ configLeitura.corFundo=c; salvarConfig(); mostrarUmVersiculo(); }
function toggleDark(){ configLeitura.dark=!configLeitura.dark; document.body.classList.toggle("dark", configLeitura.dark); salvarConfig(); mostrarUmVersiculo(); }
function painelOpcoes(){
  let f = fontes.map(x=>`<button onclick="mudarFonte('${x}')" style="font-family:${x}">${x}</button>`).join("");
  let ct = coresTexto.map(c=>`<button onclick="mudarCorTexto('${c}')" style="background:${c};width:30px;height:30px"></button>`).join("");
  let cf = coresFundo.map(c=>`<button onclick="mudarCorFundo('${c}')" style="background:${c};width:30px;height:30px"></button>`).join("");
  return `<div class="painel-opcoes">
    <b>⚙️ Opções</b><br>
    <small>Fonte:</small><br>${f}<br>
    <small>Tamanho: ${configLeitura.tamanho}px</small><br>
    <input type="range" min="14" max="30" value="${configLeitura.tamanho}" oninput="mudarTamanho(this.value)" style="width:100%"><br>
    <small>Cor do texto:</small><br>${ct}<br>
    <small>Cor do fundo:</small><br>${cf}<br>
    <button onclick="toggleDark()">🌙 Dark / ☀️ Light</button>
  </div>`;
}
function chaveVersiculo(){ return `${nomeExibir(livroAtual)} ${capAtual}:${versoAtual}`; }
function mostrarUmVersiculo(num){
  if(num) versoAtual = num;
  let total = versosAtual.length;
  let texto = versosAtual[versoAtual-1] || "";
  let chave = chaveVersiculo();
  let corAtual = marcacoes[chave] || "#ffffff";
  let ehFav = favoritos.includes(chave) ? "★" : "☆";
  let botoesCores = cores.map(c=>`<span onclick="marcarVersiculo('${c}')" style="display:inline-block;width:30px;height:30px;border-radius:50%;background:${c};margin:3px;border:2px solid ${corAtual===c ? '#000' : '#ccc'};cursor:pointer"></span>`).join("");
  let estiloLeitura = `font-family:${configLeitura.fonte};font-size:${configLeitura.tamanho + 6}px;color:${configLeitura.corTexto};background:${corAtual === "#ffffff" ? configLeitura.corFundo : corAtual}`;
  mostrar(`
  <div style="display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;min-height:70vh">
    <div style="${estiloLeitura};line-height:1.6;padding:20px;border-radius:12px"><b>${chave}</b><br><br>${texto}</div>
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
function copiarVersiculo(){ let t = chaveVersiculo() + " - " + (versosAtual[versoAtual-1]||""); navigator.clipboard.writeText(t).then(()=>alert("Copiado!")); }
function partilharVersiculo(){ let t = chaveVersiculo() + " - " + (versosAtual[versoAtual-1]||""); if(navigator.share){ navigator.share({text:t}); } else { navigator.clipboard.writeText(t).then(()=>alert("Copiado para partilhar!")); } }
function marcarVersiculo(cor){ let chave = chaveVersiculo(); if(marcacoes[chave] === cor) delete marcacoes[chave]; else marcacoes[chave] = cor; localStorage.setItem("marcacoes", JSON.stringify(marcacoes)); mostrarUmVersiculo(); }
function alternarFavorito(){ let chave = chaveVersiculo(); if(favoritos.includes(chave)) favoritos = favoritos.filter(f=>f!==chave); else favoritos.push(chave); localStorage.setItem("favoritos", JSON.stringify(favoritos)); mostrarUmVersiculo(); }
function versoProximo(){ if(versoAtual < versosAtual.length){ versoAtual++; mostrarUmVersiculo(); } }
function versoAnterior(){ if(versoAtual > 1){ versoAtual--; mostrarUmVersiculo(); } }
function sairZoom(){ mostraCapitulo(livroAtual, capAtual); }

// ===== HINÁRIO =====
function menuHarpa(){ mostrarListaHinos(); }
function mostrarListaHinos(){
  let ordenados = [...hinario].sort((a,b)=> (a.t||"").localeCompare(b.t||"", "pt"));
  let lista = ordenados.map(x=>`<div class="hino-item" onclick="ir(()=>mostrarLetraHino(${x.n}))">${x.t}</div>`).join("");
  let html = `
    <div class="hinario-titulo">HINÁRIO <b>O CÂNTICO DA NOIVA</b></div>
    <div class="hinario-versiculo">"Regozijemo-nos, e alegremo-nos, e demos-lhe glória; porque vindas são as bodas do Cordeiro, e já a sua esposa se aprontou."<br><b>Apocalipse 19:7</b></div>
    <div class="hinario-card">
      <b>Sobre este Hinário</b><br><br>
      Este hinário é uma seleção de hinos de diversos hinários brasileiros, para o uso nas igrejas, no louvor e adoração a Deus, destinado (com destaque) <b>ao povo que crê na Mensagem do sétimo Anjo</b>.<br><br>
      <b>Adicional:</b> Os hinos estão organizados na ordem alfabética.
    </div>
    <div class="hinario-card">
      <b>32</b> <i>I like old-fashioned, heartfelt, Pentecostal singing with the hands in the air if you couldn’t carry a tune in a coal bucket, I think it’s really Heavenly. Singing in your heart, making melodies unto the Lord, that’s the kind that God wants, from your heart. If you can’t sing, make a joyful noise to the Lord, the Scripture said so.</i><br><br>
      [58-0330E] - <i>Christ Knocking At The Door</i><br>
      Rev. <b>William Marrion Branham</b><br><br>
      <b>32</b> <i>Eu gosto do cântico à moda antiga, sincero, pentecostal, com as mãos no ar, mesmo que você não possa afinar a voz nem num balde de carvão, eu acho que isso é realmente celestial. Cantando em seu coração, fazendo melodias para o Senhor, esse é o tipo de cântico que Deus quer, do seu coração. Se não puder cantar, faça um barulho alegre ao Senhor, a Escritura diz assim.</i><br><br>
      [58-0330E] - <i>Cristo Batendo Na Porta</i><br>
      Rev. <b>William Marrion Branham</b>
    </div>
    <div class="hinario-label">Escolha um hino:</div>
    <input id="pesquisaHino" placeholder="🔍 Pesquisar Hino..." oninput="filtrarHinos(this.value)">
    <div id="listaHinos" style="margin-top:12px">${lista}</div>
  `;
  mostrar(html, "HINÁRIO");
}
function filtrarHinos(v){
  let f = [...hinario].sort((a,b)=> (a.t||"").localeCompare(b.t||"", "pt")).filter(x=>(x.t||"").toLowerCase().includes(v.toLowerCase()));
  let el = document.getElementById("listaHinos");
  if(el) el.innerHTML = f.map(x=>`<div class="hino-item" onclick="ir(()=>mostrarLetraHino(${x.n}))">${x.t}</div>`).join("");
}
function pesqHarpa(v){ filtrarHinos(v); }
function formatarLetraHinario(texto, tituloHino){
  if(!texto) return "";
  let titulo = (tituloHino||"").toUpperCase();
  if(titulo === "TERRA FELIZ" || titulo === "QUANDO EU CHEGAR"){
    let blocos = String(texto).split("\n\n");
    return blocos.map((bloco, idx)=>{
      let linhasBloco = bloco.split("\n").map(l=>l.trim()).filter(l=>l!=="").join("\n");
      let ehItalico = (idx === 1 || idx === 3 || idx === 5);
      if(ehItalico){
        return linhasBloco.split("\n").map(l=>`<span class="linha-refrao">${l}</span>`).join("\n");
      } else {
        return linhasBloco;
      }
    }).join("\n\n");
  }
  let linhas = String(texto).split("\n");
  let html = "";
  let noRefrao = false;
  linhas.forEach(l=>{
    let t = l.trim();
    if(t === ""){ html += "\n"; noRefrao = false; return; }
    t = t.replace(/^\d+[\.\)]\s*/, "");
    if(/^coro[:\s]*$/i.test(t) || /^refr[aã]o[:\s]*$/i.test(t)){
      html += `<span class="palavra-refrao">Refrão</span>\n`;
      noRefrao = true;
      return;
    }
    if(noRefrao){
      html += `<span class="linha-refrao">${t}</span>\n`;
    } else {
      html += t + "\n";
    }
  });
  return html.trim();
}
function mostrarLetraHino(n){
  let x = hinario.find(a=>a.n===n);
  if(!x){ mostrar("<p>Hino não encontrado.</p>","Hinário"); return; }
  let letra = formatarLetraHinario(x.l, x.t);
  let html = `
    <div class="letra-hino"><span class="titulo-hino">${x.t}</span>\n\n${letra}</div>
  `;
  mostrar(html, x.t);
  mostrarPlayerHino();
  carregarAudioHino(n);
}
function verHino(n){ mostrarLetraHino(n); }
function formatarHino(texto){ return formatarLetraHinario(texto); }

// ===== PLAYER HINO - SÓ NA LETRA DO HINO =====
// MUDA AQUI: SEU-USER / SEU-REPO
let BASE_AUDIO_HINOS = "audios/";
let hinoAtualNumero = null;

// Converte título em nome de ficheiro: "DOCE CARRUAGEM" -> "docecarruagem" | "CÂNTICO" -> "cantico"
function slugHino(titulo){
  return String(titulo || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function mostrarPlayerHino(){
  let p = document.getElementById("playerHino");
  if(p) p.style.display = "block";
}
function esconderPlayerHino(){
  let p = document.getElementById("playerHino");
  if(p) p.style.display = "none";
  let a = document.getElementById("audioHino");
  if(a){ try{ a.pause(); }catch(e){} }
}
function carregarAudioHino(n){
  hinoAtualNumero = n;
  let audio = document.getElementById("audioHino");
  let aviso = document.getElementById("avisoAudio");
  let btn = document.getElementById("btnPlayHino");
  let barra = document.getElementById("barraAudio");
  if(!audio) return;
  if(aviso) aviso.style.display = "none";
  if(btn) btn.innerText = "▶";
  if(barra) barra.value = 0;
  let tEl = document.getElementById("tempoRestante");
  if(tEl) tEl.innerText = "0:00";
  // CORRIGIDO FINAL: hino-nomedohino.mp3
  // Ex: DOCE CARRUAGEM -> hino-docecarruagem.mp3
  let hino = hinario.find(a=>a.n===n);
  let nome = hino ? slugHino(hino.t) : String(n);
  audio.src = BASE_AUDIO_HINOS + "hino-" + nome + ".mp3";
  audio.load();
  let tentouOpus = false;
audio.onerror = function(){
  if(!tentouOpus){
    tentouOpus = true;
    audio.src = BASE_AUDIO_HINOS + "hino-" + nome + ".opus";
    audio.load();
    return;
  }
  if(aviso) aviso.style.display = "block"; aviso.innerText = "Nao foi encontrado um audio para este hino.";
  if(tEl) tEl.innerText = "0:00";
};
}
document.addEventListener("DOMContentLoaded", ()=>{
  let audio = document.getElementById("audioHino");
  if(!audio) return;
  audio.addEventListener("timeupdate", ()=>{
    let barra = document.getElementById("barraAudio");
    if(audio.duration && barra){
      barra.value = (audio.currentTime / audio.duration) * 100;
      let restante = audio.duration - audio.currentTime;
      let tEl = document.getElementById("tempoRestante");
      if(tEl) tEl.innerText = formatarTempoGeral(restante);
    }
  });
  audio.addEventListener("loadedmetadata", ()=>{
    let tEl = document.getElementById("tempoRestante");
    if(tEl) tEl.innerText = formatarTempoGeral(audio.duration);
  });
  audio.addEventListener("ended", ()=>{
    let btn = document.getElementById("btnPlayHino");
    if(btn) btn.innerText = "▶";
  });
});
function saltarAudio(percent){
  let audio = document.getElementById("audioHino");
  if(audio && audio.duration) audio.currentTime = (percent / 100) * audio.duration;
}
function togglePlayHino(){
  let audio = document.getElementById("audioHino");
  let btn = document.getElementById("btnPlayHino");
  if(!audio || !audio.src) return;
  if(audio.paused){
    audio.play().catch(()=>{
      let aviso = document.getElementById("avisoAudio");
      if(aviso){ aviso.style.display = "block"; aviso.innerText = "Hino sem áudio"; }
    });
    if(btn) btn.innerText = "⏹";
  } else {
    audio.pause();
    if(btn) btn.innerText = "▶";
  }
}
function recuar10Hino(){
  let audio = document.getElementById("audioHino");
  if(!audio) return;
  audio.currentTime = Math.max(0, audio.currentTime - 10);
}
function avancar10Hino(){
  let audio = document.getElementById("audioHino");
  if(!audio) return;
  if(audio.duration) audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
}
function hinoAnterior(){
  let ordenados = [...hinario].sort((a,b)=>a.n-b.n);
  let idx = ordenados.findIndex(x => x.n === hinoAtualNumero);
  if(idx > 0){ mostrarLetraHino(ordenados[idx-1].n); }
}
function hinoSeguinte(){
  let ordenados = [...hinario].sort((a,b)=>a.n-b.n);
  let idx = ordenados.findIndex(x => x.n === hinoAtualNumero);
  if(idx >= 0 && idx < ordenados.length - 1){ mostrarLetraHino(ordenados[idx+1].n); }
}

function menuFavoritos(){
  if(favoritos.length === 0){ mostrar("<p>Ainda não tens favoritos.</p>", "FAVORITOS"); return; }
  let h = favoritos.map(f=>`<div class="card"><b>${f}</b></div>`).join("");
  mostrar(h, "FAVORITOS");
}
function modoZoom(){
  const el = document.getElementById('leituraTexto');
  if(!el) return;
  const atual = parseInt(getComputedStyle(el).fontSize) || 18;
  const novo = atual >= 28 ? 18 : atual + 4;
  el.style.fontSize = novo + 'px';
}
function menuVersoes(){
  mostrar(`
    <h3>Versões da Bíblia</h3>
    <div class="card" onclick="trocarVersao('POR')"><b>${versaoAtual==='POR'?'✅ ':''}POR - Português</b><br><span>ACF - Almeida Corrigida Fiel</span></div>
    <div class="card" onclick="trocarVersao('SEH')"><b>${versaoAtual==='SEH'?'✅ ':''}SEH - CiSena</b><br><span>Tradução Adelson De Castro</span></div>
    <p style="font-size:14px;color:#666">NB: Ao trocar de versão, o App só troca de língua, mas mantém a tela do mesmo capítulo.</p>
  `,"VERSÕES");
}
function trocarVersao(v){
  versaoAtual = v;
  localStorage.setItem("versaoAtual", v);
  if(livroAtual && capAtual){
    let versos = getVersos(livroAtual, capAtual);
    if(!versos){
      mostrar(`<p>O capítulo ${nomeExibir(livroAtual)} ${capAtual} em ${v==='SEH'?'CiSena':'Português'} ...ainda está sendo digitado.</p>`, `${nomeExibir(livroAtual)} ${capAtual}`);
      return;
    }
    mostraCapitulo(livroAtual, capAtual);
  } else {
    menuBiblia();
  }
}
setTimeout(()=>{ inicio(); }, 6000);
