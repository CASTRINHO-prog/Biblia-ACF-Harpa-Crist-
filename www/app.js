let tela = document.getElementById("tela");
let titulo = document.getElementById("titulo");
let historico = [];
let versaoAtual = localStorage.getItem("versaoAtual") || "POR";
let testamentoAtual = "Todos";
let livroAtual = "Gênesis";
let capAtual = 1;
let versoAtual = 1;
let versosAtual = [];

let livrosAntigo = ["Gênesis","Êxodo","Levítico","Números","Deuteronómio","Josué","Juízes","Rute","1 Samuel","2 Samuel","1 Reis","2 Reis","1 Crónicas","2 Crónicas","Esdras","Neemias","Ester","Jó","Salmos","Provérbios","Eclesiastes","Cânticos","Isaías","Jeremias","Lamentações","Ezequiel","Daniel","Oseias","Joel","Amós","Obadias","Jonas","Miqueias","Naum","Habacuque","Sofonias","Ageu","Zacarias","Malaquias"];
let livrosNovo = ["Mateus","Marcos","Lucas","João","Atos","Romanos","1 Coríntios","2 Coríntios","Gálatas","Efésios","Filipenses","Colossenses","1 Tessalonicenses","2 Tessalonicenses","1 Timóteo","2 Timóteo","Tito","Filemom","Hebreus","Tiago","1 Pedro","2 Pedro","1 João","2 João","3 João","Judas","Apocalipse"];

let nomesSEH = {
  "Gênesis":"GENESESI","Êxodo":"EZODU","Levítico":"LEVITIKU","Números":"NUMERU",
  "Deuteronómio":"DEUTERONOMYO","Josué":"YOSWA","Juízes":"ATONGI","Rute":"RUTI",
  "1 Samuel":"1 SAMWELI","2 Samuel":"2 SAMWELI","1 Reis":"1 MAPFUMU","2 Reis":"2 MAPFUMU",
  "1 Crónicas":"1 MBIRI","2 Crónicas":"2 MBIRI","Esdras":"ESDRA","Neemias":"NEHEMIYA",
  "Ester":"ESTERI","Jó":"YOBI","Salmos":"MASALIMO","Provérbios":"MISANGANI",
  "Eclesiastes":"EKLEZIAXTI","Cânticos":"NYIMBO YA ZONSE","Isaías":"IZAIYA",
  "Jeremias":"JEREMIYA","Lamentações":"MALIRO","Ezequiel":"EZEKIYELI","Daniel":"DANYELI",
  "Oseias":"OZEYA","Joel":"YOWELI","Amós":"AMOSI","Obadias":"OBADIYA","Jonas":"YONA",
  "Miqueias":"MIKEYA","Naum":"NAUMI","Habacuque":"HABAKUKI","Sofonias":"SOFONIYA",
  "Ageu":"AJEWU","Zacarias":"ZAKARIYA","Malaquias":"MALAKIYA","Mateus":"MATEWU",
  "Marcos":"MARKU","Lucas":"LUKA","João":"JUWAU","Atos":"MACITIRO","Romanos":"AROMA",
  "1 Coríntios":"1 AKORINTO","2 Coríntios":"2 AKORINTO","Gálatas":"AGALATIYA",
  "Efésios":"AEFEZO","Filipenses":"AFILIPI","Colossenses":"AKOLOSI",
  "1 Tessalonicenses":"1 ATESALONIKA","2 Tessalonicenses":"2 ATESALONIKA",
  "1 Timóteo":"1 TIMOTI","2 Timóteo":"2 TIMOTI","Tito":"TITU","Filemom":"FILEMONI",
  "Hebreus":"AHEBERE","Tiago":"TIYAGO","1 Pedro":"1 PEDRU","2 Pedro":"2 PEDRU",
  "1 João":"1 JUWAU","2 João":"2 JUWAU","3 João":"3 JUWAU","Judas":"YUDA",
  "Apocalipse":"APOKALIPSI"
};

function nomeExibir(nome) {
  if (versaoAtual === "SEH" && nomesSEH[nome]) return nomesSEH[nome];
  return nome;
}

let mapaLivros = {
  "Gênesis":"GENESIS","Êxodo":"EXODO","Levítico":"LEVITICO","Números":"NUMEROS",
  "Deuteronómio":"DEUTERONOMIO","Josué":"JOSUE","Juízes":"JUIZES","Rute":"RUTE",
  "1 Samuel":"PRIMEIRO_SAMUEL","2 Samuel":"SEGUNDO_SAMUEL","1 Reis":"PRIMEIRO_REIS",
  "2 Reis":"SEGUNDO_REIS","1 Crónicas":"PRIMEIRO_CRONICAS","2 Crónicas":"SEGUNDO_CRONICAS",
  "Esdras":"ESDRAS","Neemias":"NEEMIAS","Ester":"ESTER","Jó":"JO","Salmos":"SALMOS",
  "Provérbios":"PROVERBIOS","Eclesiastes":"ECLESIASTES","Cânticos":"CANTICOS",
  "Isaías":"ISAIAS","Jeremias":"JEREMIAS","Lamentações":"LAMENTACOES",
  "Ezequiel":"EZEQUIEL","Daniel":"DANIEL","Oseias":"OSEIAS","Joel":"JOEL","Amós":"AMOS",
  "Obadias":"OBADIAS","Jonas":"JONAS","Miqueias":"MIQUEIAS","Naum":"NAUM",
  "Habacuque":"HABACUQUE","Sofonias":"SOFONIAS","Ageu":"AGEU","Zacarias":"ZACARIAS",
  "Malaquias":"MALAQUIAS","Mateus":"MATEUS","Marcos":"MARCOS","Lucas":"LUCAS",
  "João":"JOAO","Atos":"ATOS","Romanos":"ROMANOS","1 Coríntios":"PRIMEIRO_CORINTIOS",
  "2 Coríntios":"SEGUNDO_CORINTIOS","Gálatas":"GALATAS","Efésios":"EFESIOS",
  "Filipenses":"FILIPENSES","Colossenses":"COLOSSENSES",
  "1 Tessalonicenses":"PRIMEIRO_TESSALONICENSES",
  "2 Tessalonicenses":"SEGUNDO_TESSALONICENSES","1 Timóteo":"PRIMEIRO_TIMOTEO",
  "2 Timóteo":"SEGUNDO_TIMOTEO","Tito":"TITO","Filemom":"FILEMON","Hebreus":"HEBREUS",
  "Tiago":"TIAGO","1 Pedro":"PRIMEIRO_PEDRO","2 Pedro":"SEGUNDO_PEDRO",
  "1 João":"PRIMEIRO_JOAO","2 João":"SEGUNDO_JOAO","3 João":"TERCEIRO_JOAO",
  "Judas":"JUDAS","Apocalipse":"APOCALIPSE"
};

function pegarGlobal(nome) {
  try { return eval(nome); } catch (e) { return null; }
}

function getLivro(nome) {
  let base = mapaLivros[nome];
  if (!base) return null;
  let varNome = versaoAtual === "SEH" ? base + "_SEH" : base;
  let d = pegarGlobal(varNome);
  if (!d) return null;
  if (d.capitulos) return d;
  let caps = {};
  for (let k in d) {
    if (!isNaN(k)) {
      let item = d[k];
      if (Array.isArray(item)) {
        caps[k] = { versos: item, cabecalhos: [] };
      } else {
        caps[k] = { versos: item.versos || [], cabecalhos: item.cabecalhos || [] };
      }
    }
  }
  return { nome: d.nome || nome, prefacio: d.prefacio || "", capitulos: caps };
}

function getVersos(nome, cap) {
  let l = getLivro(nome);
  if (!l || !l.capitulos || !l.capitulos[cap]) return null;
  return l.capitulos[cap].versos || null;
}

// ===== HINÁRIO: carregar dados =====
let hinario = [];
try {
  let bruto = pegarGlobal("HINARIO_DATA") || pegarGlobal("HINARIO") ||
              pegarGlobal("HARPA_DATA") || pegarGlobal("HARPA") ||
              pegarGlobal("HINOS") || [];
  if (Array.isArray(bruto)) {
    hinario = bruto.map((h, idx) => ({
      n: h.numero || h.n || h.id || idx + 1,
      t: h.titulo || h.t || h.nome,
      l: h.letra || h.l || h.texto || ""
    }));
  }
} catch (e) { hinario = []; }

