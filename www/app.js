let tela=document.getElementById("tela"),titulo=document.getElementById("titulo"),historico=[];
let versaoAtual=localStorage.getItem("versaoAtual")||"POR",testamentoAtual="Todos";
let livroAtual="Gênesis",capAtual=1,versoAtual=1,versosAtual=[];
let livrosAntigo=["Gênesis","Êxodo","Levítico","Números","Deuteronómio","Josué","Juízes","Rute","1 Samuel","2 Samuel","1 Reis","2 Reis","1 Crónicas","2 Crónicas","Esdras","Neemias","Ester","Jó","Salmos","Provérbios","Eclesiastes","Cânticos","Isaías","Jeremias","Lamentações","Ezequiel","Daniel","Oseias","Joel","Amós","Obadias","Jonas","Miqueias","Naum","Habacuque","Sofonias","Ageu","Zacarias","Malaquias"];
let livrosNovo=["Mateus","Marcos","Lucas","João","Atos","Romanos","1 Coríntios","2 Coríntios","Gálatas","Efésios","Filipenses","Colossenses","1 Tessalonicenses","2 Tessalonicenses","1 Timóteo","2 Timóteo","Tito","Filemom","Hebreus","Tiago","1 Pedro","2 Pedro","1 João","2 João","3 João","Judas","Apocalipse"];
let nomesSEH={"Gênesis":"GENESESI","Êxodo":"EZODU","Levítico":"LEVITIKU","Números":"NUMERU","Deuteronómio":"DEUTERONOMYO","Josué":"YOSWA","Juízes":"ATONGI","Rute":"RUTI","1 Samuel":"1 SAMWELI","2 Samuel":"2 SAMWELI","1 Reis":"1 MAPFUMU","2 Reis":"2 MAPFUMU","1 Crónicas":"1 MBIRI","2 Crónicas":"2 MBIRI","Esdras":"ESDRA","Neemias":"NEHEMIYA","Ester":"ESTERI","Jó":"YOBI","Salmos":"MASALIMO","Provérbios":"MISANGANI","Eclesiastes":"EKLEZIAXTI","Cânticos":"NYIMBO YA ZONSE","Isaías":"IZAIYA","Jeremias":"JEREMIYA","Lamentações":"MALIRO","Ezequiel":"EZEKIYELI","Daniel":"DANYELI","Oseias":"OZEYA","Joel":"YOWELI","Amós":"AMOSI","Obadias":"OBADIYA","Jonas":"YONA","Miqueias":"MIKEYA","Naum":"NAUMI","Habacuque":"HABAKUKI","Sofonias":"SOFONIYA","Ageu":"AJEWU","Zacarias":"ZAKARIYA","Malaquias":"MALAKIYA","Mateus":"MATEWU","Marcos":"MARKU","Lucas":"LUKA","João":"JUWAU","Atos":"MACITIRO","Romanos":"AROMA","1 Coríntios":"1 AKORINTO","2 Coríntios":"2 AKORINTO","Gálatas":"AGALATIYA","Efésios":"AEFEZO","Filipenses":"AFILIPI","Colossenses":"AKOLOSI","1 Tessalonicenses":"1 ATESALONIKA","2 Tessalonicenses":"2 ATESALONIKA","1 Timóteo":"1 TIMOTI","2 Timóteo":"2 TIMOTI","Tito":"TITU","Filemom":"FILEMONI","Hebreus":"AHEBERE","Tiago":"TIYAGO","1 Pedro":"1 PEDRU","2 Pedro":"2 PEDRU","1 João":"1 JUWAU","2 João":"2 JUWAU","3 João":"3 JUWAU","Judas":"YUDA","Apocalipse":"APOKALIPSI"};
function nomeExibir(n){return versaoAtual==="SEH"&&nomesSEH[n]?nomesSEH[n]:n;}
let mapaLivros={"Gênesis":"GENESIS","Êxodo":"EXODO","Levítico":"LEVITICO","Números":"NUMEROS","Deuteronómio":"DEUTERONOMIO","Josué":"JOSUE","Juízes":"JUIZES","Rute":"RUTE","1 Samuel":"PRIMEIRO_SAMUEL","2 Samuel":"SEGUNDO_SAMUEL","1 Reis":"PRIMEIRO_REIS","2 Reis":"SEGUNDO_REIS","1 Crónicas":"PRIMEIRO_CRONICAS","2 Crónicas":"SEGUNDO_CRONICAS","Esdras":"ESDRAS","Neemias":"NEEMIAS","Ester":"ESTER","Jó":"JO","Salmos":"SALMOS","Provérbios":"PROVERBIOS","Eclesiastes":"ECLESIASTES","Cânticos":"CANTICOS","Isaías":"ISAIAS","Jeremias":"JEREMIAS","Lamentações":"LAMENTACOES","Ezequiel":"EZEQUIEL","Daniel":"DANIEL","Oseias":"OSEIAS","Joel":"JOEL","Amós":"AMOS","Obadias":"OBADIAS","Jonas":"JONAS","Miqueias":"MIQUEIAS","Naum":"NAUM","Habacuque":"HABACUQUE","Sofonias":"SOFONIAS","Ageu":"AGEU","Zacarias":"ZACARIAS","Malaquias":"MALAQUIAS","Mateus":"MATEUS","Marcos":"MARCOS","Lucas":"LUCAS","João":"JOAO","Atos":"ATOS","Romanos":"ROMANOS","1 Coríntios":"PRIMEIRO_CORINTIOS","2 Coríntios":"SEGUNDO_CORINTIOS","Gálatas":"GALATAS","Efésios":"EFESIOS","Filipenses":"FILIPENSES","Colossenses":"COLOSSENSES","1 Tessalonicenses":"PRIMEIRO_TESSALONICENSES","2 Tessalonicenses":"SEGUNDO_TESSALONICENSES","1 Timóteo":"PRIMEIRO_TIMOTEO","2 Timóteo":"SEGUNDO_TIMOTEO","Tito":"TITO","Filemom":"FILEMON","Hebreus":"HEBREUS","Tiago":"TIAGO","1 Pedro":"PRIMEIRO_PEDRO","2 Pedro":"SEGUNDO_PEDRO","1 João":"PRIMEIRO_JOAO","2 João":"SEGUNDO_JOAO","3 João":"TERCEIRO_JOAO","Judas":"JUDAS","Apocalipse":"APOCALIPSE"};
let capsPorLivro={"Gênesis":50,"Êxodo":40,"Levítico":27,"Números":36,"Deuteronómio":34,"Josué":24,"Juízes":21,"Rute":4,"1 Samuel":31,"2 Samuel":24,"1 Reis":22,"2 Reis":25,"1 Crónicas":29,"2 Crónicas":36,"Esdras":10,"Neemias":13,"Ester":10,"Jó":42,"Salmos":150,"Provérbios":31,"Eclesiastes":12,"Cânticos":8,"Isaías":66,"Jeremias":52,"Lamentações":5,"Ezequiel":48,"Daniel":12,"Oseias":14,"Joel":3,"Amós":9,"Obadias":1,"Jonas":4,"Miqueias":7,"Naum":3,"Habacuque":3,"Sofonias":3,"Ageu":2,"Zacarias":14,"Malaquias":4,"Mateus":28,"Marcos":16,"Lucas":24,"João":21,"Atos":28,"Romanos":16,"1 Coríntios":16,"2 Coríntios":13,"Gálatas":6,"Efésios":6,"Filipenses":4,"Colossenses":4,"1 Tessalonicenses":5,"2 Tessalonicenses":3,"1 Timóteo":6,"2 Timóteo":4,"Tito":3,"Filemom":1,"Hebreus":13,"Tiago":5,"1 Pedro":5,"2 Pedro":3,"1 João":5,"2 João":1,"3 João":1,"Judas":1,"Apocalipse":22};
function pegarGlobal(n){try{return eval(n);}catch(e){return null;}}
function getLivro(nome){let b=mapaLivros[nome];if(!b)return null;let d=pegarGlobal(versaoAtual==="SEH"?b+"_SEH":b);if(!d)return null;if(d.capitulos)return d;let caps={};for(let k in d){if(!isNaN(k)){let it=d[k];caps[k]=Array.isArray(it)?{versos:it,cabecalhos:[]}:{versos:it.versos||[],cabecalhos:it.cabecalhos||[]};}}return{nome:d.nome||nome,prefacio:d.prefacio||"",capitulos:caps};}
function getVersos(nome,cap){let l=getLivro(nome);return l&&l.capitulos&&l.capitulos[cap]?l.capitulos[cap].versos||null:null;}
let hinario=[];try{let bruto=pegarGlobal("HINARIO_DATA")||pegarGlobal("HINARIO")||pegarGlobal("HARPA_DATA")||pegarGlobal("HARPA")||pegarGlobal("HINOS")||[];if(Array.isArray(bruto))hinario=bruto.map((h,i)=>({n:h.numero||h.n||h.id||i+1,t:h.titulo||h.t||h.nome,l:h.letra||h.l||h.texto||""}));}catch(e){hinario=[];}
if(!hinario.length)hinario=[{n:1,t:"DOCE CARRUAGEM",l:"Além do Jordão está o meu Lar\nVem, logo, me buscar\nAli, com os Anjos, quero morar\nVem me levar ao Lar\n\nRefrão\nVem, logo, doce Carruagem\nVem me levar ao Lar"}];
let harpa=hinario,audioTocandoTrecho=null;
function pararAudiosTrecho(){document.querySelectorAll("audio[id^='audio_']").forEach(a=>{try{a.pause();}catch(e){}});audioTocandoTrecho=null;}
function formatarTempoGeral(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+":"+((s%60)<10?"0":"")+(s%60);}
function botoesVersao(pequeno){let p=pequeno?"8px 12px":"10px 24px",f=pequeno?"12px":"16px";return `<div style="display:flex;border-radius:10px;overflow:hidden"><button onclick="trocarVersao('POR')" style="padding:${p};border:0;font-size:${f};font-weight:bold;background:${versaoAtual==='POR'?'#4caf00':'#555'};color:${versaoAtual==='POR'?'#062b00':'#ddd'}">POR</button><button onclick="trocarVersao('SEH')" style="padding:${p};border:0;font-size:${f};font-weight:bold;background:${versaoAtual==='SEH'?'#4caf00':'#555'};color:${versaoAtual==='SEH'?'#062b00':'#ddd'}">SEH</button></div>`;}
function mostrar(html,tit){if(!hinario.some(x=>x.t===tit))esconderPlayerHino();pararAudiosTrecho();let voltarBtn=historico.length?`<button onclick="voltar()" style="padding:10px 16px;border:0;border-radius:10px;background:#e8e8e8;font-weight:bold">◀ Voltar</button>`:`<span></span>`;let ehCap=/\d+$/.test(tit)&&tit!=="BÍBLIA";let topo=(historico.length||ehCap)?`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">${voltarBtn}${ehCap?botoesVersao(true):""}</div>`:"";tela.innerHTML=topo+html+`<div style="height:6.5cm"></div>`;titulo.innerText=tit;window.scrollTo(0,0);}
function ir(fn){historico.push(fn);fn();}
function voltar(){if(historico.length<=1){historico=[];inicio();return;}historico.pop();let f=historico.pop();if(f)ir(f);else inicio();}
function setAba(aba){let nav=document.getElementById("bottomNav");if(nav)nav.style.display="flex";document.querySelectorAll("#bottomNav button").forEach(b=>b.classList.remove("ativo"));let id={biblia:"abaBiblia",harpa:"abaHarpa",branham:"abaBranham",quizzes:"abaQuizzes"}[aba];let b=document.getElementById(id);if(b)b.classList.add("ativo");historico=[];if(aba==="biblia")menuBiblia();if(aba==="harpa"){historico=[()=>menuHarpa()];menuHarpa();}if(aba==="branham")telaBranham();if(aba==="quizzes")menuQuizzes();}
function inicio(){let nav=document.getElementById("bottomNav");if(nav)nav.style.display="flex";setAba("biblia");}
// MENU PRINCIPAL
function menuBiblia(){let s=versaoAtual==="SEH";mostrar(`<div style="display:flex;justify-content:space-between;align-items:center"><h3>${s?"Bíblia CiSena":"Bíblia ACF"}</h3>${botaoRetomar(s)}</div>
<label>${s?"Phangano":"Testamento"}</label>
<select id="selTestamento" onchange="mudarTestamento()" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px"><option value="Todos">${s?"Wonse":"Todos"}</option><option value="Antigo">${s?"PHANGANO YA KALE":"Antigo"}</option><option value="Novo">${s?"PHANGANO ITSWA":"Novo"}</option></select>
<label>${s?"Bukhu":"Livro"}</label>
<select id="selLivro" onchange="pesqBiblia(document.getElementById('pesqTexto').value)" style="width:100%;padding:12px;border-radius:10px;font-size:16px;margin-bottom:10px"></select>
<input id="pesqTexto" placeholder="🔍 Pesquisar..." oninput="pesqBiblia(this.value)" style="margin-bottom:16px"><div id="resPesq"></div>
<div class="card" onclick="ir(()=>listaLivros('Antigo'))"><b>📖 ${s?"PHANGANO YA KALE":"ANTIGO TESTAMENTO"}</b><br><span>${s?"Mabukhu 39 – Genesesi mpaka Malakiya":"39 livros - Génesis a Malaquias"}</span></div>
<div class="card" onclick="ir(()=>listaLivros('Novo'))"><b>📖 ${s?"PHANGANO ITSWA":"NOVO TESTAMENTO"}</b><br><span>${s?"Mabukhu 27 – Matewu mpaka Apokalipsi":"27 livros - Mateus a Apocalipse"}</span></div>
<div style="display:flex;gap:10px;margin:14px 0 10px 0"><button onclick="ir(()=>menuFavoritos())" style="flex:1;padding:14px;border:0;border-radius:12px;background:#0f5c4d;color:#2ee6c8;font-size:18px;font-weight:bold">★ Favoritos</button><button onclick="ir(()=>menuPaoDiario())" style="flex:1;padding:14px;border:0;border-radius:12px;background:#5d2f0e;color:#ff8c42;font-size:18px;font-weight:bold">🍞 Pão Diário</button></div>
<div style="display:flex;justify-content:center;margin-top:26px">${botoesVersao(false)}</div>
<div style="text-align:center;font-size:11px;color:#666;margin-top:4px">VERSÕES</div>
<div style="text-align:center;margin-top:36px"><button onclick="ir(()=>menuNovidades())" style="width:80%;padding:14px;border:0;border-radius:12px;background:#0a6b1e;color:#39ff5a;font-size:19px;font-weight:bold">Filtrar Novidades</button></div>`,"BÍBLIA");
document.getElementById("selTestamento").value=testamentoAtual;preencherLivrosMenu();}
function botaoRetomar(s){let d=localStorage.getItem("ultimaLeitura");if(!d)return "";return `<button onclick="retomarLeitura()" style="padding:10px 14px;border:2px solid #4caf00;border-radius:12px;background:#eaffea;color:#0a6b1e;font-weight:bold;font-size:15px">📖 ${s?"Bwerera pakhoka":"Retomar leitura"}</button>`;}
function retomarLeitura(){let d=JSON.parse(localStorage.getItem("ultimaLeitura")||"null");if(!d)return;versaoAtual=d.versao;localStorage.setItem("versaoAtual",versaoAtual);ir(()=>mostraCapitulo(d.livro,d.cap));}
function preencherLivrosMenu(){let sel=document.getElementById("selLivro");if(!sel)return;let lista=testamentoAtual==="Antigo"?livrosAntigo:testamentoAtual==="Novo"?livrosNovo:[...livrosAntigo,...livrosNovo];sel.innerHTML=`<option value="Todos">${versaoAtual==="SEH"?"Wonse":"Todos"}</option>`+lista.map(l=>`<option value="${l}">${nomeExibir(l)}</option>`).join("");}
function mudarTestamento(){testamentoAtual=document.getElementById("selTestamento").value;preencherLivrosMenu();let c=document.getElementById("pesqTexto");if(c)pesqBiblia(c.value);}
function pesqBiblia(v){let el=document.getElementById("resPesq");if(!el)return;if(!v||v.length<3){el.innerHTML="";return;}let sl=document.getElementById("selLivro"),esc=sl?sl.value:"Todos";let nomes=esc!=="Todos"?[esc]:testamentoAtual==="Antigo"?livrosAntigo:testamentoAtual==="Novo"?livrosNovo:[...livrosAntigo,...livrosNovo];let ach=[];nomes.forEach(nome=>{let l=getLivro(nome);if(!l)return;for(let c in l.capitulos){(l.capitulos[c].versos||[]).forEach((verso,i)=>{let txt=String(verso||"");if(txt.toLowerCase().includes(v.toLowerCase()))ach.push(`<div class="card" onclick="ir(()=>mostraCapitulo('${nome}',${c}))"><b>${nomeExibir(nome)} ${c}:${i+1}</b><br>${txt}</div>`);});}});el.innerHTML=ach.length?ach.join(""):"<p>Nenhum resultado.</p>";}
function cartaoLivroSEH(l){return `<div onclick="ir(()=>listaCapitulos('${l}'))" style="background:#fff;border:1px solid #e3e3e3;border-top:5px solid #0f3d2e;border-radius:14px;padding:16px 10px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.08);cursor:pointer"><div style="font-size:24px">📖</div><b style="font-size:14px;color:#0f3d2e">${nomeExibir(l)}</b><div style="font-size:12px;color:#777">${getLivro(l)?"✅":"⏳"} ${capsPorLivro[l]} cap.</div></div>`;}
function listaLivros(tipo){let lista=tipo==="Antigo"?livrosAntigo:livrosNovo;let h=lista.map(l=>`<div class="card" onclick="ir(()=>listaCapitulos('${l}'))"><b>${getLivro(l)?"✅":"⏳"} ${nomeExibir(l)}</b></div>`).join("");mostrar(h,versaoAtual==="SEH"?(tipo==="Antigo"?"PHANGANO YA KALE":"PHANGANO ITSWA"):(tipo==="Antigo"?"ANTIGO TESTAMENTO":"NOVO TESTAMENTO"));}
function listaCapitulos(livro){let l=getLivro(livro);if(!l){mostrar(`<p>O livro de ${nomeExibir(livro)} ainda está a ser digitado. Volta em breve.</p>`,nomeExibir(livro));return;}let h=`<p>${l.prefacio||""}</p><p>Escolhe o capítulo:</p>`;let total=Object.keys(l.capitulos).length;for(let i=1;i<=Math.max(total,1);i++)if(l.capitulos[i])h+=`<span class="cap" onclick="ir(()=>mostraCapitulo('${livro}',${i}))">${i}</span>`;if(!total)h+="<p>Ainda sem capítulos.</p>";mostrar(h,nomeExibir(livro).toUpperCase());}
// LEITURA
let cores=["#FFEB3B","#A5D6A7","#90CAF9","#F48FB1","#FFCC80","#CE93D8","#EF9A9A","#CFD8DC","#BCAAA4","#E6EE9C"];
let marcacoes=JSON.parse(localStorage.getItem("marcacoes")||"{}"),favoritos=JSON.parse(localStorage.getItem("favoritos")||"[]");
let configLeitura=JSON.parse(localStorage.getItem("configLeitura")||'{"fonte":"Arial","tamanho":20,"dark":false,"corTexto":"#000000","corFundo":"#ffffff"}');
let fontes=["Arial","Georgia","Times New Roman","Verdana","Courier New","Tahoma","Trebuchet MS","Palatino","Comic Sans MS","Impact"];
let coresTexto=["#000000","#0f3d2e","#1a237e","#4a148c","#b71c1c","#e65100","#33691e","#5d4037","#37474f","#6a1b9a"],coresFundo=["#ffffff","#fdf6e9","#fff9c4","#e8f5e9","#e3f2fd"];
function salvarConfig(){localStorage.setItem("configLeitura",JSON.stringify(configLeitura));}
function mudarFonte(f){configLeitura.fonte=f;salvarConfig();mostrarUmVersiculo();}
function mudarTamanho(v){configLeitura.tamanho=parseInt(v);salvarConfig();mostrarUmVersiculo();}
function mudarCorTexto(c){configLeitura.corTexto=c;salvarConfig();mostrarUmVersiculo();}
function mudarCorFundo(c){configLeitura.corFundo=c;salvarConfig();mostrarUmVersiculo();}
function toggleDark(){configLeitura.dark=!configLeitura.dark;document.body.classList.toggle("dark",configLeitura.dark);salvarConfig();mostrarUmVersiculo();}
function  painelOpcoes ( ) { return  `<div class="painel-opcoes"><b>⚙️ Opções</b><br><small>Fonte:</small><br> ${ fontes.map( x => `<button onclick="mudarFonte(' ${ x } ')" style="font-family: ${ x } "> ${ x } </button>` ) . join ( "" ) } <br><small>Tamanho: ${ configLeitura . tamanho } px</small><br><input type="range" min="14" max="30" value=" ${ configLeitura . tamanho } " oninput="mudarTamanho(this.value)" style="width:100%"><br><small>Cor do texto:</small><br> ${ coresTexto . map ( c => `<button onclick="mudarCorTexto(' ${ c } ')" style="background: ${ c } ;width:30px;height:30px"></button>` ) . join ( "" ) } <br><small>Cor do fundo:</small><br> ${ coresFundo . map ( c => `<button onclick="mudarCorFundo(' ${ c } ')" style="background: ${ c } ;width:30px;height:30px"></button>` ) . join ( "" ) } <br><button onclick="toggleDark()">🌙 Escuro / ☀️ Claro</button></div>` ; }
function togglePainelOpcoes(){let p=document.getElementById("painelOpcoes");if(p)p.style.display=(p.style.display==="none"||p.style.display==="")?"block":"none";}
function mostraCapitulo(livro,n){livroAtual=livro;capAtual=n;let versos=getVersos(livro,n);if(!versos){mostrar(`<p>O capítulo ${nomeExibir(livro)} ${n} em ${versaoAtual==="SEH"?"CiSena":"Português"} ...ainda está sendo digitado.</p>`,`${nomeExibir(livro)} ${n}`);return;}versosAtual=versos;if(!versoAtual||versoAtual>versos.length)versoAtual=1;let l=getLivro(livro),mapaCab={},listaCab=(l.capitulos[n]&&l.capitulos[n].cabecalhos)||[];listaCab.forEach((c,idx)=>{let t=c.titulo||c.texto||c.nome||c;let pos=parseInt(c.verso||c.versiculo||c.inicio||c.de||c.pos||c.num||c.verse);if(!pos||isNaN(pos)){pos=Math.floor(idx*versos.length/listaCab.length)+1;if(livro==="Apocalipse"&&n===19&&idx===1)pos=11;}mapaCab[pos]=t;});let estilo=`font-family:${configLeitura.fonte};font-size:${configLeitura.tamanho}px;color:${configLeitura.corTexto};background:${configLeitura.corFundo}`;let corpo=versos.map((v,i)=>`${mapaCab[i+1]?`<h3 style="margin:18px 0 8px 0;color:#0f3d2e">${mapaCab[i+1]}</h3>`:""}<p onclick="ir(()=>mostrarUmVersiculo(${i+1}))" style="cursor:pointer"><b>${i+1}.</b> ${v}</p>`).join("");mostrar(`<h2>${nomeExibir(livro)} ${n}</h2><div style="display:flex;gap:10px;margin-bottom:12px"><button onclick="mostrarUmVersiculo(1)" style="flex:1;padding:14px;border:0;border-radius:12px;background:#0f3d2e;color:white;font-size:20px">👁️</button><button onclick="togglePainelOpcoes()" style="flex:1;padding:14px;border:0;border-radius:12px;background:#e8e8e8;color:#0f3d2e;font-size:20px">⚙️</button></div><div id="painelOpcoes" style="display:none">${painelOpcoes()}</div><div class="zoom-text" style="${estilo};padding:6px;border-radius:10px">${corpo}</div>`,`${nomeExibir(livro)} ${n}`);}
function chaveVersiculo(){return `${nomeExibir(livroAtual)} ${capAtual}:${versoAtual}`;}
function mostrarUmVersiculo(num){if(num)versoAtual=num;let texto=versosAtual[versoAtual-1]||"",chave=chaveVersiculo(),cor=marcacoes[chave]||"#ffffff";let estilo=`font-family:${configLeitura.fonte};font-size:${configLeitura.tamanho+6}px;color:${configLeitura.corTexto};background:${cor==="#ffffff"?configLeitura.corFundo:cor}`;mostrar(`<div style="display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;min-height:70vh"><div class="zoom-text" style="${estilo};line-height:1.6;padding:20px;border-radius:12px"><b>${chave}</b><br><br>${texto}</div><div style="margin-top:15px">${cores.map(c=>`<span onclick="marcarVersiculo('${c}')" style="display:inline-block;width:30px;height:30px;border-radius:50%;background:${c};margin:3px;border:2px solid ${cor===c?'#000':'#ccc'};cursor:pointer"></span>`).join("")}</div><div style="display:flex;gap:10px;margin-top:15px;flex-wrap:wrap;justify-content:center"><button onclick="copiarVersiculo()" style="padding:12px 16px;font-size:16px;border-radius:10px">📋 Copiar</button><button onclick="partilharVersiculo()" style="padding:12px 16px;font-size:16px;border-radius:10px">↗ Partilhar</button><button onclick="alternarFavorito()" style="padding:12px 16px;font-size:16px;border-radius:10px">${favoritos.includes(chave)?"★":"☆"} Favorito</button></div><div style="display:flex;justify-content:space-between;width:100%;margin-top:20px"><button onclick="versoAnterior()" style="padding:14px 20px;font-size:18px;border-radius:10px">◀ ANTERIOR</button><span style="font-size:16px;padding-top:14px">${versoAtual} / ${versosAtual.length}</span><button onclick="versoProximo()" style="padding:14px 20px;font-size:18px;border-radius:10px">PRÓXIMO ▶</button></div><button onclick="sairZoom()" style="margin-top:15px;padding:10px 16px">✕ Sair</button></div>`,chave);}
function copiarVersiculo(){navigator.clipboard.writeText(chaveVersiculo()+" - "+(versosAtual[versoAtual-1]||"")).then(()=>alert("Copiado!"));}
function partilharVersiculo(){let t=chaveVersiculo()+" - "+(versosAtual[versoAtual-1]||"");if(navigator.share)navigator.share({text:t});else navigator.clipboard.writeText(t).then(()=>alert("Copiado para partilhar!"));}
function marcarVersiculo(cor){let c=chaveVersiculo();if(marcacoes[c]===cor)delete marcacoes[c];else marcacoes[c]=cor;localStorage.setItem("marcacoes",JSON.stringify(marcacoes));mostrarUmVersiculo();}
function alternarFavorito(){let c=chaveVersiculo();favoritos=favoritos.includes(c)?favoritos.filter(f=>f!==c):[...favoritos,c];localStorage.setItem("favoritos",JSON.stringify(favoritos));mostrarUmVersiculo();}
function versoProximo(){if(versoAtual<versosAtual.length){versoAtual++;mostrarUmVersiculo();}}
function versoAnterior(){if(versoAtual>1){versoAtual--;mostrarUmVersiculo();}}
function sairZoom(){mostraCapitulo(livroAtual,capAtual);}
function menuFavoritos(){mostrar(favoritos.length?favoritos.map(f=>`<div class="card"><b>${f}</b></div>`).join(""):"<p>Ainda não tens favoritos.</p>","FAVORITOS");}
// PÃO DIÁRIO E NOVIDADES
let paoDiarioLista=[{ref:"Salmos 118:24",texto:"Este é o dia que fez o Senhor; regozijemo-nos, e alegremo-nos nele.",refSEH:"MASALIMO 118:24",textoSEH:"Lero ndi ntsiku idacita MBUYA; mbatikomerweni, na kutsangalalamo."},{ref:"Josué 1:9",texto:"Esforça-te, e tem bom ânimo; não pasmes, nem te espantes, porque o Senhor teu Deus é contigo.",refSEH:"YOSWA 1:9",textoSEH:"Khala wamphamvu, mbauwangitsira; leka kugopa, leka kudzuma, thangwi MBUYA Mulungu wako ali na iwe."},{ref:"Filipenses 4:13",texto:"Posso todas as coisas em Cristo que me fortalece.",refSEH:"AFILIPI 4:13",textoSEH:"Ndinakodza pyonse-ene mwa Khristu anandipasa mphamvu."},{ref:"Isaías 41:10",texto:"Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus.",refSEH:"IZAIYA 41:10",textoSEH:"Leka kugopa, thangwi Ine ndili na iwe; leka kudzuma, thangwi Ine ndine Mulungu wako."},{ref:"Salmos 23:1",texto:"O Senhor é o meu pastor, nada me faltará.",refSEH:"MASALIMO 23:1",textoSEH:"MBUYA ndi N'kumbidzi wanga, nkhabe cinasowa ine."},{ref:"Provérbios 3:5",texto:"Confia no Senhor de todo o teu coração, e não te estribes no teu próprio entendimento.",refSEH:"MISANGANI 3:5",textoSEH:"Khulupira MBUYA na mtima wako wonsene, leka kunyindira nzeru zako wekha."},{ref:"João 14:6",texto:"Eu sou o caminho, e a verdade e a vida.",refSEH:"JUWAU 14:6",textoSEH:"Ine ndine njira, na undimomwene, na moyo."}];
function menuPaoDiario(){let h=new Date(),dia=Math.floor((h-new Date(h.getFullYear(),0,0))/86400000),p=paoDiarioLista[dia%paoDiarioLista.length],seh=versaoAtual==="SEH";mostrar(`<div class="card" style="text-align:center;padding:24px"><div style="font-size:40px">🍞</div><h3>${seh?"Nkate wa Lero":"Pão Diário"}</h3><div class="zoom-text" style="font-size:20px;line-height:1.6">${seh&&p.textoSEH?p.textoSEH:p.texto}</div><p><b>${seh&&p.refSEH?p.refSEH:p.ref}</b></p></div>`,seh?"NKATE WA LERO":"PÃO DIÁRIO");}
// NOVIDADES AUTOMÁTICAS
function hashNovidade(txt){let h=0;for(let i=0;i<txt.length;i++){h=((h<<5)-h+txt.charCodeAt(i))|0;}return ""+h;}
function catalogoNovidades(){
  let itens=[];
  (pegarGlobal("TEMAS_BRANHAM")||[]).forEach(t=>{
    itens.push({chave:"tema:"+t.id,titulo:t.titulo,hash:hashNovidade(JSON.stringify(t))});
  });
  return itens;
}
function calcularNovidades(){
  let catalogo=catalogoNovidades();
  let foto={};catalogo.forEach(i=>foto[i.chave]=i.hash);
  let hashCatalogo=hashNovidade(JSON.stringify(foto));
  let fotoAntiga=null;
  try{fotoAntiga=JSON.parse(localStorage.getItem("fotoConteudo")||"null");}catch(e){}
  if(!fotoAntiga){
    // primeira vez: guarda a fotografia, não marca tudo como novo
    localStorage.setItem("fotoConteudo",JSON.stringify(foto));
    localStorage.setItem("hashCatalogo",hashCatalogo);
    localStorage.setItem("novidadesAtuais","[]");
    return [];
  }
  if(localStorage.getItem("hashCatalogo")===hashCatalogo){
    // nada mudou desde a última atualização: mostra as novidades guardadas
    try{return JSON.parse(localStorage.getItem("novidadesAtuais")||"[]");}catch(e){return [];}
  }
  // houve atualização: compara e fica só o que é novo ou foi corrigido
  let novas=catalogo.filter(i=>fotoAntiga[i.chave]!==i.hash).map(i=>i.chave);
  localStorage.setItem("fotoConteudo",JSON.stringify(foto));
  localStorage.setItem("hashCatalogo",hashCatalogo);
  localStorage.setItem("novidadesAtuais",JSON.stringify(novas));
  return novas;
}
function menuNovidades(){
  let chaves=calcularNovidades();
  let temas=pegarGlobal("TEMAS_BRANHAM")||[];
  let novos=chaves.filter(c=>c.indexOf("tema:")===0)
    .map(c=>temas.find(t=>"tema:"+t.id===c)).filter(Boolean);
  mostrar(novos.length?novos.map(t=>`<div class="card" onclick="ir(()=>abrirTemaBranham('${t.id}'))" style="font-weight:bold;font-size:17px">🆕 ${t.titulo} <span style="float:right;color:#0f3d2e">›</span></div>`).join(""):"<p>Sem novidades nesta atualização.</p>","NOVIDADES");
}
function catalogoNovidades(){
  let itens=[];
  (pegarGlobal("TEMAS_BRANHAM")||[]).forEach(t=>{
    itens.push({chave:"tema:"+t.id,hash:hashNovidade(JSON.stringify(t))});
  });
  hinario.forEach(h=>{
    itens.push({chave:"hino:"+h.n,hash:hashNovidade(JSON.stringify(h))});
  });
  [...livrosAntigo,...livrosNovo].forEach(nome=>{
    ["POR","SEH"].forEach(v=>{
      let d=pegarGlobal(v==="SEH"?mapaLivros[nome]+"_SEH":mapaLivros[nome]);
      if(!d)return;
      let caps=d.capitulos||d;
      for(let c in caps){
        if(isNaN(c))continue;
        itens.push({chave:"cap:"+v+":"+nome+":"+c,hash:hashNovidade(JSON.stringify(caps[c]))});
      }
    });
  });
  return itens;
}
function abrirNovidadeCapitulo(v,livro,cap){
  versaoAtual=v;localStorage.setItem("versaoAtual",v);
  ir(()=>mostraCapitulo(livro,cap));
}
function menuNovidades(){
  let chaves=calcularNovidades();
  let temas=pegarGlobal("TEMAS_BRANHAM")||[];
  let cartoes=chaves.map(c=>{
    if(c.indexOf("tema:")===0){
      let t=temas.find(x=>"tema:"+x.id===c);
      return t?`<div class="card" onclick="ir(()=>abrirTemaBranham('${t.id}'))" style="font-weight:bold;font-size:17px">🆕 ${t.titulo} <span style="float:right;color:#0f3d2e">›</span></div>`:"";
    }
    if(c.indexOf("hino:")===0){
      let h=hinario.find(x=>"hino:"+x.n===c);
      return h?`<div class="card" onclick="ir(()=>mostrarLetraHino(${h.n}))" style="font-weight:bold;font-size:17px">🆕 🎵 ${h.t} <span style="float:right;color:#0f3d2e">›</span></div>`:"";
    }
    if(c.indexOf("cap:")===0){
      let p=c.split(":"),v=p[1],cap=p[p.length-1],livro=p.slice(2,-1).join(":");
      let nome=v==="SEH"&&nomesSEH[livro]?nomesSEH[livro]:livro;
      return `<div class="card" onclick="abrirNovidadeCapitulo('${v}','${livro}',${cap})" style="font-weight:bold;font-size:17px">🆕 📖 ${nome} ${cap} <span style="color:#777;font-size:13px">(${v})</span> <span style="float:right;color:#0f3d2e">›</span></div>`;
    }
    return "";
  }).join("");
  mostrar(cartoes||"<p>Sem novidades nesta atualização.</p>","NOVIDADES");
}