if (hinario.length === 0) {
  hinario = [{
    n: 1,
    t: "DOCE CARRUAGEM",
    l: "Além do Jordão está o meu Lar\nVem, logo, me buscar\nAli, com os Anjos, quero morar\nVem me levar ao Lar\n\nRefrão\nVem, logo, doce Carruagem\nVem me levar ao Lar\nVem, logo, doce Carruagem\nVem me levar ao Lar\n\nOh, meus irmãos, estais vós prontos,\nPra serdes levados ao Lar?\nPois Cristo vem logo, com Seus Anjos\nVêm nos levar ao Lar"
  }];
}
let harpa = hinario;

// ===== ÁUDIO GERAL =====
let audioTocandoTrecho = null;

function pararAudiosTrecho() {
  document.querySelectorAll("audio[id^='audio_']").forEach(a => {
    try { a.pause(); } catch (e) {}
  });
  audioTocandoTrecho = null;
}

function formatarTempoGeral(seg) {
  seg = Math.max(0, Math.floor(seg || 0));
  let m = Math.floor(seg / 60);
  let s = seg % 60;
  return m + ":" + (s < 10 ? "0" + s : s);
}

// ===== NAVEGAÇÃO =====
function mostrar(html, tit) {
  let ehLetraHino = hinario.some(x => x.t === tit);
  if (!ehLetraHino) esconderPlayerHino();
  pararAudiosTrecho();

  let btnVoltar = historico.length > 0
    ? `<button onclick="voltar()" style="padding:10px 16px;border:0;border-radius:10px;background:#e8e8e8;font-weight:bold">◀ Voltar</button>`
    : `<span></span>`;

  let ehCapitulo = /\d+$/.test(tit) && tit !== "BÍBLIA";
  let btnVersoesTopo = ehCapitulo
    ? `<button onclick="trocarVersao(versaoAtual==='POR'?'SEH':'POR')" title="Trocar versão" style="width:1cm;height:1cm;min-width:1cm;min-height:1cm;padding:0;border:0;border-radius:8px;background:#0f3d2e;color:#fff;font-size:11px;font-weight:bold;line-height:1">${versaoAtual}</button>`
    : ``;

  let topo = (historico.length > 0 || ehCapitulo)
    ? `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">${btnVoltar}${btnVersoesTopo}</div>`
    : ``;

  tela.innerHTML = topo + html + `<div style="height:6.5cm"></div>`;
  titulo.innerText = tit;
  window.scrollTo(0, 0);
}

function ir(fn) {
  historico.push(fn);
  fn();
}

function voltar() {
  if (historico.length <= 1) {
    historico = [];
    inicio();
    return;
  }
  historico.pop();
  let f = historico.pop();
  if (f) ir(f);
  else inicio();
}

function setAba(aba) {
  let nav = document.getElementById('bottomNav');
  if (nav) nav.style.display = 'flex';
  document.querySelectorAll('#bottomNav button').forEach(b => b.classList.remove('ativo'));

  let id = { biblia:'abaBiblia', harpa:'abaHarpa', branham:'abaBranham', favoritos:'abaFavoritos' }[aba];
  let b = document.getElementById(id);
  if (b) b.classList.add('ativo');

  historico = [];
  if (aba === 'biblia') menuBiblia();
  if (aba === 'harpa') { historico = [() => menuHarpa()]; menuHarpa(); }
  if (aba === 'branham') telaBranham();
  if (aba === 'favoritos') menuFavoritos();
}

function inicio() {
  const nav = document.getElementById('bottomNav');
  if (nav) nav.style.display = 'flex';
  setAba('biblia');
}

// ===== MENU BÍBLIA =====
let capsPorLivro = {"Gênesis":50,"Êxodo":40,"Levítico":27,"Números":36,"Deuteronómio":34,"Josué":24,"Juízes":21,"Rute":4,"1 Samuel":31,"2 Samuel":24,"1 Reis":22,"2 Reis":25,"1 Crónicas":29,"2 Crónicas":36,"Esdras":10,"Neemias":13,"Ester":10,"Jó":42,"Salmos":150,"Provérbios":31,"Eclesiastes":12,"Cânticos":8,"Isaías":66,"Jeremias":52,"Lamentações":5,"Ezequiel":48,"Daniel":12,"Oseias":14,"Joel":3,"Amós":9,"Obadias":1,"Jonas":4,"Miqueias":7,"Naum":3,"Habacuque":3,"Sofonias":3,"Ageu":2,"Zacarias":14,"Malaquias":4,"Mateus":28,"Marcos":16,"Lucas":24,"João":21,"Atos":28,"Romanos":16,"1 Coríntios":16,"2 Coríntios":13,"Gálatas":6,"Efésios":6,"Filipenses":4,"Colossenses":4,"1 Tessalonicenses":5,"2 Tessalonicenses":3,"1 Timóteo":6,"2 Timóteo":4,"Tito":3,"Filemom":1,"Hebreus":13,"Tiago":5,"1 Pedro":5,"2 Pedro":3,"1 João":5,"2 João":1,"3 João":1,"Judas":1,"Apocalipse":22};

function atualizarCaps() {
  let elLivro = document.getElementById("selLivro");
  let sel = document.getElementById("selCap");
  if (!elLivro || !sel) return;
  let livro = elLivro.value;
  if (livro === "Todos") {
    sel.innerHTML = `<option value="1">1</option>`;
    return;
  }
  let total = capsPorLivro[livro] || 50;
  let l = getLivro(livro);
  if (l && l.capitulos && Object.keys(l.capitulos).length > 0) {
    total = Object.keys(l.capitulos).length;
  }
  let h = "";
  for (let i = 1; i <= total; i++) h += `<option value="${i}">${i}</option>`;
  sel.innerHTML = h;
}

function preencherLivrosMenu() {
  let sel = document.getElementById("selLivro");
  if (!sel) return;
  let lista = [];
  if (testamentoAtual === "Antigo") lista = livrosAntigo;
  else if (testamentoAtual === "Novo") lista = livrosNovo;
  else lista = [...livrosAntigo, ...livrosNovo];

  sel.innerHTML = `<option value="Todos">Todos</option>` +
    lista.map(l => `<option value="${l}">${nomeExibir(l)}</option>`).join("");
  atualizarCaps();
}

function mudarTestamento() {
  testamentoAtual = document.getElementById("selTestamento").value;
  preencherLivrosMenu();
}

// --- MENU BÍBLIA: sem Ler, sem capítulos. Phangano/Bukhu filtram a pesquisa ---
function menuBiblia(){
  let ehSEH = versaoAtual === "SEH";
  mostrar(`
    <h3>${ehSEH ? "Bíblia CiSena" : "Bíblia ACF"}</h3>
    <label>${ehSEH ? "Phangano" : "Testamento"}</label>
    <select id="selTestamento" onchange="mudarTestamento()" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px">
      <option value="Todos">${ehSEH ? "Wonse" : "Todos"}</option>
      <option value="Antigo">${ehSEH ? "PHANGANO YA KALE" : "Antigo"}</option>
      <option value="Novo">${ehSEH ? "PHANGANO ITSWA" : "Novo"}</option>
    </select>
    <label>${ehSEH ? "Bukhu" : "Livro"}</label>
    <select id="selLivro" onchange="pesqBiblia(document.getElementById('pesqTexto').value)" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px"></select>
    <input id="pesqTexto" placeholder="Pesquisar..." oninput="pesqBiblia(this.value)" style="margin-bottom:16px">
    <div id="resPesq"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px">
      <div class="card" onclick="ir(()=>listaLivros('Antigo'))" style="text-align:center">
        <b>📖 ${ehSEH ? "PHANGANO YA KALE" : "ANTIGO TESTAMENTO"}</b><br>
        <span>${ehSEH ? "Mabukhu 39 – Genesesi mpaka Malakiya" : "39 livros - Génesis a Malaquias"}</span>
      </div>
      <div class="card" onclick="ir(()=>listaLivros('Novo'))" style="text-align:center">
        <b>📖 ${ehSEH ? "PHANGANO ITSWA" : "NOVO TESTAMENTO"}</b><br>
        <span>${ehSEH ? "Mabukhu 27 – Matewu mpaka Apokalipsi" : "27 livros - Mateus a Apocalipse"}</span>
      </div>
    </div>
    <div class="card" onclick="ir(()=>menuPaoDiario())" style="text-align:center"><b>🍞 PÃO DIÁRIO</b><br><span>Versículo de hoje</span></div>
    <div class="card" onclick="ir(()=>menuNovidades())" style="text-align:center"><b>🆕 NOVIDADES</b><br><span>Temas novos do irmão Branham</span></div>
    <div class="card" onclick="ir(()=>menuFavoritos())" style="text-align:center"><b>★ FAVORITOS</b><br><span>Os teus versículos guardados</span></div>
    <div style="display:flex;justify-content:center;margin-top:40px">
      <button onclick="ir(()=>menuVersoes())" style="width:1cm;height:1cm;padding:0;border:0;border-radius:8px;background:#0f3d2e;color:#fff;font-size:11px;font-weight:bold">${versaoAtual}</button>
    </div>
    <div style="text-align:center;font-size:11px;color:#666;margin-top:4px">VERSÕES</div>
  `,"BÍBLIA");
  document.getElementById("selTestamento").value = testamentoAtual;
  preencherLivrosMenu();
}

function preencherLivrosMenu(){
  let sel = document.getElementById("selLivro");
  if (!sel) return;
  let lista = testamentoAtual === "Antigo" ? livrosAntigo
            : testamentoAtual === "Novo" ? livrosNovo
            : [...livrosAntigo, ...livrosNovo];
  sel.innerHTML = `<option value="Todos">${versaoAtual === "SEH" ? "Wonse" : "Todos"}</option>` +
    lista.map(l => `<option value="${l}">${nomeExibir(l)}</option>`).join("");
}

function mudarTestamento(){
  testamentoAtual = document.getElementById("selTestamento").value;
  preencherLivrosMenu();
  let campo = document.getElementById("pesqTexto");
  if (campo) pesqBiblia(campo.value);
}

// Pesquisa filtrada por Phangano e Bukhu
function pesqBiblia(v){
  let el = document.getElementById("resPesq");
  if (!el) return;
  if (!v || v.length < 3){ el.innerHTML = ""; return; }

  let selLivro = document.getElementById("selLivro");
  let livroEscolhido = selLivro ? selLivro.value : "Todos";
  let nomes;
  if (livroEscolhido !== "Todos") nomes = [livroEscolhido];
  else if (testamentoAtual === "Antigo") nomes = livrosAntigo;
  else if (testamentoAtual === "Novo") nomes = livrosNovo;
  else nomes = [...livrosAntigo, ...livrosNovo];

  let achados = [];
  nomes.forEach(nome => {
    let l = getLivro(nome);
    if (!l) return;
    for (let c in l.capitulos){
      (l.capitulos[c].versos || []).forEach((verso, i) => {
        let txt = String(verso || "");
        if (txt.toLowerCase().includes(v.toLowerCase()))
          achados.push(`<div class="card" onclick="ir(()=>mostraCapitulo('${nome}',${c}))"><b>${nomeExibir(nome)} ${c}:${i+1}</b><br>${txt}</div>`);
      });
    }
  });
  el.innerHTML = achados.length ? achados.join("") : "<p>Nenhum resultado.</p>";
}

function cartaoLivroSEH(l) {
  return `
    <div onclick="ir(()=>listaCapitulos('${l}'))" style="background:#fff;border:1px solid #e3e3e3;border-top:5px solid #0f3d2e;border-radius:14px;padding:16px 10px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.08);cursor:pointer">
      <div style="font-size:24px">📖</div>
      <b style="font-size:14px;color:#0f3d2e">${nomeExibir(l)}</b>
      <div style="font-size:12px;color:#777">${getLivro(l) ? "✅" : "⏳"} ${capsPorLivro[l]} cap.</div>
    </div>`;
}

function menuBibliaSEH() {
  mostrar(`
    <h3>Bíblia CiSena</h3>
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
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px">
      <div class="card" onclick="ir(()=>listaLivros('Antigo'))" style="text-align:center"><b>📖 ANTIGO TESTAMENTO</b><br><span>39 livros</span></div>
      <div class="card" onclick="ir(()=>listaLivros('Novo'))" style="text-align:center"><b>📖 NOVO TESTAMENTO</b><br><span>27 livros</span></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">
      ${[...livrosAntigo, ...livrosNovo].map(cartaoLivroSEH).join("")}
    </div>
    <div style="display:flex;justify-content:center;margin-top:60px">
      <button onclick="trocarVersao('POR')" title="Trocar versão" style="width:1cm;height:1cm;min-width:1cm;min-height:1cm;padding:0;border:0;border-radius:8px;background:#0f3d2e;color:#fff;font-size:11px;font-weight:bold;line-height:1">SEH</button>
    </div>
    <div style="text-align:center;font-size:11px;color:#666;margin-top:4px">VERSÕES</div>
  `, "BÍBLIA");

  let selT = document.getElementById("selTestamento");
  if (selT) selT.value = testamentoAtual;
  preencherLivrosMenu();
}

function lerSelecionado() {
  let livro = document.getElementById("selLivro").value;
  if (livro === "Todos") {
    alert("Escolhe um livro primeiro.");
    return;
  }
  let cap = parseInt(document.getElementById("selCap").value);
  let l = getLivro(livro);
  if (!l) {
    mostrar(`<p>O livro de ${nomeExibir(livro)} ainda está a ser digitado. Volta em breve.</p>`, nomeExibir(livro));
    return;
  }
  ir(() => mostraCapitulo(livro, cap));
}

function pesqBiblia(v) {
  if (!v || v.length < 3) {
    let el = document.getElementById("resPesq");
    if (el) el.innerHTML = "";
    return;
  }
  let achados = [];
  [...livrosAntigo, ...livrosNovo].forEach(nome => {
    let l = getLivro(nome);
    if (!l) return;
    for (let c in l.capitulos) {
      (l.capitulos[c].versos || []).forEach((verso, i) => {
        let txt = String(verso || "");
        if (txt.toLowerCase().includes(v.toLowerCase())) {
          achados.push(`<div class="card" onclick="ir(()=>mostraCapitulo('${nome}',${c}))"><b>${nomeExibir(nome)} ${c}:${i+1}</b><br>${txt}</div>`);
        }
      });
    }
  });
  let el = document.getElementById("resPesq");
  if (el) el.innerHTML = achados.length ? achados.join("") : "<p>Nenhum resultado.</p>";
}

function listaLivros(tipo) {
  let lista = tipo === 'Antigo' ? livrosAntigo : livrosNovo;
  let h = "";

  if (versaoAtual === "SEH") {
    h = `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">` +
        lista.map(cartaoLivroSEH).join("") + `</div>`;
  } else {
    h = lista.map(l => {
      let ok = getLivro(l) ? "✅" : "⏳";
      return `<div class="card" onclick="ir(()=>listaCapitulos('${l}'))"><b>${ok} ${nomeExibir(l)}</b></div>`;
    }).join("");
  }

  mostrar(h, tipo === 'Antigo' ? "ANTIGO TESTAMENTO" : "NOVO TESTAMENTO");
}

function listaCapitulos(livro) {
  let l = getLivro(livro);
  if (!l) {
    mostrar(`<p>O livro de ${nomeExibir(livro)} ainda está a ser digitado. Volta em breve.</p>`, nomeExibir(livro));
    return;
  }
  let h = `<p>${l.prefacio || ""}</p><p>Escolhe o capítulo:</p>`;
  let total = Object.keys(l.capitulos).length;
  for (let i = 1; i <= Math.max(total, 1); i++) {
    if (l.capitulos[i]) {
      h += `<span class="cap" onclick="ir(()=>mostraCapitulo('${livro}',${i}))">${i}</span>`;
    }
  }
  if (total === 0) h += "<p>Ainda sem capítulos.</p>";
  mostrar(h, nomeExibir(livro).toUpperCase());
}