function mostrarPerguntaQuiz(){if(quizAtual>=quizLista.length){mostrar(`<div class="card" style="text-align:center;padding:24px"><div style="font-size:40px">🏆</div><h3>Fim do Quiz</h3><p>Acertaste <b>${quizPontos}</b> de <b>${quizLista.length}</b></p><button onclick="menuQuizzes()" style="padding:12px 22px;border:0;border-radius:10px;background:#0f3d2e;color:#fff;font-weight:bold">Jogar outra vez</button></div>`,"QUIZZES");return;}let q=quizLista[quizAtual];mostrar(`<p>Pergunta ${quizAtual+1} de ${quizLista.length}</p><h3>${q.p}</h3>`+q.o.map((op,i)=>`<button onclick="responderQuiz(${i})" style="display:block;width:100%;padding:14px;margin:8px 0;border:0;border-radius:10px;background:#e8e8e8;font-size:16px">${op}</button>`).join(""),"QUIZZES");}
function responderQuiz(i){if(i===quizLista[quizAtual].c)quizPontos++;quizAtual++;mostrarPerguntaQuiz();}
// LEGENDAGEM
let TEMPOS_TRECHO={},MARCACAO={};
function renderTextoLegendado(tr,audioId){TEMPOS_TRECHO[audioId]=tr.tempos||[];let pars=tr.texto.split(/\n\s*\n/);let html=pars.map((par,idx)=>`<span class="frase_${audioId}" onclick="saltarFrase('${audioId}',${idx})" style="cursor:pointer;border-radius:4px;padding:1px 2px;transition:background .3s">${par.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\n/g,"<br>")}</span>`).join("<br><br>");if(tr.audio&&!tr.tempos)html+=`<div style="margin-top:12px;display:flex;gap:8px"><button onclick="iniciarMarcacao('${audioId}')" style="flex:1;padding:10px;border:0;border-radius:10px;background:#0f3d2e;color:#fff;font-weight:bold">⏱ Iniciar marcação</button><button onclick="marcarFrase('${audioId}')" style="flex:1;padding:10px;border:0;border-radius:10px;background:#d4a017;color:#000;font-weight:bold">Marcar parágrafo</button></div>`;return html;}
function saltarFrase(id,idx){let t=TEMPOS_TRECHO[id]||[],a=document.getElementById(id);if(!a||t[idx]==null)return;a.currentTime=t[idx];a.play();}
function pintarFraseAtual(id){let t=TEMPOS_TRECHO[id]||[],a=document.getElementById(id);if(!a||!t.length)return;let atual=-1;t.forEach((x,i)=>{if(a.currentTime>=x)atual=i;});let f=document.getElementsByClassName("frase_"+id);for(let i=0;i<f.length;i++)f[i].style.background=i===atual?"#fff3a3":"transparent";}
function iniciarMarcacao(id){MARCACAO[id]={tempos:[],idx:0};let a=document.getElementById(id);a.currentTime=0;a.play();alert("O áudio começou. Toca em Marcar parágrafo cada vez que o irmão Branham começar um parágrafo novo. O primeiro marca já.");}
function marcarFrase(id){let m=MARCACAO[id],a=document.getElementById(id);if(!m||!a){alert("Toca primeiro em Iniciar marcação");return;}m.tempos.push(Math.round(a.currentTime*10)/10);TEMPOS_TRECHO[id]=m.tempos;pintarFraseAtual(id);if(m.tempos.length>=document.getElementsByClassName("frase_"+id).length){a.pause();let txt="tempos: ["+m.tempos.join(", ")+"],";if(navigator.clipboard)navigator.clipboard.writeText(txt);prompt("Copia isto e cola no temas.js, depois da linha do audio:\n\n"+txt,txt);}}
// BRANHAM
let temaBranhamAberto=null;
function telaBranham(){esconderPlayerHino();pararAudiosTrecho();tela.innerHTML=`<div style="text-align:center;padding:10px 0 6px 0"><img src="branham.png" style="width:180px;border-radius:12px;"><h2 style="margin:10px 0 4px 0">William Marrion Branham</h2><p style="margin:0;color:#555">1909 - 1965<br>Um Mensageiro à Era da Igreja de Leodicéia (1906 - Rapto)</p></div><div style="background:#f7f7f7;border-radius:12px;padding:14px;margin:14px 0;font-size:15px;line-height:1.5">Aqui encontras o que o irmão Branham disse sobre vários temas, com trechos das mensagens e a referência de cada sermão. Toca num tema para ler.</div><div style="font-size:16px;font-weight:bold;margin:14px 0 8px 0">Escolha um tema</div><input id="pesquisaBranham" oninput="filtrarTemasBranham(this.value)" placeholder="Pesquise aqui..." style="margin-bottom:12px"><div style="text-align:center;font-size:20px;font-weight:bold;color:#0f3d2e;margin:6px 0 12px 0">O que o irmão Branham diz sobre...</div><div id="listaTemasBranham"></div><div style="height:6.5cm"></div>`;titulo.innerText="BRANHAM";listarTemasBranham("");}
function listarTemasBranham(filtro){let lista=(pegarGlobal("TEMAS_BRANHAM")||[]).filter(t=>t.titulo.toLowerCase().includes(filtro.toLowerCase()));let el=document.getElementById("listaTemasBranham");if(!el)return;el.innerHTML=lista.length?lista.map(t=>`<div class="card" onclick="abrirTemaBranham('${t.id}')" style="font-weight:bold;font-size:17px">${t.titulo} <span style="float:right;color:#0f3d2e">›</span></div>`).join(""):"<div style='text-align:center;color:#777;padding:20px'>Nenhum tema encontrado.</div>";}
function filtrarTemasBranham(v){listarTemasBranham(v);}
// ÁUDIO OFFLINE
function urlAudio(a){return a.replace(/^audios\/(trechos\/)?/,'https://castrinho-prog.github.io/Trechos/');}
function bdAudios(){return new Promise((ok,erro)=>{let r=indexedDB.open('audiosOffline',1);r.onupgradeneeded=()=>r.result.createObjectStore('audios');r.onsuccess=()=>ok(r.result);r.onerror=()=>erro(r.error);});}
async function guardarAudioOffline(url,blob){let bd=await bdAudios();return new Promise((ok,erro)=>{let tx=bd.transaction('audios','readwrite');tx.objectStore('audios').put(blob,url);tx.oncomplete=ok;tx.onerror=()=>erro(tx.error);});}
async function pegarAudioOffline(url){let bd=await bdAudios();return new Promise((ok,erro)=>{let p=bd.transaction('audios').objectStore('audios').get(url);p.onsuccess=()=>ok(p.result||null);p.onerror=()=>erro(p.error);});}
async function prepararAudioOffline(audioId,url){
  try{
    let blob=await pegarAudioOffline(url);
    let btn=document.getElementById('btnDl_'+audioId);
    if(blob){
      let a=document.getElementById(audioId);
a.src=URL.createObjectURL(blob);
a.load();
      if(btn)btn.innerText='✓ Offline';
    }
    }catch(e){alert('Erro ao procurar guardado: '+e.message);}
}
// OS 6 ENDEREÇOS: 3 no site, 3 no telemóvel (Music/BibliaAudios)
const SITE_TRECHOS='https://castrinho-prog.github.io/Trechos/';
const SITE_HINOS='https://castrinho-prog.github.io/Hinos/';
const SITE_CAPITULOS='https://castrinho-prog.github.io/Capitulos/';
const PASTA_TELEMOVEL='BibliaAudios';
// Trechos/x.opus -> Trechos_x.opus | Hinos/hino-x.opus -> Hinos_hino-x.opus | Capitulos/x.opus -> Capitulos_x.opus
function nomeFicheiroUrl(url){return url.replace(/^https?:\/\/[^/]+\//,'').replace(/\//g,'_');}
function blobParaBase64(blob){return new Promise((ok,erro)=>{let r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=erro;r.readAsDataURL(blob);});}
function pluginAudio(){return window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.AudioPublico;}
async function acharNoTelemovel(url){
  let AP=pluginAudio(); if(!AP) return null;
  await AP.pedirPermissao();
  let r=await AP.listar({pasta:PASTA_TELEMOVEL});
  let nome=nomeFicheiroUrl(url);
  let minimo=/\.json$/i.test(nome)?10:10000;
  return (r.ficheiros||[]).find(f=>f.nome===nome&&f.tamanho>=minimo)||null;
}
async function guardarNoTelemovel(url,blob){
  let AP=pluginAudio(); if(!AP) return false;
  try{
    await AP.pedirPermissao();
    await AP.guardar({pasta:PASTA_TELEMOVEL,nome:nomeFicheiroUrl(url),base64:await blobParaBase64(blob)});
    return true;
  }catch(e){alert('Não guardou: '+e.message);return false;}
}
async function pegarDoTelemovel(url){
  let AP=pluginAudio(); if(!AP) return null;
  try{
    let f=await acharNoTelemovel(url); if(!f) return null;
    let r=await AP.ler({uri:f.uri});
    let bin=atob(r.base64),bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    return new Blob([bytes],{type:/\.json$/i.test(url)?'application/json':'audio/ogg'});
  }catch(e){return null;}
}
async function uriNoTelemovel(url){
  let blob=await pegarDoTelemovel(url);
  return blob?URL.createObjectURL(blob):null;
}
// Legenda: telemóvel primeiro, site só se não estiver, e guarda depois de buscar
async function pegarJson(url){
  try{
    let blob=await pegarDoTelemovel(url);
    if(blob)return JSON.parse(await blob.text());
  }catch(e){}
  try{
    let r=await fetch(url,{cache:'no-store'});
    if(!r.ok)return null;
    let texto=await r.text();
    guardarNoTelemovel(url,new Blob([texto],{type:'application/json'}));
    return JSON.parse(texto);
  }catch(e){return null;}
}
async function uriNoTelemovel(url){
  let blob=await pegarDoTelemovel(url);
  return blob?URL.createObjectURL(blob):null;
}
let audioAtualMidia = null, ultimoEnvioMidia = 0;
function enviarNotificacao(a) {
  let AP = pluginAudio(); if (!AP || !a) return;
  registarBotoesMidia();
  AP.mostrarNotificacao({
    titulo: a.dataset.titulo || 'Bíblia & Hinário & Trechos',
    tipo: a.dataset.tipo || '',
    tocando: !a.paused,
    posicao: a.currentTime || 0,
    duracao: (isFinite(a.duration) ? a.duration : 0)
  });
}
function registarBotoesMidia() {
  let AP = pluginAudio(); if (!AP || AP._botoesMidia) return;
  AP._botoesMidia = 1;
  AP.addListener('botaoMidia', d => {
    let acao = String((d && (d.acao || d.action || d.tipo)) || '').toUpperCase();
    let a = audioAtualMidia || document.querySelector('audio[data-tipo]');
    if (!a) return;
    let tipo = a.dataset.tipo;
    if (acao.includes('PLAY') || acao.includes('PAUSE')) {
      if (tipo === 'Hino') togglePlayHino();
      else if (tipo === 'Trecho') tocarPararTrecho(a.id);
      else { let b = document.getElementById('btnCapPlay'); if (b) b.click(); }
    } else if (acao.includes('PROX') || acao.includes('NEXT') || acao.includes('ANT') || acao.includes('PREV')) {
      let dir = (acao.includes('PROX') || acao.includes('NEXT')) ? 1 : -1;
      if (tipo === 'Hino') {
        if (dir > 0) hinoSeguinte(); else hinoAnterior();
        setTimeout(() => { let h = document.getElementById('audioHino'); if (h && h.paused) togglePlayHino(); }, 300);
      } else if (tipo === 'Capítulo') {
        let b = document.getElementById(dir > 0 ? 'btnCapSeg' : 'btnCapAnt');
        if (b) b.click();
        setTimeout(() => { let c = document.getElementById('audioCap'); if (c && c.paused) { let p = document.getElementById('btnCapPlay'); if (p) p.click(); } }, 300);
      } else if (tipo === 'Trecho') {
        let lista = [...document.querySelectorAll('audio[data-tipo="Trecho"]')];
        let alvo = lista[lista.indexOf(a) + dir];
        if (alvo) tocarPararTrecho(alvo.id);
      }
    }
  });
}
document.addEventListener('play', e => { if (e.target.tagName === 'AUDIO') { audioAtualMidia = e.target; enviarNotificacao(e.target); } }, true);
document.addEventListener('pause', e => { if (e.target.tagName === 'AUDIO' && !e.target.ended) enviarNotificacao(e.target); }, true);
document.addEventListener('loadedmetadata', e => { if (e.target.tagName === 'AUDIO' && e.target === audioAtualMidia) enviarNotificacao(e.target); }, true);
document.addEventListener('seeked', e => { if (e.target.tagName === 'AUDIO' && e.target === audioAtualMidia) enviarNotificacao(e.target); }, true);
document.addEventListener('timeupdate', e => { if (e.target.tagName === 'AUDIO' && e.target === audioAtualMidia && Date.now() - ultimoEnvioMidia > 5000) { ultimoEnvioMidia = Date.now(); enviarNotificacao(e.target); } }, true);
document.addEventListener('ended', e => { let AP = pluginAudio(); if (AP && e.target.tagName === 'AUDIO') AP.esconderNotificacao(); }, true);

async function descarregarAudio(audioId, url) {
  let btn = document.getElementById('btnDl_' + audioId);
  let audio = document.getElementById(audioId);
  let urlJson = url.replace(/\.opus$/, '.json');
  try {
    let local = await uriNoTelemovel(url);
    if (local) {
      if (audio) audio.src = local;
      if (btn) { btn.innerText = '✓ No telemóvel'; btn.disabled = true; }
      pegarJson(urlJson);
      return;
    }
    let interno = await pegarAudioOffline(url);
    if (interno) {
      await guardarNoTelemovel(url, interno);
      if (audio) audio.src = URL.createObjectURL(interno);
      if (btn) { btn.innerText = '✓ No telemóvel'; btn.disabled = true; }
      pegarJson(urlJson);
      return;
    }
    if (btn) { btn.innerText = '⏳ A descarregar...'; btn.disabled = true; }
    let resp = await fetch(url);
    if (!resp.ok) throw new Error(resp.status);
    let blob = await resp.blob();
    if (blob.size < 10000) throw new Error('ficheiro demasiado pequeno (' + blob.size + ' B), nao foi guardado');
    let guardou = await guardarNoTelemovel(url, blob);
    if (!guardou) await guardarAudioOffline(url, blob);
    pegarJson(urlJson);
    if (audio) audio.src = URL.createObjectURL(blob);
    if (btn) { btn.innerText = guardou ? '✓ No telemóvel' : '✓ Offline'; btn.disabled = true; }
  } catch (e) {
    if (btn) { btn.innerText = '⬇ Descarregar'; btn.disabled = false; }
    alert('Erro: ' + e.message);
  }
}
function abrirTemaBranham(id){let tema=(pegarGlobal("TEMAS_BRANHAM")||[]).find(t=>t.id===id);if(!tema)return;temaBranhamAberto=id;esconderPlayerHino();pararAudiosTrecho();let html=`<div class="letra-topo"><button class="btn-voltar" onclick="telaBranham()">← Voltar</button></div><div style="font-size:22px;font-weight:bold;color:#0f3d2e;margin-bottom:16px">${tema.titulo}</div>`;tema.trechos.forEach((tr,j)=>{let audioId="audio_"+tema.id+"_"+j;html+=`<div style="background:#f7f7f7;border-radius:12px;padding:14px;margin-bottom:12px"><div class="zoom-text" style="font-size:16px;line-height:1.6">${renderTextoLegendado(tr,audioId)}</div>`;if(tr.audio)html+=`<div style="margin:14px 0 6px 0"><audio id="${audioId}" src="${urlAudio(tr.audio)}" preload="metadata" data-titulo="${tema.titulo}" data-tipo="Trecho" ontimeupdate="atualizarPlayerTrecho('${audioId}');pintarFraseAtual('${audioId}')" onloadedmetadata="atualizarPlayerTrecho('${audioId}')" onended="pararPlayerTrecho('${audioId}')"></audio><div style="display:flex;align-items:center;gap:10px"><input type="range" id="barra_${audioId}" value="0" min="0" max="100" step="0.1" onpointerdown="this.dataset.arrastando=1" onpointerup="delete this.dataset.arrastando" onchange="pularParaTrecho('${audioId}',this.value);delete this.dataset.arrastando" style="flex:1;accent-color:#0f3d2e;cursor:pointer"><span id="tempo_${audioId}" style="font-size:14px;color:#555;min-width:70px;text-align:right">0:00</span></div><div style="display:flex;justify-content:center;align-items:center;gap:14px;margin-top:10px"><button onclick="recuar10Trecho('${audioId}')" style="background:#e53935;color:#fff;border:0;border-radius:12px;padding:10px 18px;font-size:18px;font-weight:bold">-10</button><button id="btnPlay_${audioId}" onclick="tocarPararTrecho('${audioId}')" style="background:#a31621;color:#fff;border:0;width:64px;height:64px;border-radius:50%;font-size:26px;display:flex;align-items:center;justify-content:center">▶</button><button onclick="avancar10Trecho('${audioId}')" style="background:#e53935;color:#fff;border:0;border-radius:12px;padding:10px 18px;font-size:18px;font-weight:bold">+10</button><button id="btnDl_${audioId}" onclick="descarregarAudio('${audioId}','${urlAudio(tr.audio)}')" style="background:#0f3d2e;color:#fff;border:0;border-radius:12px;padding:10px 14px;font-size:14px;font-weight:bold">⬇ Descarregar</button></div></div>`;html+=`<hr style="border:0;border-top:1px solid #ddd;margin:12px 0"><div style="font-size:13px;color:#777;font-style:italic">${tr.referencia}</div></div>`;});if(tema.verTambem){html+=`<div style="font-size:16px;font-weight:bold;margin:20px 0 8px 0">Ver também:</div>`+tema.verTambem.map(v=>`<div style="background:#fff;border:1px solid #ddd;border-radius:12px;padding:12px;margin-bottom:8px;font-size:15px;line-height:1.5">${v}</div>`).join("");}tela.innerHTML=html+`<div style="height:6.5cm"></div>`;titulo.innerText="BRANHAM";tema.trechos.forEach((tr,j)=>{if(tr.audio)prepararAudioOffline("audio_"+tema.id+"_"+j,urlAudio(tr.audio));});window.scrollTo(0,0);}
async function tocarPararTrecho(id){
  let a=document.getElementById(id),btn=document.getElementById("btnPlay_"+id);
  if(!a)return;
  let ah=document.getElementById("audioHino");if(ah)ah.pause();
  if(audioTocandoTrecho&&audioTocandoTrecho!==a){audioTocandoTrecho.pause();let b=document.getElementById("btnPlay_"+audioTocandoTrecho.id);if(b)b.innerText="▶";}
  if(a.paused){
    // 1) procurar primeiro no dispositivo (cópia interna)
    if(a.src.startsWith("http")){
      try{
        let blob=await pegarDoTelemovel(a.src)||await pegarAudioOffline(a.src);
        if(blob){a.src=URL.createObjectURL(blob);a.load();}
      }catch(e){}
    }
    // 2) só depois tocar (interno se achou, link se não achou)
    a.play().catch(()=>{});
    audioTocandoTrecho=a;if(btn)btn.innerText="⏹";
  }else{a.pause();audioTocandoTrecho=null;if(btn)btn.innerText="▶";}
}
function pararPlayerTrecho(id){let btn=document.getElementById("btnPlay_"+id);if(btn)btn.innerText="▶";if(audioTocandoTrecho&&audioTocandoTrecho.id===id)audioTocandoTrecho=null;atualizarPlayerTrecho(id);}
function recuar10Trecho(id){let a=document.getElementById(id);if(a){a.currentTime=Math.max(0,a.currentTime-10);atualizarPlayerTrecho(id);}}
function avancar10Trecho(id){let a=document.getElementById(id);if(a){a.currentTime=Math.min(a.duration||0,a.currentTime+10);atualizarPlayerTrecho(id);}}
function pularParaTrecho(id,v){let a=document.getElementById(id);if(a&&a.duration){a.currentTime=(v/100)*a.duration;atualizarPlayerTrecho(id);}}
function atualizarPlayerTrecho(id){let a=document.getElementById(id),b=document.getElementById("barra_"+id),t=document.getElementById("tempo_"+id);if(!a||!b||!t||!a.duration)return;if(!b.dataset.arrastando)b.value=(a.currentTime/a.duration)*100;t.innerText=formatarTempoGeral(a.currentTime)+" / "+formatarTempoGeral(a.duration);}
// HINÁRIO
function menuHarpa(){mostrarListaHinos();}
function mostrarListaHinos(){let lista=[...hinario].sort((a,b)=>(a.t||"").localeCompare(b.t||"","pt")).map(x=>`<div class="hino-item" onclick="ir(()=>mostrarLetraHino(${x.n}))">${x.t}</div>`).join("");mostrar(`<div class="hinario-titulo">HINÁRIO <b>O CÂNTICO DA NOIVA</b></div><div class="hinario-versiculo">"Regozijemo-nos, e alegremo-nos, e demos-lhe glória; porque vindas são as bodas do Cordeiro, e já a sua esposa se aprontou."<br><b>Apocalipse 19:7</b></div><div class="hinario-card"><b>Sobre este Hinário</b><br><br>Este hinário é uma seleção de hinos de diversos hinários brasileiros, para o uso nas igrejas, no louvor e adoração a Deus, destinado (com destaque) <b>ao povo que crê na Mensagem do sétimo Anjo</b>.<br><br><b>Adicional:</b> Os hinos estão organizados na ordem alfabética.</div><div class="hinario-card"><b>32</b> <i>I like old-fashioned, heartfelt, Pentecostal singing with the hands in the air if you couldn’t carry a tune in a coal bucket, I think it’s really Heavenly. Singing in your heart, making melodies unto the Lord, that’s the kind that God wants, from your heart. If you can’t sing, make a joyful noise to the Lord, the Scripture said so.</i><br><br>[58-0330E] - <i>Christ Knocking At The Door</i><br>Rev. <b>William Marrion Branham</b><br><br><b>32</b> <i>Eu gosto do cântico à moda antiga, sincero, pentecostal, com as mãos no ar, mesmo que você não possa afinar a voz nem num balde de carvão, eu acho que isso é realmente celestial. Cantando em seu coração, fazendo melodias para o Senhor, esse é o tipo de cântico que Deus quer, do seu coração. Se não puder cantar, faça um barulho alegre ao Senhor, a Escritura diz assim.</i><br><br>[58-0330E] - <i>Cristo Batendo Na Porta</i><br>Rev. <b>William Marrion Branham</b></div><div class="hinario-label">Escolha um hino:</div><input id="pesquisaHino" placeholder="🔍 Pesquisar Hino..." oninput="filtrarHinos(this.value)"><div id="listaHinos" style="margin-top:12px">${lista}</div>`,"HINÁRIO");}
function filtrarHinos(v){let el=document.getElementById("listaHinos");if(el)el.innerHTML=[...hinario].sort((a,b)=>(a.t||"").localeCompare(b.t||"","pt")).filter(x=>(x.t||"").toLowerCase().includes(v.toLowerCase())).map(x=>`<div class="hino-item" onclick="ir(()=>mostrarLetraHino(${x.n}))">${x.t}</div>`).join("");}
function pesqHarpa(v){filtrarHinos(v);}
function formatarLetraHinario(texto,tituloHino){if(!texto)return "";let t=(tituloHino||"").toUpperCase();if(t==="TERRA FELIZ"||t==="QUANDO EU CHEGAR"){return String(texto).split("\n\n").map((bloco,idx)=>{let linhas=bloco.split("\n").map(l=>l.trim()).filter(l=>l!=="");return (idx===1||idx===3||idx===5)?linhas.map(l=>`<span class="linha-refrao">${l}</span>`).join("\n"):linhas.join("\n");}).join("\n\n");}let html="",refrao=false;String(texto).split("\n").forEach(l=>{let x=l.trim();if(x===""){html+="\n";refrao=false;return;}x=x.replace(/^\d+[\.\)]\s*/,"");if(/^coro[:\s]*$/i.test(x)||/^refr[aã]o[:\s]*$/i.test(x)){html+=`<span class="palavra-refrao">Refrão</span>\n`;refrao=true;return;}html+=(refrao?`<span class="linha-refrao">${x}</span>`:x)+"\n";});return html.trim();}
function mostrarLetraHino(n){let x=hinario.find(a=>a.n===n);if(!x){mostrar("<p>Hino não encontrado.</p>","Hinário");return;}mostrar(`<div class="letra-hino zoom-text"><span class="titulo-hino">${x.t}</span>\n\n${renderLetraHino(x.l)}</div>`,x.t);mostrarPlayerHino();carregarAudioHino(n);}
function verHino(n){mostrarLetraHino(n);}
function formatarHino(t){return formatarLetraHinario(t);}
// PLAYER HINO
let BASE_AUDIO_HINOS="https://castrinho-prog.github.io/Hinos/",hinoAtualNumero=null;
function slugHino(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");}
function mostrarPlayerHino(){let p=document.getElementById("playerHino");if(p)p.style.display="block";}
function esconderPlayerHino(){let p=document.getElementById("playerHino");if(p)p.style.display="none";let a=document.getElementById("audioHino");if(a)try{a.pause();}catch(e){}let b=document.getElementById("btnPlayHino");if(b)b.innerText="▶";}
function carregarAudioHino(n){hinoAtualNumero=n;let a=document.getElementById("audioHino"),aviso=document.getElementById("avisoAudio"),btn=document.getElementById("btnPlayHino"),barra=document.getElementById("barraAudio"),tEl=document.getElementById("tempoRestante");if(!a)return;if(aviso)aviso.style.display="none";if(btn)btn.innerText="▶";if(barra)barra.value=0;if(tEl)tEl.innerText="0:00";let hino=hinario.find(x=>x.n===n),nome=hino?slugHino(hino.t):String(n);a.src=SITE_HINOS+"hino-"+nome+".opus";a.dataset.url=a.src;let bd=document.getElementById("btnDl_audioHino");if(bd){bd.innerText="⬇ Descarregar";bd.disabled=false;uriNoTelemovel(a.dataset.url).then(u=>{if(u&&hinoAtualNumero===n){bd.innerText="✓ No telemóvel";bd.disabled=true;}});}a.dataset.titulo=hino?hino.t:"Hino "+n;a.dataset.tipo="Hino";a.load();carregarLegendaHino(nome);a.onerror=function(){if(aviso){aviso.style.display="block";aviso.innerText="Nao foi encontrado um audio para este hino.";}if(tEl)tEl.innerText="0:00";};}
document.addEventListener("DOMContentLoaded",()=>{let a=document.getElementById("audioHino");if(!a)return;a.addEventListener("timeupdate",()=>{let b=document.getElementById("barraAudio");if(a.duration&&b&&!b.dataset.arrastando)b.value=(a.currentTime/a.duration)*100;let t=document.getElementById("tempoRestante");if(a.duration&&t)t.innerText=formatarTempoGeral(a.currentTime)+" / "+formatarTempoGeral(a.duration);pintarLinhaHino(a.currentTime);});a.addEventListener("loadedmetadata",()=>{let t=document.getElementById("tempoRestante");if(t)t.innerText="0:00 / "+formatarTempoGeral(a.duration);});a.addEventListener("ended",()=>{let b=document.getElementById("btnPlayHino");if(b)b.innerText="▶";});});
function saltarAudio(p){let a=document.getElementById("audioHino");if(a&&a.duration)a.currentTime=(p/100)*a.duration;}
function descarregarHino(){let a=document.getElementById("audioHino");if(a&&a.dataset.url)descarregarAudio("audioHino",a.dataset.url);}
async function togglePlayHino(){let a=document.getElementById("audioHino"),btn=document.getElementById("btnPlayHino");if(!a||!a.src)return;pararAudiosTrecho();if(a.paused){if(a.src.startsWith("http")){try{let blob=await pegarDoTelemovel(a.src)||await pegarAudioOffline(a.src);if(blob){a.src=URL.createObjectURL(blob);a.load();}}catch(e){}}a.play().catch(()=>{let av=document.getElementById("avisoAudio");if(av){av.style.display="block";av.innerText="Hino sem áudio";}});if(btn)btn.innerText="⏹";}else{a.pause();if(btn)btn.innerText="▶";}}
function recuar10Hino(){let a=document.getElementById("audioHino");if(a)a.currentTime=Math.max(0,a.currentTime-10);}
function avancar10Hino(){let a=document.getElementById("audioHino");if(a&&a.duration)a.currentTime=Math.min(a.duration,a.currentTime+10);}
function hinoAnterior(){let o=[...hinario].sort((a,b)=>a.n-b.n),i=o.findIndex(x=>x.n===hinoAtualNumero);if(i>0)mostrarLetraHino(o[i-1].n);}
function hinoSeguinte(){let o=[...hinario].sort((a,b)=>a.n-b.n),i=o.findIndex(x=>x.n===hinoAtualNumero);if(i>=0&&i<o.length-1)mostrarLetraHino(o[i+1].n);}
// VERSÕES
function trocarVersao(v){versaoAtual=v;localStorage.setItem("versaoAtual",v);let t=titulo.innerText;if(t==="BÍBLIA"){historico=[];menuBiblia();return;}if(t==="ANTIGO TESTAMENTO"||t==="PHANGANO YA KALE"){listaLivros("Antigo");return;}if(t==="NOVO TESTAMENTO"||t==="PHANGANO ITSWA"){listaLivros("Novo");return;}if(livroAtual&&capAtual&&/\d+$/.test(t)){mostraCapitulo(livroAtual,capAtual);return;}historico=[];menuBiblia();}
// ZOOM 2 DEDOS
let tamanhoFonte=17,distanciaInicial=0;
document.addEventListener("touchstart",e=>{if(e.touches.length===2)distanciaInicial=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);},{passive:true});
document.addEventListener("touchmove",e=>{if(e.touches.length!==2||!e.target.closest(".zoom-text"))return;e.preventDefault();let d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(d>distanciaInicial+10){tamanhoFonte=Math.min(34,tamanhoFonte+1);distanciaInicial=d;}else if(d<distanciaInicial-10){tamanhoFonte=Math.max(12,tamanhoFonte-1);distanciaInicial=d;}document.querySelectorAll(".zoom-text").forEach(t=>t.style.fontSize=tamanhoFonte+"px");},{passive:false});
// TEMAS EM ORDEM ALFABÉTICA
try{let t=pegarGlobal("TEMAS_BRANHAM")||window.TEMAS_BRANHAM;if(Array.isArray(t))t.sort((a,b)=>String(a.titulo||"").localeCompare(String(b.titulo||""),"pt",{sensitivity:"base"}));}catch(e){}
// ARRANQUE
if(configLeitura.dark)document.body.classList.add("dark");
setTimeout(()=>{inicio();},6000);
let _mostraCapituloOriginal=mostraCapitulo;
mostraCapitulo=function(nome,cap){localStorage.setItem("ultimaLeitura",JSON.stringify({livro:nome,cap:cap,versao:versaoAtual}));_mostraCapituloOriginal(nome,cap);};
// ROLAGEM AUTOMÁTICA COM O ÁUDIO
let rolagemPausadaAte = 0;
document.addEventListener("touchstart", () => {
  rolagemPausadaAte = Date.now() + 5000;
}, { passive: true });

setInterval(() => {
  if (Date.now() < rolagemPausadaAte) return;
  let audio = [...document.querySelectorAll("audio")].find(a => !a.paused && a.duration);
  if (!audio) return;

  let caixa = document.scrollingElement;
  let telaEl = document.getElementById("tela");
  if (telaEl && telaEl.scrollHeight > telaEl.clientHeight + 50) caixa = telaEl;

  let maximo = caixa.scrollHeight - caixa.clientHeight;
  if (maximo <= 0) return;

  let destino = (audio.currentTime / audio.duration) * maximo;
  caixa.scrollTop += (destino - caixa.scrollTop) * 0.08;
}, 100);
// PLAYER + LEGENDA NOS CAPÍTULOS
let mostraCapituloOriginal = mostraCapitulo;
mostraCapitulo = function (livro, n) {
  mostraCapituloOriginal(livro, n);
  let base = livro.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "_");
  if (versaoAtual === "SEH") base += "_seh";
  let nome = base + "-" + n;
  let url = "https://castrinho-prog.github.io/Capitulos/" + nome;

  let versosEl = document.querySelectorAll(".zoom-text p");
  versosEl.forEach((p, i) => { p.id = "versoCap" + i; p.style.borderRadius = "8px"; p.style.padding = "4px"; });

  let player = document.createElement("div");
  player.style.cssText = "position:sticky;top:0;background:#0f3d2e;color:#fff;padding:10px;border-radius:12px;margin-bottom:12px;z-index:5";
  player.innerHTML = `
    <div style="display:flex;align-items:center;gap:6px">
      <button id="btnCapAnt" style="flex:1;border:0;border-radius:8px;padding:12px 0;background:#1b5e46;color:#fff;font-size:18px">⏮️</button>
      <button id="btnCapMenos" style="flex:1;border:0;border-radius:8px;padding:12px 0;background:#1b5e46;color:#fff;font-weight:bold">-10s</button>
      <button id="btnCapPlay" style="width:56px;height:56px;border:0;border-radius:50%;background:#fff;font-size:24px">▶</button>
      <button id="btnCapMais" style="flex:1;border:0;border-radius:8px;padding:12px 0;background:#1b5e46;color:#fff;font-weight:bold">+10s</button>
      <button id="btnCapSeg" style="flex:1;border:0;border-radius:8px;padding:12px 0;background:#1b5e46;color:#fff;font-size:18px">⏭️</button>
    </div>
    <span id="tempoCap" style="font-size:14px">0:00 / 0:00</span><button id="btnDl_audioCap" style="float:right;border:0;border-radius:8px;padding:6px 12px;background:#1b5e46;color:#fff">⬇ Descarregar</button>
    <input id="barraCap" type="range" min="0" max="100" value="0" style="width:100%;margin-top:4px">
    <audio id="audioCap" src="${url}.opus" preload="none" data-titulo="${nomeExibir(livro)} - ${n}" data-tipo="Capítulo"></audio>`;
  let h2 = tela.querySelector("h2");
  if (h2) h2.after(player); else tela.prepend(player);

  let audio = document.getElementById("audioCap");
  let btn = document.getElementById("btnCapPlay");
  let barra = document.getElementById("barraCap");
  let tempo = document.getElementById("tempoCap");
  let tempos = [], atual = -1;

  pegarJson(url + ".json").then(t => tempos = Array.isArray(t) ? t : (t && t.linhas ? t.linhas.map(l => Number(l.t)) : [])).catch(() => {});
  let btnDl=document.getElementById("btnDl_audioCap");
  btnDl.onclick=()=>descarregarAudio("audioCap",url+".opus");
  (async()=>{let local=await uriNoTelemovel(url+".opus");if(local){audio.src=local;btnDl.innerText="✓ No telemóvel";btnDl.disabled=true;}})();
  
  btn.onclick = () => { if (!audio.paused) { audio.pause(); return; } if (audio.error && !audio.src.startsWith('blob:')) { audio.src = url + '.opus'; audio.load(); } audio.play().catch(e => alert('Erro play: ' + e.message + '\n' + audio.src)); };
  document.getElementById("btnCapMenos").onclick = () => audio.currentTime -= 10;
  document.getElementById("btnCapMais").onclick = () => audio.currentTime += 10;
  document.getElementById("btnCapAnt").onclick = () => { if (n > 1) mostraCapitulo(livro, n - 1); };
  document.getElementById("btnCapSeg").onclick = () => { let l = getLivro(livro); if (l && l.capitulos[n + 1]) mostraCapitulo(livro, n + 1); };
  barra.oninput = () => { if (audio.duration) audio.currentTime = barra.value / 100 * audio.duration; };

  audio.ontimeupdate = () => {
    rolagemPausadaAte = Date.now() + 60000;
    btn.innerText = audio.paused ? "▶" : "⏸";
    if (audio.duration) barra.value = audio.currentTime / audio.duration * 100;
    tempo.innerText = formatarTempoGeral(audio.currentTime) + " / " + formatarTempoGeral(audio.duration);
    let idx = -1;
    tempos.forEach((t, i) => { if (audio.currentTime >= t) idx = i; });
    if (idx !== atual) {
      atual = idx;
      versosEl.forEach((p, i) => p.style.background = i === atual ? "#FFEB3B" : "");
      let el = document.getElementById("versoCap" + atual);
      if (el && !audio.paused) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };
};
// LEGENDA DO HINO
let legendaHino=[],linhaPintada=-1;
function renderLetraHino(l){
  let refrao=false,html="";
  String(l||"").split("\n").forEach(linha=>{
    let x=linha.trim();
    if(!x){refrao=false;html+="<br>";return;}
    if(/^coro[:\s]*$/i.test(x)||/^refr[aã]o[:\s]*$/i.test(x)){refrao=true;html+=`<div style="font-weight:bold;color:#a31621">Refrão</div>`;return;}
    x=x.replace(/^\d+[\.\)]\s*/,"");
    html+=`<div class="linha-hino" style="padding:4px 8px;border-radius:8px;${refrao?"color:#7a5b00":""}">${x}</div>`;
  });
  return html;
}
async function carregarLegendaHino(nome){
  legendaHino=[];linhaPintada=-1;
  let aviso=document.getElementById("avisoAudio");
  try{
    let d=await pegarJson(SITE_HINOS+"hino-"+nome+".json");
    if(!d)throw new Error("sem legenda no telemovel nem no site");
    legendaHino=Array.isArray(d)?d:(d.linhas||[]);
    if(!legendaHino.length)throw new Error("JSON sem linhas");
  }catch(e){
    if(aviso){aviso.style.display="block";aviso.innerText="Legenda nao carregou: "+e.message;}
  }
}
function pintarLinhaHino(tempo){
  if(!legendaHino.length)return;
  let i=-1;
  legendaHino.forEach((l,j)=>{if(tempo>=Number(l.t))i=j;});
  if(i===linhaPintada)return;
  linhaPintada=i;
  let linhas=document.querySelectorAll(".linha-hino");
  linhas.forEach((e,j)=>{e.style.background=j===i?"#ffe9a8":"";e.style.fontWeight=j===i?"bold":"";});
  if(linhas[i])linhas[i].scrollIntoView({block:"center",behavior:"smooth"});
}
// QUIZZES POR NÍVEIS
let quizAtual=0, quizPontos=0, quizLista=[], quizNivel=1, quizRespostas=[];
const QUIZ_BASE=[
["Quem construiu a arca?","Noé","Moisés","Abraão","Jacó"],
["Quem libertou Israel do Egipto?","Moisés","Josué","Samuel","Elias"],
["Quantos dias durou a criação até ao descanso?","7","5","6","10"],
["Quem foi o primeiro homem?","Adão","Caim","Sete","Enoque"],
["Quem foi a primeira mulher?","Eva","Sara","Rebeca","Raquel"],
["Quem matou Golias?","Davi","Saul","Jónatas","Sansão"],
["Quem recebeu os Dez Mandamentos?","Moisés","Arão","Josué","Calebe"],
["Qual é o primeiro livro da Bíblia?","Génesis","Êxodo","Levítico","Salmos"],
["Qual é o último livro da Bíblia?","Apocalipse","Judas","Hebreus","Daniel"],
["Onde nasceu Jesus?","Belém","Nazaré","Jerusalém","Cafarnaum"],
["Quem baptizou Jesus?","João Baptista","Pedro","Paulo","André"],
["Quantos apóstolos escolheu Jesus?","12","10","7","70"],
["Quem negou Jesus três vezes?","Pedro","Judas","Tomé","João"],
["Quem traiu Jesus?","Judas Iscariotes","Pedro","Pilatos","Caifás"],
["Quem escreveu muitos salmos?","Davi","Salomão","Asafe","Moisés"],
["Quem foi o homem mais sábio?","Salomão","Davi","José","Daniel"],
["Quem foi lançado na cova dos leões?","Daniel","Jeremias","Ezequiel","Jonas"],
["Quem foi engolido por um grande peixe?","Jonas","Pedro","Paulo","Timóteo"],
["Quem sonhou com uma escada para o céu?","Jacó","José","Isaque","Abraão"],
["Quem foi vendido pelos irmãos?","José","Benjamim","Judá","Rúben"],
["Qual era a mulher de Abraão?","Sara","Agar","Quetura","Ló"],
["Quem era o pai de Isaque?","Abraão","Terá","Naor","Ló"],
["Quem atravessou o Jordão com Israel?","Josué","Moisés","Calebe","Gideão"],
["Quem derrubou os muros de Jericó com trombetas?","Josué","Sansão","Gideão","Jephthah"],
["Quem tinha força no cabelo?","Sansão","Absalão","Esaú","Golias"],
["Quem foi a mãe de Samuel?","Ana","Penina","Rute","Noemi"],
["Quem ungiu Davi rei?","Samuel","Natã","Eli","Saul"],
["Quem foi o primeiro rei de Israel?","Saul","Davi","Salomão","Roboão"],
["Quem construiu o templo em Jerusalém?","Salomão","Davi","Zorobabel","Herodes"],
["Quem desafiou os profetas de Baal no Carmelo?","Elias","Eliseu","Isaías","Jeremias"],
["Quem sucedeu Elias?","Eliseu","Obadias","Micaías","Amós"],
["Quem foi levado ao céu num redemoinho?","Elias","Enoque","Moisés","Eliseu"],
["Quem escreveu o livro de Lamentações?","Jeremias","Isaías","Ezequiel","Daniel"],
["Qual rainha salvou o seu povo?","Ester","Vasti","Jezabel","Atalia"],
["Quem voltou com Noemi para Belém?","Rute","Orfa","Mara","Tamar"],
["Quem era o marido de Rute depois?","Boaz","Elimeleque","Malom","Quiliom"],
["Quantos livros tem a Bíblia protestante?","66","73","39","27"],
["Quantos livros tem o Antigo Testamento?","39","27","46","66"],
["Quantos livros tem o Novo Testamento?","27","39","21","33"],
["Quem escreveu a carta aos Romanos?","Paulo","Pedro","João","Tiago"],
["Quem escreveu o Apocalipse?","João","Paulo","Pedro","Judas"],
["Quem duvidou da ressurreição até ver?","Tomé","Filipe","André","Mateus"],
["Quem era cobrador de impostos e apóstolo?","Mateus","Zaqueu","Bartimeu","Nicodemos"],
["Quem subiu a uma árvore para ver Jesus?","Zaqueu","Mateus","Lázaro","Simão"],
["Quem Jesus ressuscitou em Betânia?","Lázaro","Jairo","Tabita","Êutico"],
["Quantos pães havia na multiplicação para os cinco mil?","5","7","2","12"],
["Quantos peixes havia nessa multiplicação?","2","5","7","3"],
["Onde Jesus transformou água em vinho?","Caná","Betânia","Nazaré","Jericó"],
["Quem era a mãe de Jesus?","Maria","Isabel","Marta","Ana"],
["Quem era o pai adotivo de Jesus?","José","Zacarias","Joaquim","Eli"]
];
function montarNivel(n){
  let lista=[];
  for(let i=0;i<10;i++){
    let b=QUIZ_BASE[( (n-1)*10 + i) % QUIZ_BASE.length];
    let opcoes=[b[1],b[2],b[3],b[4]];
    let rot=(n+i)%4;
    opcoes=opcoes.slice(rot).concat(opcoes.slice(0,rot));
    lista.push({p:b[0],o:opcoes,c:opcoes.indexOf(b[1])});
  }
  return lista;
}
function menuQuizzes(){
  let h=`<p>Escolhe o nível. Cada nível tem 10 perguntas.</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">`;
  for(let n=1;n<=20;n++){
    let feito=localStorage.getItem("quizNivel"+n);
    h+=`<button onclick="iniciarNivelQuiz(${n})" style="padding:18px 0;border:0;border-radius:12px;background:${feito?"#0f3d2e":"#e8e8e8"};color:${feito?"#fff":"#0f3d2e"};font-weight:bold">Nível ${n}${feito?`<br><small>${feito}/10</small>`:""}</button>`;
  }
  mostrar(h+"</div>","QUIZZES");
}
function iniciarNivelQuiz(n){
  quizNivel=n; quizLista=montarNivel(n);
  quizAtual=0; quizPontos=0; quizRespostas=[];
  mostrarPerguntaQuiz();
}
function mostrarPerguntaQuiz(){
  if(quizAtual>=quizLista.length){
    localStorage.setItem("quizNivel"+quizNivel,quizPontos);
    let certas=quizRespostas.filter(r=>r.certa);
    let erradas=quizRespostas.filter(r=>!r.certa);
    let h=`<div class="card" style="text-align:center;padding:24px"><div style="font-size:40px">🏆</div><h3>Nível ${quizNivel} terminado</h3><p>✅ Certas: <b>${certas.length}</b> &nbsp; ❌ Erradas: <b>${erradas.length}</b></p></div>`;
    h+=`<h3>✅ Respostas certas (${certas.length})</h3>`;
    h+=certas.length?certas.map(r=>`<div class="card"><b>${r.p}</b><br>Resposta: ${r.dada}</div>`).join(""):"<p>Nenhuma.</p>";
    h+=`<h3>❌ Respostas erradas (${erradas.length})</h3>`;
    h+=erradas.length?erradas.map(r=>`<div class="card"><b>${r.p}</b><br>A tua resposta: ${r.dada}<br>Resposta certa: <b>${r.correta}</b></div>`).join(""):"<p>Nenhuma. Perfeito!</p>";
    h+=`<button onclick="menuQuizzes()" style="width:100%;padding:14px;border:0;border-radius:10px;background:#0f3d2e;color:#fff;font-weight:bold;margin-top:12px">Voltar aos níveis</button>`;
    if(quizNivel<20)h+=`<button onclick="iniciarNivelQuiz(${quizNivel+1})" style="width:100%;padding:14px;border:0;border-radius:10px;background:#e8e8e8;color:#0f3d2e;font-weight:bold;margin-top:8px">Nível seguinte</button>`;
    mostrar(h,"QUIZZES"); return;
  }
  let q=quizLista[quizAtual];
  mostrar(`<p>Nível ${quizNivel} · Pergunta ${quizAtual+1} de ${quizLista.length}</p><h3>${q.p}</h3>`+
    q.o.map((op,i)=>`<button onclick="responderQuiz(${i})" style="display:block;width:100%;padding:14px;margin:8px 0;border:0;border-radius:10px;background:#e8e8e8;font-size:16px;text-align:left">${"ABCD"[i]}. ${op}</button>`).join(""),"QUIZZES");
}
function responderQuiz(i){
  let q=quizLista[quizAtual];
  let certa=i===q.c;
  if(certa)quizPontos++;
  quizRespostas.push({p:q.p,dada:q.o[i],correta:q.o[q.c],certa:certa});
  quizAtual++; mostrarPerguntaQuiz();
}
QUIZ_BASE.push(
["Quem era o irmão de Moisés?","Arão","Calebe","Josué","Coré"],
["Quem era a irmã de Moisés?","Miriã","Débora","Séfora","Hulda"],
["Como se chamava a mulher de Moisés?","Séfora","Miriã","Zípora","Asenate"],
["Em que monte Moisés recebeu a lei?","Sinai","Carmelo","Nebo","Gerizim"],
["Quantas pragas caíram sobre o Egipto?","10","7","12","5"],
["Qual foi a última praga do Egipto?","Morte dos primogénitos","Trevas","Gafanhotos","Granizo"],
["Que mar se abriu para Israel passar?","Mar Vermelho","Mar Morto","Mar da Galileia","Mediterrâneo"],
["O que caiu do céu para alimentar Israel no deserto?","Maná","Codornizes apenas","Pão de cevada","Figos"],
["Quantos anos Israel andou no deserto?","40","20","7","70"],
["Quem eram os dois espias fiéis?","Josué e Calebe","Nadabe e Abiú","Eleazar e Itamar","Gade e Aser"],
["Quantos espias foram enviados a Canaã?","12","2","10","7"],
["Quem foi a prostituta que escondeu os espias?","Raabe","Dalila","Tamar","Gômer"],
["Que rio Israel atravessou para entrar em Canaã?","Jordão","Eufrates","Nilo","Jaboque"],
["Quantos dias rodearam Jericó?","7","3","6","40"],
["Quem era a juíza de Israel?","Débora","Jael","Ana","Hulda"],
["Quem venceu os midianitas com 300 homens?","Gideão","Sansão","Jephthah","Baraque"],
["Quem fez um voto precipitado como juiz?","Jephthah","Gideão","Sansão","Eli"],
["Quem cortou o cabelo de Sansão?","Dalila","Jael","Mical","Abigail"],
["Quem era o sogro de Moisés?","Jetro","Labão","Potifar","Reuel filho"],
["Quem vendeu a primogenitura por um prato?","Esaú","Jacó","Ismael","Caim"],
["Quem era o gémeo de Jacó?","Esaú","Isaque","Labão","José"],
["Quantas tribos tinha Israel?","12","10","7","13"],
["Quem era o filho mais novo de Jacó?","Benjamim","José","Judá","Dã"],
["Quem era a mãe de José e Benjamim?","Raquel","Lia","Bila","Zilpa"],
["Quem interpretou os sonhos de Faraó?","José","Daniel","Moisés","Arão"],
["Quantos anos de fartura José anunciou?","7","3","5","10"],
["Quem foi lançado na cova pelos irmãos?","José","Benjamim","Judá","Simeão"],
["Quem matou Abel?","Caim","Sete","Lameque","Enoque"],
["Quem andou com Deus e foi levado?","Enoque","Noé","Sete","Matusalém"],
["Quem viveu mais anos na Bíblia?","Matusalém","Noé","Adão","Jarede"],
["Quantos anos viveu Matusalém?","969","930","950","777"],
["Quantos filhos teve Noé?","3","2","4","7"],
["Como se chamavam os filhos de Noé?","Sem, Cam e Jafé","Sem, Cam e Canaã","Jafé, Cam e Arfaxade","Sem, Jafé e Nimrod"],
["Onde a arca repousou?","Montes de Ararate","Monte Sinai","Monte Carmelo","Monte Moriá"],
["Que sinal Deus pôs depois do dilúvio?","Arco-íris","Estrela","Coluna de fogo","Pomba"],
["Quem tentou construir uma torre até ao céu?","Os homens de Babel","Os egípcios","Os filisteus","Os assírios"],
["Quem era o pai de Abraão?","Terá","Naor","Harã","Serugue"],
["Quem foi com Abraão para Canaã?","Ló","Ismael","Eliezer","Naor"],
["Que cidade foi destruída com fogo e enxofre?","Sodoma","Nínive","Babilónia","Tiro"],
["Quem virou estátua de sal?","A mulher de Ló","Sara","Agar","Raquel"],
["Quem era o filho de Agar?","Ismael","Isaque","Esaú","Midiã"],
["Em que monte Abraão ia sacrificar Isaque?","Moriá","Sinai","Carmelo","Ebal"],
["Quem era a mulher de Isaque?","Rebeca","Raquel","Lia","Basemate"],
["Quem enganou Isaque para receber a bênção?","Jacó","Esaú","Labão","José"],
["Com quem Jacó lutou até ao amanhecer?","Um anjo de Deus","Esaú","Labão","Um leão"],
["Que nome Jacó recebeu depois da luta?","Israel","Edom","Peniel","Betel"],
["Quantas mulheres Jacó teve?","2","1","3","4"],
["Quem era o pai de Raquel e Lia?","Labão","Betuel","Naor","Terá"],
["Quem era o rei que perseguiu Davi?","Saul","Absalão","Salomão","Aquis"],
["Quem era o grande amigo de Davi?","Jónatas","Abner","Joabe","Abiatar"],
["Quem era o general de Davi?","Joabe","Abner","Amasa","Benaia"],
["Com quem Davi pecou?","Bate-Seba","Abigail","Mical","Abisague"],
["Quem repreendeu Davi pelo pecado?","Natã","Gade","Samuel","Aías"],
["Quem era o filho rebelde de Davi?","Absalão","Adonias","Salomão","Amnom"],
["Quem pediu sabedoria a Deus?","Salomão","Davi","Ezequias","Josias"],
["Que rainha visitou Salomão?","Rainha de Sabá","Rainha de Tiro","Ester","Vasti"],
["Quem dividiu o reino depois de Salomão?","Roboão e Jeroboão","Acabe e Josafá","Jeú e Atalia","Ezequias e Manassés"],
["Quem era o rei ímpio casado com Jezabel?","Acabe","Jeroboão","Omri","Jeorão"],
["Quem matou Jezabel?","Jeú","Elias","Eliseu","Acazias"],
["Quem curou Naamã da lepra?","Eliseu","Elias","Isaías","Gehazi"],
["Quem era o servo de Eliseu?","Gehazi","Obadias","Jonas","Amós"],
["Quem pregou a Nínive?","Jonas","Naum","Obadias","Miqueias"],
["Quem viu o vale de ossos secos?","Ezequiel","Daniel","Jeremias","Isaías"],
["Quem viu a escada de anjos em sonho outra vez no NT?","Natanael ouviu de Jesus","Pedro","Paulo","Estêvão"],
["Quem foi o rei que viu a escrita na parede?","Belsazar","Nabucodonosor","Dario","Ciro"],
["Quem interpretou a escrita na parede?","Daniel","José","Esdras","Neemias"],
["Quem reconstruiu os muros de Jerusalém?","Neemias","Esdras","Zorobabel","Ageu"],
["Quem liderou o regresso do exílio e ensinou a lei?","Esdras","Neemias","Mardoqueu","Zacarias"],
["Quem era o primo de Ester?","Mardoqueu","Hamã","Assuero","Hegai"],
["Quem quis exterminar os judeus no tempo de Ester?","Hamã","Hamã filho","Senaqueribe","Antíoco"],
["Quem sofreu sem ter pecado, no livro com o seu nome?","Jó","Asafe","Hemã","Etã"],
["Quem eram os amigos de Jó?","Elifaz, Bildade e Zofar","Elifaz, Eliú e Bildade apenas","Zofar, Eliú e Asafe","Bildade, Hemã e Zofar"],
["Quantos capítulos tem o livro de Salmos?","150","100","120","73"],
["Qual é o salmo do pastor?","Salmo 23","Salmo 1","Salmo 51","Salmo 91"],
["Qual é o salmo mais longo?","Salmo 119","Salmo 78","Salmo 89","Salmo 106"],
["Quem escreveu Provérbios na maior parte?","Salomão","Davi","Agur","Lemuel"],
["Qual livro fala que tudo é vaidade?","Eclesiastes","Provérbios","Jó","Cantares"],
["Quem foi o profeta chorão?","Jeremias","Isaías","Oseias","Joel"],
["Quem casou com Gômer por ordem de Deus?","Oseias","Amós","Miqueias","Sofonias"],
["Quem era pastor e profeta de Tecoa?","Amós","Obadias","Naum","Habacuque"],
["Quem anunciou o nascimento de Jesus em Belém?","Miqueias","Isaías","Zacarias","Malaquias"],
["Quem anunciou a virgem que conceberia?","Isaías","Jeremias","Daniel","Ezequiel"],
["Qual é o último profeta do Antigo Testamento?","Malaquias","Zacarias","Ageu","Joel"],
["Quem era o pai de João Baptista?","Zacarias","Simeão","José","Anás"],
["Quem era a mãe de João Baptista?","Isabel","Maria","Ana","Marta"],
["Quem segurou o menino Jesus no templo e louvou?","Simeão","Zacarias","Nicodemos","Gamaliel"],
["Quem eram os magos guiados por quê?","Uma estrela","Uma nuvem","Um anjo visível","Um sonho apenas"],
["Para onde José fugiu com Jesus menino?","Egipto","Síria","Galileia","Samaria"],
["Em que cidade Jesus cresceu?","Nazaré","Belém","Cafarnaum","Caná"],
["Quantos anos tinha Jesus quando ficou no templo?","12","10","15","7"],
["Quem era o irmão de Pedro?","André","Tiago","João","Filipe"],
["Quem eram os filhos de Zebedeu?","Tiago e João","Pedro e André","Tiago e Judas","Filipe e Bartolomeu"],
["Quem Jesus chamou de pedra?","Pedro","João","Tiago","André"],
["Quem era o discípulo amado?","João","Pedro","Tiago","Tomé"],
["Quantos dias Jesus jejuou no deserto?","40","30","7","3"],
["Quem tentou Jesus no deserto?","Satanás","Herodes","Pilatos","Caifás"],
["Qual foi o primeiro milagre de Jesus?","Água em vinho","Cura do cego","Multiplicação dos pães","Andar sobre o mar"],
["Quem andou sobre as águas com Jesus?","Pedro","João","Tiago","André"],
["Quem era a irmã de Marta e Lázaro?","Maria","Salomé","Joana","Susana"],
["Quem ungiu os pés de Jesus com perfume?","Maria de Betânia","Marta","Maria Madalena apenas","A samaritana"],
["Com quem Jesus falou junto ao poço?","A mulher samaritana","Nicodemos","A viúva de Naim","Maria Madalena"],
["Quem foi de noite falar com Jesus?","Nicodemos","José de Arimateia","Gamaliel","Zaqueu"],
["Quantos leprosos Jesus curou de uma vez?","10","1","7","5"],
["Quantos voltaram para agradecer?","1","10","3","5"],
["Quem era o cego curado em Jericó?","Bartimeu","Timeu","Lázaro","Malco"],
["Em que animal Jesus entrou em Jerusalém?","Um jumentinho","Um cavalo","Um camelo","Uma mula adulta"],
["O que Jesus lavou aos discípulos?","Os pés","As mãos","A cabeça","As sandálias apenas"],
["Onde Jesus orou antes de ser preso?","Getsêmani","Monte das Oliveiras apenas","Betânia","Templo"],
["Quem cortou a orelha do servo do sumo sacerdote?","Pedro","João","Tiago","Judas"],
["Como se chamava esse servo?","Malco","Simão","Barrabás","José"],
["Quem foi solto em lugar de Jesus?","Barrabás","Simão Cireneu","José de Arimateia","Nicodemos"],
["Quem carregou a cruz de Jesus?","Simão Cireneu","Pedro","João","José"],
["Quem pediu o corpo de Jesus?","José de Arimateia","Nicodemos","Pilatos","Caifás"],
["Quem foi a primeira a ver Jesus ressuscitado?","Maria Madalena","Maria mãe de Jesus","Joana","Salomé"],
["Quantos dias depois da ressurreição Jesus subiu ao céu?","40","3","7","50"],
["Em que dia desceu o Espírito Santo?","Pentecostes","Páscoa","Tabernáculos","Expiação"],
["Quem pregou no Pentecostes?","Pedro","Paulo","Estêvão","Tiago"],
["Quantas pessoas se converteram no Pentecostes?","Cerca de 3000","500","120","5000"],
["Quem foi o primeiro mártir cristão?","Estêvão","Tiago","Antipas","Paulo"],
["Quem guardava as roupas dos que apedrejavam Estêvão?","Saulo","Barnabé","Silas","Timóteo"],
["Onde Saulo se converteu?","Caminho de Damasco","Jerusalém","Antioquia","Tarso"],
["Quem baptizou Saulo?","Ananias","Barnabé","Pedro","Filipe"],
["Quem baptizou o eunuco etíope?","Filipe","Pedro","Paulo","João"],
["Quem foi libertado da prisão por um anjo?","Pedro","Paulo","Silas","João Marcos"],
["Com quem Paulo cantou na prisão em Filipos?","Silas","Barnabé","Timóteo","Lucas"],
["Quem era o companheiro de Paulo na primeira viagem?","Barnabé","Silas","Timóteo","Tito"],
["Quem escreveu o livro de Actos?","Lucas","Paulo","João","Marcos"],
["Quem escreveu o evangelho mais curto?","Marcos","Mateus","Lucas","João"],
["Quem era médico e evangelista?","Lucas","Demas","Epafras","Tíquico"],
["Quantas cartas de Paulo há no Novo Testamento?","13","10","14 contando Hebreus","7"],
["Quem era a avó de Timóteo?","Lóide","Eunice","Priscila","Febe"],
["Quem era a mãe de Timóteo?","Eunice","Lóide","Cláudia","Pérside"],
["Quem eram Priscila e Áquila?","Casal que ajudou Paulo","Irmãos de Pedro","Filhos de Zebedeu","Sacerdotes"],
["Onde Paulo pregou sobre o Deus desconhecido?","Atenas","Corinto","Éfeso","Roma"],
["Em que ilha Paulo naufragou?","Malta","Creta","Chipre","Patmos"],
["Em que ilha João estava exilado?","Patmos","Malta","Creta","Samos"],
["Quantas igrejas são citadas no Apocalipse?","7","12","4","10"],
["Quem é o Cordeiro de Deus?","Jesus","João Baptista","Isaías","Moisés"],
["Qual é o fruto do Espírito citado primeiro?","Amor","Alegria","Paz","Fé"],
["Quantos frutos do Espírito são listados em Gálatas 5?","9","7","12","5"],
["Qual é a armadura de Deus em Efésios 6?","Cinto, couraça, calçado, escudo, capacete e espada","Só escudo e espada","Capacete e lança","Couraça e arco"],
["Quem disse: eu e a minha casa serviremos ao Senhor?","Josué","Samuel","Davi","Elias"],
["Quem disse: eis-me aqui, envia-me a mim?","Isaías","Jeremias","Moisés","Samuel"],
["Quem ouviu Deus chamar três vezes em criança?","Samuel","Davi","Jeremias","Timóteo"],
["Quem era o sacerdote que criou Samuel?","Eli","Abiatar","Zadoque","Fineias"],
["Quem roubou do despojo de Jericó?","Acã","Coré","Datã","Abirão"],
["Quem se rebelou contra Moisés e foi engolido pela terra?","Coré","Acã","Balaão","Miriã"],
["Quem foi contratado para amaldiçoar Israel?","Balaão","Balaque","Moisés","Arão"],
["Que animal falou com Balaão?","Uma jumenta","Um cavalo","Um camelo","Uma ovelha"],
["Quem era o rei de Moabe que chamou Balaão?","Balaque","Eglom","Og","Seom"],
["Quem matou Eglom, rei de Moabe?","Eúde","Sangar","Gideão","Sansão"],
["Quem matou Sísera com uma estaca?","Jael","Débora","Dalila","Mical"]
);
// NOTAS DO CAPÍTULO
function chaveNotas(){return "notas_"+livroAtual+"_"+capAtual+"_"+versaoAtual;}
function formatarNotas(texto){
  return texto.split("\n").map(linha=>{
    let l=linha.replace(/&/g,"&amp;").replace(/</g,"&lt;");
    let m=l.match(/^\s*(v\d+:)\s*(.+?)\s*(?:→|-&gt;|->)\s*(.*)$/i);
    if(m)return `<div style="margin:6px 0"><span style="color:#ff0000;font-weight:bold">${m[1]}</span> <span style="color:#000;font-weight:bold">${m[2]}</span> <span style="color:#666">→ ${m[3]}</span></div>`;
    return l.trim()?`<div style="margin:6px 0;color:#666">${l}</div>`:"";
  }).join("");
}
function guardarNotas(){
  let ta=document.getElementById("notasTexto");
  if(ta)localStorage.setItem(chaveNotas(),ta.value);
  mostrarNotas();
}
function editarNotas(){
  document.getElementById("notasVista").style.display="none";
  document.getElementById("notasEditar").style.display="block";
  document.getElementById("notasTexto").focus();
}
function mostrarNotas(){
  let vista=document.getElementById("notasVista");
  let ed=document.getElementById("notasEditar");
  if(!vista||!ed)return;
  let texto=localStorage.getItem(chaveNotas())||"";
  vista.innerHTML=texto?formatarNotas(texto):'<span style="color:#999">Sem notas neste capítulo. Toca em Editar para escrever.</span>';
  vista.style.display="block"; ed.style.display="none";
}
let _mostraCapituloNotas=mostraCapitulo;
mostraCapitulo=function(livro,n){
  _mostraCapituloNotas(livro,n);
  let versos=document.querySelector(".zoom-text");
  if(!versos||document.getElementById("campoNotas"))return;
  let texto=(localStorage.getItem(chaveNotas())||"").replace(/</g,"&lt;");
  let div=document.createElement("div");
  div.id="campoNotas";
  div.style.cssText="margin-top:18px;border:2px solid #0f3d2e;border-radius:18px;padding:14px;background:#fff";
  div.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <b style="color:#0f3d2e">📝 Notas do capítulo</b>
      <button onclick="editarNotas()" style="border:0;border-radius:10px;background:#e8e8e8;color:#0f3d2e;font-weight:bold;padding:8px 14px">Editar</button>
    </div>
    <div id="notasVista" style="font-size:17px;line-height:1.5"></div>
    <div id="notasEditar" style="display:none">
      <textarea id="notasTexto" rows="8" placeholder="v2: palavra → definição&#10;v7: palavra → definição" style="width:100%;box-sizing:border-box;border:1px solid #ccc;border-radius:14px;padding:12px;font-size:16px">${texto}</textarea>
      <button onclick="guardarNotas()" style="width:100%;margin-top:8px;padding:13px;border:0;border-radius:12px;background:#0f3d2e;color:#fff;font-weight:bold">Guardar notas</button>
    </div>`;
  let telaEl=document.getElementById("tela");
  telaEl.appendChild(div);
  setTimeout(()=>{let t=document.getElementById("tela"),c=document.getElementById("campoNotas");if(t&&c)t.appendChild(c);},1000);
  mostrarNotas();
};