// ===== LEITURA / OPÇÕES =====
let cores = ["#FFEB3B","#A5D6A7","#90CAF9","#F48FB1","#FFCC80","#CE93D8","#EF9A9A","#CFD8DC","#BCAAA4","#E6EE9C"];
let marcacoes = JSON.parse(localStorage.getItem("marcacoes") || "{}");
let favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");
let configLeitura = JSON.parse(localStorage.getItem("configLeitura") || '{"fonte":"Arial","tamanho":20,"dark":false,"corTexto":"#000000","corFundo":"#ffffff"}');
let fontes = ["Arial","Georgia","Times New Roman","Verdana","Courier New","Tahoma","Trebuchet MS","Palatino","Comic Sans MS","Impact"];
let coresTexto = ["#000000","#0f3d2e","#1a237e","#4a148c","#b71c1c","#e65100","#33691e","#5d4037","#37474f","#6a1b9a"];
let coresFundo = ["#ffffff","#fdf6e9","#fff9c4","#e8f5e9","#e3f2fd"];

function salvarConfig() { localStorage.setItem("configLeitura", JSON.stringify(configLeitura)); }
function mudarFonte(f) { configLeitura.fonte = f; salvarConfig(); mostrarUmVersiculo(); }
function mudarTamanho(v) { configLeitura.tamanho = parseInt(v); salvarConfig(); mostrarUmVersiculo(); }
function mudarCorTexto(c) { configLeitura.corTexto = c; salvarConfig(); mostrarUmVersiculo(); }
function mudarCorFundo(c) { configLeitura.corFundo = c; salvarConfig(); mostrarUmVersiculo(); }
function toggleDark() {
  configLeitura.dark = !configLeitura.dark;
  document.body.classList.toggle("dark", configLeitura.dark);
  salvarConfig();
  mostrarUmVersiculo();
}

function painelOpcoes() {
  let f = fontes.map(x => `<button onclick="mudarFonte('${x}')" style="font-family:${x}">${x}</button>`).join("");
  let ct = coresTexto.map(c => `<button onclick="mudarCorTexto('${c}')" style="background:${c};width:30px;height:30px"></button>`).join("");
  let cf = coresFundo.map(c => `<button onclick="mudarCorFundo('${c}')" style="background:${c};width:30px;height:30px"></button>`).join("");
  return `
    <div class="painel-opcoes">
      <b>⚙️ Opções</b><br>
      <small>Fonte:</small><br>${f}<br>
      <small>Tamanho: ${configLeitura.tamanho}px</small><br>
      <input type="range" min="14" max="30" value="${configLeitura.tamanho}" oninput="mudarTamanho(this.value)" style="width:100%"><br>
      <small>Cor do texto:</small><br>${ct}<br>
      <small>Cor do fundo:</small><br>${cf}<br>
      <button onclick="toggleDark()">🌙 Dark / ☀️ Light</button>
    </div>`;
}

function togglePainelOpcoes() {
  const painel = document.getElementById('painelOpcoes');
  if (painel) {
    painel.style.display = (painel.style.display === 'none' || painel.style.display === '') ? 'block' : 'none';
  }
}

function mostraCapitulo(livro, n) {
  livroAtual = livro;
  capAtual = n;
  let versos = getVersos(livro, n);

  if (!versos) {
    mostrar(`<p>O capítulo ${nomeExibir(livro)} ${n} em ${versaoAtual === 'SEH' ? 'CiSena' : 'Português'} ...ainda está sendo digitado.</p>`, `${nomeExibir(livro)} ${n}`);
    return;
  }

  versosAtual = versos;
  if (!versoAtual || versoAtual > versos.length) versoAtual = 1;

  let l = getLivro(livro);
  let mapaCab = {};
  let listaCab = (l.capitulos[n] && l.capitulos[n].cabecalhos) ? l.capitulos[n].cabecalhos : [];

  listaCab.forEach((c, idx) => {
    let tituloTxt = c.titulo || c.texto || c.nome || c;
    let pos = parseInt(c.verso || c.versiculo || c.inicio || c.de || c.pos || c.num || c.verse);
    if (!pos || isNaN(pos)) {
      pos = Math.floor(idx * versos.length / listaCab.length) + 1;
      if (livro === "Apocalipse" && n === 19 && idx === 1) pos = 11;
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

  let corpo = versos.map((v, i) => {
    let num = i + 1;
    let cabHtml = mapaCab[num] ? `<h3 style="margin:18px 0 8px 0;color:#0f3d2e">${mapaCab[num]}</h3>` : ``;
    return `${cabHtml}<p onclick="ir(()=>mostrarUmVersiculo(${num}))" style="cursor:pointer"><b>${num}.</b> ${v}</p>`;
  }).join("");

  let h = `<h2>${nomeExibir(livro)} ${n}</h2>${topoIcones}<div class="zoom-text" style="${estiloLeitura};padding:6px;border-radius:10px">${corpo}</div>`;
  mostrar(h, `${nomeExibir(livro)} ${n}`);
}

function chaveVersiculo() {
  return `${nomeExibir(livroAtual)} ${capAtual}:${versoAtual}`;
}

function mostrarUmVersiculo(num) {
  if (num) versoAtual = num;
  let total = versosAtual.length;
  let texto = versosAtual[versoAtual - 1] || "";
  let chave = chaveVersiculo();
  let corAtual = marcacoes[chave] || "#ffffff";
  let ehFav = favoritos.includes(chave) ? "★" : "☆";

  let botoesCores = cores.map(c =>
    `<span onclick="marcarVersiculo('${c}')" style="display:inline-block;width:30px;height:30px;border-radius:50%;background:${c};margin:3px;border:2px solid ${corAtual === c ? '#000' : '#ccc'};cursor:pointer"></span>`
  ).join("");

  let estiloLeitura = `font-family:${configLeitura.fonte};font-size:${configLeitura.tamanho + 6}px;color:${configLeitura.corTexto};background:${corAtual === "#ffffff" ? configLeitura.corFundo : corAtual}`;

  mostrar(`
    <div style="display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;min-height:70vh">
      <div class="zoom-text" style="${estiloLeitura};line-height:1.6;padding:20px;border-radius:12px"><b>${chave}</b><br><br>${texto}</div>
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

function copiarVersiculo() {
  let t = chaveVersiculo() + " - " + (versosAtual[versoAtual - 1] || "");
  navigator.clipboard.writeText(t).then(() => alert("Copiado!"));
}

function partilharVersiculo() {
  let t = chaveVersiculo() + " - " + (versosAtual[versoAtual - 1] || "");
  if (navigator.share) navigator.share({ text: t });
  else navigator.clipboard.writeText(t).then(() => alert("Copiado para partilhar!"));
}

function marcarVersiculo(cor) {
  let chave = chaveVersiculo();
  if (marcacoes[chave] === cor) delete marcacoes[chave];
  else marcacoes[chave] = cor;
  localStorage.setItem("marcacoes", JSON.stringify(marcacoes));
  mostrarUmVersiculo();
}

function alternarFavorito() {
  let chave = chaveVersiculo();
  if (favoritos.includes(chave)) favoritos = favoritos.filter(f => f !== chave);
  else favoritos.push(chave);
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  mostrarUmVersiculo();
}

function versoProximo() {
  if (versoAtual < versosAtual.length) { versoAtual++; mostrarUmVersiculo(); }
}

function versoAnterior() {
  if (versoAtual > 1) { versoAtual--; mostrarUmVersiculo(); }
}

function sairZoom() {
  mostraCapitulo(livroAtual, capAtual);
}

// ===== LEGENDAGEM COM PINTURA =====
let TEMPOS_TRECHO = {};
let MARCACAO = {};

function renderTextoLegendado(tr, audioId){
  TEMPOS_TRECHO[audioId] = tr.tempos || [];
  let idx = 0;
  let html = "";
  let paragrafos = tr.texto.split(/\n\s*\n/);
  for (let p = 0; p < paragrafos.length; p++){
    let frases = paragrafos[p].match(/[^.!?…]+[.!?…]+["”']?\s*|[^.!?…]+$/g) || [paragrafos[p]];
    for (let f = 0; f < frases.length; f++){
      let frase = frases[f].replace(/&/g,"&amp;").replace(/</g,"&lt;");
      html += '<span class="frase_' + audioId + '" onclick="saltarFrase(\'' + audioId + '\',' + idx + ')" style="cursor:pointer;border-radius:4px;padding:1px 2px;transition:background .3s">' + frase + '</span>';
      idx++;
    }
    if (p < paragrafos.length - 1) html += "<br><br>";
  }
  if (tr.audio && !tr.tempos){
    html += '<div style="margin-top:12px;display:flex;gap:8px">';
    html += '<button onclick="iniciarMarcacao(\'' + audioId + '\')" style="flex:1;padding:10px;border:0;border-radius:10px;background:#0f3d2e;color:#fff;font-weight:bold">⏱ Iniciar marcação</button>';
    html += '<button onclick="marcarFrase(\'' + audioId + '\')" style="flex:1;padding:10px;border:0;border-radius:10px;background:#d4a017;color:#000;font-weight:bold">Marcar frase</button>';
    html += '</div>';
  }
  return html;
}

function saltarFrase(audioId, idx){
  let tempos = TEMPOS_TRECHO[audioId] || [];
  let audio = document.getElementById(audioId);
  if (!audio || tempos[idx] == null) return;
  audio.currentTime = tempos[idx];
  audio.play();
}

function pintarFraseAtual(audioId){
  let tempos = TEMPOS_TRECHO[audioId] || [];
  let audio = document.getElementById(audioId);
  if (!audio || !tempos.length) return;
  let atual = -1;
  for (let i = 0; i < tempos.length; i++){
    if (audio.currentTime >= tempos[i]) atual = i;
  }
  let frases = document.getElementsByClassName("frase_" + audioId);
  for (let i = 0; i < frases.length; i++){
    frases[i].style.background = (i === atual) ? "#fff3a3" : "transparent";
  }
}

function iniciarMarcacao(audioId){
  MARCACAO[audioId] = { tempos: [], idx: 0 };
  let audio = document.getElementById(audioId);
  audio.currentTime = 0;
  audio.play();
  alert("O áudio começou. Cada vez que começar uma frase nova, toca em Marcar frase. A primeira frase marca já.");
}

function marcarFrase(audioId){
  let m = MARCACAO[audioId];
  let audio = document.getElementById(audioId);
  if (!m || !audio) { alert("Toca primeiro em Iniciar marcação"); return; }
  m.tempos.push(Math.round(audio.currentTime * 10) / 10);
  TEMPOS_TRECHO[audioId] = m.tempos;
  pintarFraseAtual(audioId);
  let total = document.getElementsByClassName("frase_" + audioId).length;
  if (m.tempos.length >= total){
    audio.pause();
    prompt("Copia isto e cola no temas.js, dentro desse trecho, depois da linha do audio:", "tempos: [" + m.tempos.join(", ") + "],");
  }
}

// ===== ABA BRANHAM =====
let temaBranhamAberto = null;

function telaBranham() {
  esconderPlayerHino();
  pararAudiosTrecho();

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
  html += '<div style="height:6.5cm"></div>';

  tela.innerHTML = html;
  titulo.innerText = "BRANHAM";
  listarTemasBranham("");
}

function listarTemasBranham(filtro) {
  let temas = pegarGlobal("TEMAS_BRANHAM") || [];
  let lista = temas.filter(t => t.titulo.toLowerCase().includes(filtro.toLowerCase()));
  let el = document.getElementById('listaTemasBranham');
  if (!el) return;

  if (lista.length === 0) {
    el.innerHTML = "<div style='text-align:center;color:#777;padding:20px'>Nenhum tema encontrado.</div>";
    return;
  }

  let out = "";
  for (let i = 0; i < lista.length; i++) {
    let t = lista[i];
    out += '<div class="card" onclick="abrirTemaBranham(\'' + t.id + '\')" style="font-weight:bold;font-size:17px">';
    out += t.titulo;
    out += ' <span style="float:right;color:#0f3d2e">›</span></div>';
  }
  el.innerHTML = out;
}

function filtrarTemasBranham(valor) {
  listarTemasBranham(valor);
}

function abrirTemaBranham(id) {
  let temas = pegarGlobal("TEMAS_BRANHAM") || [];
  let tema = temas.find(t => t.id === id);
  if (!tema) return;
  temaBranhamAberto = id;

  esconderPlayerHino();
  pararAudiosTrecho();

  let html = "";
  html += '<div class="letra-topo">';
  html += '<button class="btn-voltar" onclick="telaBranham()">← Voltar</button>';
  html += '</div>';
  html += '<div style="font-size:22px;font-weight:bold;color:#0f3d2e;margin-bottom:16px">';
  html += tema.titulo;
  html += '</div>';

  for (let j = 0; j < tema.trechos.length; j++) {
    let tr = tema.trechos[j];
    let audioId = "audio_" + tema.id + "_" + j;

    html += '<div style="background:#f7f7f7;border-radius:12px;padding:14px;margin-bottom:12px">';
    html += '<div style="font-size:16px;line-height:1.6">';
html += renderTextoLegendado(tr, audioId);
html += '</div>';

    // PLAYER DO TRECHO: entre texto e referência. Nos dados: audio: "audios/fe.mp3"
    if (tr.audio) {
      html += `
      <div style="margin:14px 0 6px 0">
        <audio id="${audioId}" src="${tr.audio.replace(/^audios\//,'https://castrinho-prog.github.io/castrinho-audios/')}" preload="metadata" ontimeupdate="atualizarPlayerTrecho('${audioId}');pintarFraseAtual('${audioId}')" onloadedmetadata="atualizarPlayerTrecho('${audioId}')" onended="pararPlayerTrecho('${audioId}')"></audio>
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

  if (tema.verTambem) {
    html += '<div style="font-size:16px;font-weight:bold;margin:20px 0 8px 0">Ver também:</div>';
    for (let k = 0; k < tema.verTambem.length; k++) {
      html += '<div style="background:#fff;border:1px solid #ddd;border-radius:12px;padding:12px;margin-bottom:8px;font-size:15px;line-height:1.5">';
      html += tema.verTambem[k];
      html += '</div>';
    }
  }

  html += '<div style="height:6.5cm"></div>';
  tela.innerHTML = html;
  titulo.innerText = "BRANHAM";
  window.scrollTo(0, 0);
}

// ===== PLAYER DO TRECHO BRANHAM =====
function tocarPararTrecho(audioId) {
  let audio = document.getElementById(audioId);
  let btn = document.getElementById("btnPlay_" + audioId);
  if (!audio) return;

  let audioHino = document.getElementById("audioHino");
  if (audioHino) audioHino.pause();

  if (audioTocandoTrecho && audioTocandoTrecho !== audio) {
    audioTocandoTrecho.pause();
    let bAnt = document.getElementById("btnPlay_" + audioTocandoTrecho.id);
    if (bAnt) bAnt.innerText = "▶";
  }

  if (audio.paused) {
    audio.play();
    audioTocandoTrecho = audio;
    if (btn) btn.innerText = "⏹";
  } else {
    audio.pause();
    audioTocandoTrecho = null;
    if (btn) btn.innerText = "▶";
  }
}

function pararPlayerTrecho(audioId) {
  let btn = document.getElementById("btnPlay_" + audioId);
  if (btn) btn.innerText = "▶";
  if (audioTocandoTrecho && audioTocandoTrecho.id === audioId) audioTocandoTrecho = null;
  atualizarPlayerTrecho(audioId);
}

function recuar10Trecho(audioId) {
  let audio = document.getElementById(audioId);
  if (!audio) return;
  audio.currentTime = Math.max(0, audio.currentTime - 10);
  atualizarPlayerTrecho(audioId);
}

function avancar10Trecho(audioId) {
  let audio = document.getElementById(audioId);
  if (!audio) return;
  audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10);
  atualizarPlayerTrecho(audioId);
}

function pularParaTrecho(audioId, valor) {
  let audio = document.getElementById(audioId);
  if (!audio || !audio.duration) return;
  audio.currentTime = (valor / 100) * audio.duration;
  atualizarPlayerTrecho(audioId);
}

function atualizarPlayerTrecho(audioId) {
  let audio = document.getElementById(audioId);
  let barra = document.getElementById("barra_" + audioId);
  let tempo = document.getElementById("tempo_" + audioId);
  if (!audio || !barra || !tempo) return;
  if (!audio.duration) return;
  barra.value = (audio.currentTime / audio.duration) * 100;
  tempo.innerText = formatarTempoGeral(audio.duration - audio.currentTime);
}

// ===== HINÁRIO =====
function menuHarpa() {
  mostrarListaHinos();
}

function mostrarListaHinos() {
  let ordenados = [...hinario].sort((a, b) => (a.t || "").localeCompare(b.t || "", "pt"));
  let lista = ordenados.map(x =>
    `<div class="hino-item" onclick="ir(()=>mostrarLetraHino(${x.n}))">${x.t}</div>`
  ).join("");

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

function filtrarHinos(v) {
  let f = [...hinario]
    .sort((a, b) => (a.t || "").localeCompare(b.t || "", "pt"))
    .filter(x => (x.t || "").toLowerCase().includes(v.toLowerCase()));
  let el = document.getElementById("listaHinos");
  if (el) {
    el.innerHTML = f.map(x =>
      `<div class="hino-item" onclick="ir(()=>mostrarLetraHino(${x.n}))">${x.t}</div>`
    ).join("");
  }
}

function pesqHarpa(v) {
  filtrarHinos(v);
}

function formatarLetraHinario(texto, tituloHino) {
  if (!texto) return "";
  let titulo = (tituloHino || "").toUpperCase();

  if (titulo === "TERRA FELIZ" || titulo === "QUANDO EU CHEGAR") {
    let blocos = String(texto).split("\n\n");
    return blocos.map((bloco, idx) => {
      let linhasBloco = bloco.split("\n").map(l => l.trim()).filter(l => l !== "").join("\n");
      let ehItalico = (idx === 1 || idx === 3 || idx === 5);
      if (ehItalico) {
        return linhasBloco.split("\n").map(l => `<span class="linha-refrao">${l}</span>`).join("\n");
      } else {
        return linhasBloco;
      }
    }).join("\n\n");
  }

  let linhas = String(texto).split("\n");
  let html = "";
  let noRefrao = false;

  linhas.forEach(l => {
    let t = l.trim();
    if (t === "") {
      html += "\n";
      noRefrao = false;
      return;
    }
    t = t.replace(/^\d+[\.\)]\s*/, "");
    if (/^coro[:\s]*$/i.test(t) || /^refr[aã]o[:\s]*$/i.test(t)) {
      html += `<span class="palavra-refrao">Refrão</span>\n`;
      noRefrao = true;
      return;
    }
    if (noRefrao) html += `<span class="linha-refrao">${t}</span>\n`;
    else html += t + "\n";
  });

  return html.trim();
}

function mostrarLetraHino(n) {
  let x = hinario.find(a => a.n === n);
  if (!x) {
    mostrar("<p>Hino não encontrado.</p>", "Hinário");
    return;
  }
  let letra = formatarLetraHinario(x.l, x.t);
  let html = `<div class="letra-hino zoom-text"><span class="titulo-hino">${x.t}</span>\n\n${letra}</div>`;
  mostrar(html, x.t);
  mostrarPlayerHino();
  carregarAudioHino(n);
}

function verHino(n) {
  mostrarLetraHino(n);
}

function formatarHino(texto) {
  return formatarLetraHinario(texto);
}

// ===== PLAYER HINO: só na letra do hino =====
let BASE_AUDIO_HINOS = "https://castrinho-prog.github.io/castrinho-audios/";
let hinoAtualNumero = null;

function slugHino(titulo) {
  return String(titulo || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function mostrarPlayerHino() {
  let p = document.getElementById("playerHino");
  if (p) p.style.display = "block";
}

function esconderPlayerHino() {
  let p = document.getElementById("playerHino");
  if (p) p.style.display = "none";
  let a = document.getElementById("audioHino");
  if (a) { try { a.pause(); } catch (e) {} }
  let btn = document.getElementById("btnPlayHino");
  if (btn) btn.innerText = "▶";
}

function carregarAudioHino(n) {
  hinoAtualNumero = n;
  let audio = document.getElementById("audioHino");
  let aviso = document.getElementById("avisoAudio");
  let btn = document.getElementById("btnPlayHino");
  let barra = document.getElementById("barraAudio");
  let tEl = document.getElementById("tempoRestante");
  if (!audio) return;

  if (aviso) aviso.style.display = "none";
  if (btn) btn.innerText = "▶";
  if (barra) barra.value = 0;
  if (tEl) tEl.innerText = "0:00";

  // hino-nomedohino.mp3, exemplo: DOCE CARRUAGEM -> hino-docecarruagem.mp3
  let hino = hinario.find(a => a.n === n);
  let nome = hino ? slugHino(hino.t) : String(n);

  audio.src = BASE_AUDIO_HINOS + "hino-" + nome + ".mp3";
  audio.load();

  let tentouOpus = false;
  audio.onerror = function () {
    if (!tentouOpus) {
      tentouOpus = true;
      audio.src = BASE_AUDIO_HINOS + "hino-" + nome + ".opus";
      audio.load();
      return;
    }
    if (aviso) {
      aviso.style.display = "block";
      aviso.innerText = "Nao foi encontrado um audio para este hino.";
    }
    if (tEl) tEl.innerText = "0:00";
  };
}

document.addEventListener("DOMContentLoaded", () => {
  let audio = document.getElementById("audioHino");
  if (!audio) return;

  audio.addEventListener("timeupdate", () => {
    let barra = document.getElementById("barraAudio");
    if (audio.duration && barra) {
      barra.value = (audio.currentTime / audio.duration) * 100;
      let tEl = document.getElementById("tempoRestante");
      if (tEl) tEl.innerText = formatarTempoGeral(audio.duration - audio.currentTime);
    }
  });

  audio.addEventListener("loadedmetadata", () => {
    let tEl = document.getElementById("tempoRestante");
    if (tEl) tEl.innerText = formatarTempoGeral(audio.duration);
  });

  audio.addEventListener("ended", () => {
    let btn = document.getElementById("btnPlayHino");
    if (btn) btn.innerText = "▶";
  });
});

function saltarAudio(percent) {
  let audio = document.getElementById("audioHino");
  if (audio && audio.duration) {
    audio.currentTime = (percent / 100) * audio.duration;
  }
}

function togglePlayHino() {
  let audio = document.getElementById("audioHino");
  let btn = document.getElementById("btnPlayHino");
  if (!audio || !audio.src) return;

  pararAudiosTrecho();

  if (audio.paused) {
    audio.play().catch(() => {
      let aviso = document.getElementById("avisoAudio");
      if (aviso) {
        aviso.style.display = "block";
        aviso.innerText = "Hino sem áudio";
      }
    });
    if (btn) btn.innerText = "⏹";
  } else {
    audio.pause();
    if (btn) btn.innerText = "▶";
  }
}

function recuar10Hino() {
  let audio = document.getElementById("audioHino");
  if (!audio) return;
  audio.currentTime = Math.max(0, audio.currentTime - 10);
}

function avancar10Hino() {
  let audio = document.getElementById("audioHino");
  if (!audio) return;
  if (audio.duration) {
    audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
  }
}

function hinoAnterior() {
  let ordenados = [...hinario].sort((a, b) => a.n - b.n);
  let idx = ordenados.findIndex(x => x.n === hinoAtualNumero);
  if (idx > 0) mostrarLetraHino(ordenados[idx - 1].n);
}

function hinoSeguinte() {
  let ordenados = [...hinario].sort((a, b) => a.n - b.n);
  let idx = ordenados.findIndex(x => x.n === hinoAtualNumero);
  if (idx >= 0 && idx < ordenados.length - 1) {
    mostrarLetraHino(ordenados[idx + 1].n);
  }
}

// ===== FAVORITOS / VERSÕES =====
function menuFavoritos() {
  if (favoritos.length === 0) {
    mostrar("<p>Ainda não tens favoritos.</p>", "FAVORITOS");
    return;
  }
  let h = favoritos.map(f => `<div class="card"><b>${f}</b></div>`).join("");
  mostrar(h, "FAVORITOS");
}

function modoZoom() {
  const el = document.getElementById('leituraTexto');
  if (!el) return;
  const atual = parseInt(getComputedStyle(el).fontSize) || 18;
  const novo = atual >= 28 ? 18 : atual + 4;
  el.style.fontSize = novo + 'px';
}

function menuVersoes() {
  mostrar(`
    <h3>Versões da Bíblia</h3>
    <div class="card" onclick="trocarVersao('POR')"><b>${versaoAtual === 'POR' ? '✅ ' : ''}POR - Português</b><br><span>ACF - Almeida Corrigida Fiel</span></div>
    <div class="card" onclick="trocarVersao('SEH')"><b>${versaoAtual === 'SEH' ? '✅ ' : ''}SEH - CiSena</b><br><span>Tradução Adelson De Castro</span></div>
    <p style="font-size:14px;color:#666">NB: Ao trocar de versão, o App só troca de língua, mas mantém a tela do mesmo capítulo.</p>
  `, "VERSÕES");
}

function trocarVersao(v) {
  versaoAtual = v;
  localStorage.setItem("versaoAtual", v);

  if (titulo.innerText === "BÍBLIA" || titulo.innerText === "VERSÕES") {
    historico = [];
    menuBiblia();
    return;
  }

  if (livroAtual && capAtual) {
    mostraCapitulo(livroAtual, capAtual);
    return;
  }

  menuBiblia();
}

// ===== PINCH ZOOM: 2 dedos =====
let tamanhoFonte = 17;
let distanciaInicial = 0;

document.addEventListener('touchstart', function (e) {
  if (e.touches.length === 2) {
    distanciaInicial = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
  }
}, { passive: true });

document.addEventListener('touchmove', function (e) {
  if (e.touches.length !== 2) return;
  if (!e.target.closest('.zoom-text')) return;

  e.preventDefault();

  let distanciaAtual = Math.hypot(
    e.touches[0].clientX - e.touches[1].clientX,
    e.touches[0].clientY - e.touches[1].clientY
  );

  if (distanciaAtual > distanciaInicial + 10) {
    tamanhoFonte = Math.min(34, tamanhoFonte + 1);
    distanciaInicial = distanciaAtual;
  } else if (distanciaAtual < distanciaInicial - 10) {
    tamanhoFonte = Math.max(12, tamanhoFonte - 1);
    distanciaInicial = distanciaAtual;
  }

  document.querySelectorAll('.zoom-text').forEach(t => {
    t.style.fontSize = tamanhoFonte + 'px';
  });
}, { passive: false });

// ===== ARRANQUE DO APP =====
if (configLeitura.dark) {
  document.body.classList.add("dark");
}

setTimeout(() => { inicio(); }, 6000);

 // ===== CORREÇÕES FINAIS =====

// --- PÃO DIÁRIO ---
let paoDiarioLista = [
  { ref: "Salmos 118:24", texto: "Este é o dia que fez o Senhor; regozijemo-nos, e alegremo-nos nele." },
  { ref: "Josué 1:9", texto: "Esforça-te, e tem bom ânimo; não pasmes, nem te espantes, porque o Senhor teu Deus é contigo." },
  { ref: "Filipenses 4:13", texto: "Posso todas as coisas em Cristo que me fortalece." },
  { ref: "Isaías 41:10", texto: "Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus." },
  { ref: "Salmos 23:1", texto: "O Senhor é o meu pastor, nada me faltará." },
  { ref: "Provérbios 3:5", texto: "Confia no Senhor de todo o teu coração, e não te apoies no teu próprio entendimento." },
  { ref: "João 14:6", texto: "Eu sou o caminho, e a verdade e a vida." }
];
function menuPaoDiario() {
  let hoje = new Date();
  let dia = Math.floor((hoje - new Date(hoje.getFullYear(),0,0)) / 86400000);
  let p = paoDiarioLista[dia % paoDiarioLista.length];
  mostrar(`<div class="card" style="text-align:center;padding:24px">
    <div style="font-size:40px">🍞</div><h3>Pão Diário</h3>
    <div class="zoom-text" style="font-size:20px;line-height:1.6">${p.texto}</div>
    <p><b>${p.ref}</b></p></div>`, "PÃO DIÁRIO");
}

// --- NOVIDADES: tela própria, no menu principal ---
function menuNovidades() {
  let temas = pegarGlobal("TEMAS_BRANHAM") || [];
  let novos = temas.filter(t => t.novo === true || t.novidade === true);
  let h = novos.length
    ? novos.map(t => `<div class="card" onclick="ir(()=>abrirTemaBranham('${t.id}'))" style="font-weight:bold;font-size:17px">🆕 ${t.titulo} <span style="float:right;color:#0f3d2e">›</span></div>`).join("")
    : "<p>Ainda não há novidades marcadas. Marca <b>novo: true</b> num tema do temas.js.</p>";
  mostrar(h, "NOVIDADES");
}

// --- QUIZZES: 20 perguntas ---
let quizAtual = 0, quizPontos = 0;
let quizLista = [
  { p:"Quantos livros tem a Bíblia?", o:["66","73","39"], c:0 },
  { p:"Quem construiu a arca?", o:["Moisés","Noé","Abraão"], c:1 },
  { p:"Qual é o primeiro livro do Novo Testamento?", o:["Marcos","Lucas","Mateus"], c:2 },
  { p:"Em quantos dias Deus criou tudo e descansou?", o:["6","7","5"], c:1 },
  { p:"Quem foi lançado na cova dos leões?", o:["Daniel","Jonas","José"], c:0 },
  { p:"Quem libertou Israel do Egipto?", o:["Josué","Moisés","Samuel"], c:1 },
  { p:"Quantos discípulos tinha Jesus?", o:["10","12","7"], c:1 },
  { p:"Onde Jesus nasceu?", o:["Nazaré","Jerusalém","Belém"], c:2 },
  { p:"Quem derrotou Golias?", o:["Saulo","Davi","Sansão"], c:1 },
  { p:"Qual é o livro mais longo da Bíblia?", o:["Isaías","Génesis","Salmos"], c:2 },
  { p:"Quem foi engolido por um grande peixe?", o:["Jonas","Pedro","Elias"], c:0 },
  { p:"Quem recebeu os Dez Mandamentos?", o:["Arão","Moisés","Abraão"], c:1 },
  { p:"Qual é o último livro da Bíblia?", o:["Judas","Apocalipse","Hebreus"], c:1 },
  { p:"Quem traiu Jesus?", o:["Pedro","Tomé","Judas"], c:2 },
  { p:"Quantos livros tem o Antigo Testamento?", o:["27","39","40"], c:1 },
  { p:"Quem era a mãe de Jesus?", o:["Maria","Marta","Isabel"], c:0 },
  { p:"Em que rio Jesus foi baptizado?", o:["Nilo","Eufrates","Jordão"], c:2 },
  { p:"Quem escreveu a maioria das cartas do Novo Testamento?", o:["Pedro","Paulo","João"], c:1 },
  { p:"Qual foi o primeiro milagre de Jesus?", o:["Curar um cego","Água em vinho","Andar sobre o mar"], c:1 },
  { p:"Quem sonhou com uma escada até ao céu?", o:["Jacó","José","Isaque"], c:0 }
];
function menuQuizzes(){ quizAtual=0; quizPontos=0; mostrarPerguntaQuiz(); }
function mostrarPerguntaQuiz(){
  if (quizAtual >= quizLista.length){
    mostrar(`<div class="card" style="text-align:center;padding:24px">
      <div style="font-size:40px">🏆</div><h3>Fim do Quiz</h3>
      <p>Acertaste <b>${quizPontos}</b> de <b>${quizLista.length}</b></p>
      <button onclick="menuQuizzes()" style="padding:12px 22px;border:0;border-radius:10px;background:#0f3d2e;color:#fff;font-weight:bold">Jogar outra vez</button></div>`,"QUIZZES");
    return;
  }
  let q = quizLista[quizAtual];
  mostrar(`<p>Pergunta ${quizAtual+1} de ${quizLista.length}</p><h3>${q.p}</h3>` +
    q.o.map((op,i)=>`<button onclick="responderQuiz(${i})" style="display:block;width:100%;padding:14px;margin:8px 0;border:0;border-radius:10px;background:#e8e8e8;font-size:16px">${op}</button>`).join(""),"QUIZZES");
}
function responderQuiz(i){ if(i===quizLista[quizAtual].c) quizPontos++; quizAtual++; mostrarPerguntaQuiz(); }

// --- MENU BÍBLIA NOVO: POR e SEH, sem destruir a tela ---
function menuBiblia(){
  let ehSEH = versaoAtual === "SEH";
  mostrar(`
    <h3>${ehSEH ? "Bíblia CiSena" : "Bíblia ACF"}</h3>
    <label>Testamento</label>
    <select id="selTestamento" onchange="mudarTestamento()" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px">
      <option value="Todos">Todos</option><option value="Antigo">Antigo</option><option value="Novo">Novo</option>
    </select>
    <label>Livro</label>
    <select id="selLivro" onchange="atualizarCaps()" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px"></select>
    <label>Capítulo</label>
    <select id="selCap" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px"></select>
    <button onclick="lerSelecionado()" style="padding:12px 22px;background:#d4a017;border:0;border-radius:10px;font-size:16px;font-weight:bold;margin-bottom:10px">Ler</button>
    <input placeholder="Pesquisar..." oninput="pesqBiblia(this.value)" style="margin-bottom:16px">
    <div id="resPesq"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px">
      <div class="card" onclick="ir(()=>listaLivros('Antigo'))" style="text-align:center"><b>📖 ANTIGO TESTAMENTO</b><br><span>39 livros</span></div>
      <div class="card" onclick="ir(()=>listaLivros('Novo'))" style="text-align:center"><b>📖 NOVO TESTAMENTO</b><br><span>27 livros</span></div>
    </div>
    <div class="card" onclick="ir(()=>menuPaoDiario())" style="text-align:center"><b>🍞 PÃO DIÁRIO</b><br><span>Versículo de hoje</span></div>
    <div class="card" onclick="ir(()=>menuNovidades())" style="text-align:center"><b>🆕 NOVIDADES</b><br><span>Temas novos do irmão Branham</span></div>
    <div class="card" onclick="ir(()=>menuFavoritos())" style="text-align:center"><b>★ FAVORITOS</b><br><span>Os teus versículos guardados</span></div>
    <div style="display:flex;justify-content:center;margin-top:40px">
      <button onclick="ir(()=>menuVersoes())" style="width:1cm;height:1cm;padding:0;border:0;border-radius:8px;background:#0f3d2e;color:#fff;font-size:11px;font-weight:bold">${versaoAtual}</button>
    </div>
    <div style="text-align:center;font-size:11px;color:#666;margin-top:4px">VERSÕES</div>
  `,"BÍBLIA");
  document.getElementById("selTestamento").value = testamentoAtual;
  preencherLivrosMenu();
}

// --- BRANHAM: frase no lugar dos botões, sem Todos/Novidades ---
let telaBranhamOriginal = telaBranham;
telaBranham = function(){
  telaBranhamOriginal();
  tela.querySelectorAll("div").forEach(d=>{
    if (d.children.length===0 && d.textContent.includes("Branham diz sobre")) d.parentElement.remove();
  });
  let lista = document.getElementById("listaTemasBranham");
  if (lista) lista.insertAdjacentHTML("beforebegin",
    `<div style="text-align:center;font-size:20px;font-weight:bold;color:#0f3d2e;margin:6px 0 12px 0">O que o irmão Branham diz sobre...</div>`);
};

// --- ZOOM no tema + barra do áudio que não luta ao arrastar ---
let abrirTemaOriginal = abrirTemaBranham;
abrirTemaBranham = function(id){
  abrirTemaOriginal(id);
  tela.querySelectorAll("div").forEach(d=>{
    if (d.style && d.style.lineHeight === "1.6" && d.style.fontSize === "16px") d.classList.add("zoom-text");
  });
  tela.querySelectorAll("input[type=range][id^='barra_']").forEach(b=>{
    b.addEventListener("pointerdown", ()=> b.dataset.arrastando = "1");
    b.addEventListener("pointerup",   ()=> delete b.dataset.arrastando);
    b.addEventListener("change",      ()=> delete b.dataset.arrastando);
  });
};
function atualizarPlayerTrecho(audioId){
  let audio=document.getElementById(audioId), barra=document.getElementById("barra_"+audioId), tempo=document.getElementById("tempo_"+audioId);
  if(!audio||!barra||!tempo||!audio.duration) return;
  if(!barra.dataset.arrastando) barra.value=(audio.currentTime/audio.duration)*100;
  tempo.innerText=formatarTempoGeral(audio.currentTime)+" / "+formatarTempoGeral(audio.duration);
}

// --- ÁUDIO sem notificação falsa ---
function togglePlayHino(){
  let audio=document.getElementById("audioHino"), btn=document.getElementById("btnPlayHino");
  if(!audio||!audio.src) return;
  pararAudiosTrecho();
  if(audio.paused){ audio.play().catch(()=>{ let a=document.getElementById("avisoAudio"); if(a){a.style.display="block";a.innerText="Hino sem áudio";} }); if(btn)btn.innerText="⏹"; }
  else { audio.pause(); if(btn)btn.innerText="▶"; }
}
function tocarPararTrecho(audioId){
  let audio=document.getElementById(audioId), btn=document.getElementById("btnPlay_"+audioId);
  if(!audio) return;
  let ah=document.getElementById("audioHino"); if(ah) ah.pause();
  if(audioTocandoTrecho && audioTocandoTrecho!==audio){
    audioTocandoTrecho.pause();
    let b=document.getElementById("btnPlay_"+audioTocandoTrecho.id); if(b)b.innerText="▶";
  }
  if(audio.paused){ audio.play().catch(()=>{}); audioTocandoTrecho=audio; if(btn)btn.innerText="⏹"; }
  else { audio.pause(); audioTocandoTrecho=null; if(btn)btn.innerText="▶"; }
}

// --- VERSÕES: trocar mantém o sítio certo ---
function trocarVersao(v){
  versaoAtual=v; localStorage.setItem("versaoAtual",v);
  let t=titulo.innerText;
  if(t==="BÍBLIA"||t==="VERSÕES"){ historico=[]; menuBiblia(); return; }
  if(t==="ANTIGO TESTAMENTO"){ listaLivros('Antigo'); return; }
  if(t==="NOVO TESTAMENTO"){ listaLivros('Novo'); return; }
  if(livroAtual && capAtual && /\d+$/.test(t)){ mostraCapitulo(livroAtual,capAtual); return; }
  historico=[]; menuBiblia();
}

// --- SETABA com Quizzes e Favoritos ---
function setAba(aba){
  let nav=document.getElementById("bottomNav"); if(nav) nav.style.display="flex";
  document.querySelectorAll("#bottomNav button").forEach(b=>b.classList.remove("ativo"));
  let id={biblia:"abaBiblia",harpa:"abaHarpa",branham:"abaBranham",quizzes:"abaQuizzes",favoritos:"abaFavoritos"}[aba];
  let b=document.getElementById(id); if(b) b.classList.add("ativo");
  historico=[];
  if(aba==="biblia") menuBiblia();
  if(aba==="harpa"){ historico=[()=>menuHarpa()]; menuHarpa(); }
  if(aba==="branham") telaBranham();
  if(aba==="quizzes") menuQuizzes();
  if(aba==="favoritos") menuFavoritos();
}

// --- TEMAS EM ORDEM ALFABÉTICA ---
try{
  let t=pegarGlobal("TEMAS_BRANHAM")||window.TEMAS_BRANHAM;
  if(Array.isArray(t)) t.sort((a,b)=>String(a.titulo||"").localeCompare(String(b.titulo||""),"pt",{sensitivity:"base"}));
}catch(e){}
