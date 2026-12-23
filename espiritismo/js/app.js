/* Lógica do app: roteamento por hash, renderização, progresso salvo no aparelho */
(function (global) {
  "use strict";

  var CHAVE = "espiritismo-curso-v1";
  var C = global.CURSO;
  var X = global.EXTRAS;
  var estado = carregar();

  /* ---------- Armazenamento (sempre com try/catch) ---------- */
  function normalizar(s) {
    s = (s && typeof s === "object") ? s : {};
    ["aulas", "exercicios", "vistos", "arena", "arenaRascunho", "reflexoes", "casos", "pense"].forEach(function (k) {
      if (!s[k] || typeof s[k] !== "object") s[k] = {};
    });
    return s;
  }
  function carregar() {
    var s = {};
    try { s = JSON.parse(global.localStorage.getItem(CHAVE) || "{}"); } catch (e) { s = {}; }
    return normalizar(s);
  }
  var falhouSalvar = false;
  function salvar() {
    try { global.localStorage.setItem(CHAVE, JSON.stringify(estado)); return true; }
    catch (e) {
      if (!falhouSalvar) { aviso("Não foi possível salvar neste aparelho. Seu progresso vale só para esta sessão."); falhouSalvar = true; }
      return false;
    }
  }

  /* ---------- Utilidades ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function inline(s) {
    return s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  }
  // Converte o texto do conteúdo (parágrafos, **negrito**, *itálico*, listas "- ") em HTML
  function fmt(s) {
    if (!s) return "";
    return String(s).trim().split(/\n\s*\n/).map(function (bloco) {
      var linhas = bloco.split("\n"), out = "", lista = [], par = [];
      function fechaPar() { if (par.length) { out += "<p>" + inline(par.join(" ")) + "</p>"; par = []; } }
      function fechaLista() { if (lista.length) { out += "<ul>" + lista.map(function (l) { return "<li>" + inline(l) + "</li>"; }).join("") + "</ul>"; lista = []; } }
      linhas.forEach(function (l) {
        var t = l.trim();
        if (/^- /.test(t)) { fechaPar(); lista.push(t.slice(2)); }
        else if (t) { fechaLista(); par.push(t); }
      });
      fechaPar(); fechaLista();
      return out;
    }).join("");
  }
  function primeiraFrase(s) {
    var m = String(s).match(/^[\s\S]*?[.!?](?=\s|$)/);
    return m ? m[0] : String(s);
  }
  function textoUsuario(s) { return esc(s).replace(/\n/g, "<br>"); }
  function data(d) {
    try { return new Date(d).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }); } catch (e) { return ""; }
  }
  function modulo(n) { return C.modulos.filter(function (m) { return m.n === n; })[0]; }
  function aulaPorId(id) {
    var p = String(id).split("-"), m = modulo(+p[0]);
    if (!m) return null;
    for (var i = 0; i < m.aulas.length; i++) if (m.aulas[i].id === id) return { m: m, a: m.aulas[i], i: i + 1 };
    return null;
  }
  function linkAula(id) {
    var r = aulaPorId(id);
    if (!r) return "";
    return '<a href="#/aula/' + r.m.n + "/" + r.i + '">Aula ' + esc(r.a.id.replace("-", ".")) + " — " + esc(r.a.titulo) + "</a>";
  }
  function totalAulas() { return C.modulos.reduce(function (s, m) { return s + m.aulas.length; }, 0); }
  function totalExercicios() { return C.modulos.reduce(function (s, m) { return s + m.exercicios.length; }, 0); }
  function exFeito(k) {
    var e = estado.exercicios[k];
    return !!((e && e.texto && e.texto.trim().length >= 20) || estado.vistos["ex:" + k]);
  }
  function aulasFeitas(m) { return m.aulas.filter(function (a) { return estado.aulas[a.id]; }).length; }
  function barra(p) { return '<div class="barra" role="progressbar" aria-valuenow="' + Math.round(p * 100) + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + Math.round(p * 100) + '%"></i></div>'; }
  function campo(chave, valor, rotulo, placeholder) {
    var id = "c-" + chave.replace(/[^a-z0-9]/gi, "-");
    return (rotulo ? '<label class="campo" for="' + id + '">' + rotulo + "</label>" : "") +
      '<textarea id="' + id + '" data-campo="' + esc(chave) + '" placeholder="' + esc(placeholder || "Escreva aqui com suas palavras…") + '">' + esc(valor || "") + "</textarea>" +
      '<div class="salvo" data-salvo="' + esc(chave) + '"></div>';
  }
  function revelar(titulo, corpo, chaveVisto, extraClasse) {
    return '<details class="revelar ' + (extraClasse || "") + '"' + (chaveVisto ? ' data-visto="' + esc(chaveVisto) + '"' : "") + ">" +
      "<summary>" + titulo + '</summary><div class="corpo">' + corpo + "</div></details>";
  }

  /* ---------- Views ---------- */
  function vInicio() {
    var ta = totalAulas(), feitas = Object.keys(estado.aulas).filter(function (k) { return estado.aulas[k]; }).length;
    var prox = null;
    C.modulos.some(function (m) {
      return m.aulas.some(function (a, i) { if (!estado.aulas[a.id]) { prox = { m: m, a: a, i: i + 1 }; return true; } return false; });
    });
    var h = '<section class="heroi"><span class="rotulo">Curso</span><h1>ESPIRITISMO</h1>' +
      "<p>Um curso para entender a lógica interna do Espiritismo, de onde ele vem, que problemas tenta resolver e onde é contestado. Sem decoreba: o objetivo é você conseguir reconstruir as ideias com suas palavras e debater bem, defendendo ou criticando com rigor.</p></section>";
    h += '<div class="cartao"><h2>Seu progresso</h2><div class="meta" style="display:flex;gap:10px;align-items:center">' + barra(ta ? feitas / ta : 0) + "<span class=\"pequeno\">" + feitas + "/" + ta + " aulas</span></div>" +
      '<div class="botoes">' + (prox ? '<a class="botao" href="#/aula/' + prox.m.n + "/" + prox.i + '">' + (feitas ? "Continuar" : "Começar") + ": Aula " + prox.a.id.replace("-", ".") + "</a>" : '<a class="botao" href="#/arena">Curso concluído — praticar na Arena</a>') +
      '<a class="botao sec" href="#/progresso">Ver detalhes</a></div></div>';
    h += '<div class="cartao"><h2>Como este curso funciona</h2><ul class="principios">' +
      "<li><strong>Começa pelo problema.</strong> Cada aula abre com uma pergunta real e mostra como o Espiritismo tenta respondê-la.</li>" +
      "<li><strong>Pense antes de ler.</strong> Antes das explicações importantes, há uma pergunta para você refletir; a resposta só aparece quando você pedir.</li>" +
      "<li><strong>Compara sempre.</strong> A visão espírita aparece ao lado da católica, da evangélica, das tradições orientais e da cética.</li>" +
      "<li><strong>Separa os níveis.</strong> Fato histórico, afirmação doutrinária, evidência e interpretação não são a mesma coisa.</li>" +
      "<li><strong>Fontes para consultar, não para decorar.</strong> As referências (ex.: <em>O Livro dos Espíritos</em>, q. 166) servem para você saber onde verificar.</li>" +
      "<li><strong>Nada fica para decorar.</strong> Não há quizzes de memória: os exercícios pedem explicação, aplicação, comparação e crítica.</li></ul></div>";
    h += "<h2>Os 10 módulos</h2>" + listaModulos();
    h += '<h2>Para praticar e consultar</h2><div class="lista duas">' +
      item("#/arena", "Arena de Debate", X.arena.length + " objeções clássicas: escreva sua resposta antes de ver os argumentos de cada lado.") +
      item("#/casos", "Estudos de caso", X.casos.length + " situações reais ou realistas para analisar por vários ângulos.") +
      item("#/diario", "Diário de reflexão", "Suas reflexões ao fim de cada módulo, salvas no aparelho.") +
      item("#/glossario", "Glossário", "Termos explicados e ligados às aulas, com busca.") +
      item("#/linha", "Linha do tempo", "Os eventos como contexto narrativo, cada um com o porquê de importar.") +
      item("#/bibliografia", "Bibliografia comentada", "O que cada obra ajuda a entender.") + "</div>";
    return { html: h, aba: "inicio", titulo: "Início" };
  }
  function item(href, titulo, texto, meta) {
    return '<a class="item" href="' + href + '"><h3>' + titulo + "</h3><p>" + texto + "</p>" + (meta ? '<div class="meta">' + meta + "</div>" : "") + "</a>";
  }
  function listaModulos() {
    return '<div class="lista">' + C.modulos.map(function (m) {
      var f = aulasFeitas(m), t = m.aulas.length;
      return item("#/modulo/" + m.n, "<span class=\"suave\">" + m.n + ".</span> " + esc(m.titulo), esc(m.pergunta),
        barra(f / t) + "<span>" + f + "/" + t + " aulas" + (f === t ? ' <span class="check">✓</span>' : "") + "</span>");
    }).join("") + "</div>";
  }
  function vModulos() {
    return { html: '<span class="rotulo">Curso</span><h1>Módulos</h1><p class="suave">Cada módulo é guiado por uma pergunta. Faça na ordem: as ideias se apoiam umas nas outras.</p>' + listaModulos(), aba: "modulos", titulo: "Módulos" };
  }

  function vModulo(n) {
    var m = modulo(n);
    if (!m) return vNaoEncontrado();
    var h = '<div class="migalha"><a href="#/modulos">Módulos</a> › Módulo ' + m.n + "</div>" +
      '<span class="rotulo">Módulo ' + m.n + "</span><h1>" + esc(m.titulo) + "</h1>" +
      '<p class="pergunta-central">' + esc(m.pergunta) + "</p>" + fmt(m.intro);
    h += '<h2>Aulas</h2><div class="lista">' + m.aulas.map(function (a, i) {
      var feita = estado.aulas[a.id];
      return item("#/aula/" + m.n + "/" + (i + 1), "Aula " + a.id.replace("-", ".") + " — " + esc(a.titulo), inline(esc(primeiraFrase(a.abertura))),
        feita ? '<span class="tag ok">Concluída</span>' : '<span class="tag">A fazer</span>');
    }).join("") + "</div>";
    h += '<div class="cartao"><span class="rotulo">Mapa de conexões</span>' + fmt(m.mapa) + "</div>";
    var d = m.debate, k = "deb:" + m.n;
    h += '<div class="cartao debate"><span class="rotulo">Para debater</span><h2>Uma objeção forte</h2>' +
      '<div class="objecao">' + inline(esc(d.objecao)) + "</div>" +
      campo("reflexoes-deb|" + m.n, estado.reflexoes["deb" + m.n] && estado.reflexoes["deb" + m.n].texto, "Antes de abrir: como você responderia?", "Sua resposta à objeção…") +
      revelar("A melhor resposta espírita", fmt(d.resposta), k + ":r") +
      revelar("A melhor tréplica crítica", fmt(d.treplica), k + ":t") +
      revelar("Por que cada lado acha seu argumento convincente", fmt(d.analise), k + ":a") + "</div>";
    h += "<h2>Exercícios de compreensão</h2><p class=\"suave pequeno\">Escreva sua resposta antes de abrir o comentário. Nada aqui é de memória: use suas palavras.</p>";
    h += m.exercicios.map(function (e, i) {
      var key = m.n + "-" + (i + 1), salvo = estado.exercicios[key];
      return '<div class="cartao exercicio"><span class="tipo">' + esc(e.tipo) + (exFeito(key) ? ' <span class="check">✓</span>' : "") + "</span>" +
        '<p class="enunciado">' + inline(esc(e.enunciado)) + "</p>" +
        campo("exercicios|" + key, salvo && salvo.texto, "", "Sua resposta…") +
        revelar("Ver comentário",
          '<div class="pontos"><b>Uma boa resposta deveria tocar em:</b><ul>' + e.pontos.map(function (p) { return "<li>" + inline(esc(p)) + "</li>"; }).join("") + "</ul></div>" + fmt(e.comentario),
          "ex:" + key) + "</div>";
    }).join("");
    var r = estado.reflexoes[m.n];
    h += '<div class="cartao pense"><span class="rotulo">Diário de reflexão</span><p class="q">' + esc(m.reflexao) + "</p>" +
      campo("reflexoes|" + m.n, r && r.texto, "", "Sua reflexão fica salva no aparelho…") + "</div>";
    var prox = modulo(n + 1);
    h += '<div class="nav-aulas">' + (modulo(n - 1) ? '<a class="botao sec" href="#/modulo/' + (n - 1) + '">‹ Módulo ' + (n - 1) + "</a>" : "") +
      (prox ? '<a class="botao" href="#/modulo/' + prox.n + '">Módulo ' + prox.n + " ›</a>" : '<a class="botao" href="#/arena">Ir para a Arena ›</a>') + "</div>";
    return { html: h, aba: "modulos", titulo: "Módulo " + m.n + ": " + m.titulo };
  }

  function vAula(n, i) {
    var m = modulo(n), a = m && m.aulas[i - 1];
    if (!a) return vNaoEncontrado();
    var num = 0;
    function sec(titulo, corpo, classe) {
      num++;
      return '<section class="secao"><h2><span class="num">' + num + "</span>" + titulo + '</h2><div class="cartao ' + (classe || "") + '">' + corpo + "</div></section>";
    }
    var h = '<div class="migalha"><a href="#/modulos">Módulos</a> › <a href="#/modulo/' + m.n + '">Módulo ' + m.n + "</a> › Aula " + a.id.replace("-", ".") + "</div>" +
      '<span class="rotulo">Aula ' + a.id.replace("-", ".") + "</span><h1>" + esc(a.titulo) + "</h1>";
    h += sec("Situação de abertura", fmt(a.abertura), "abertura");
    h += sec("Pense antes de ler", '<p class="q">' + esc(a.pense.q) + "</p>" +
      campo("pense|" + a.id, estado.pense[a.id] && estado.pense[a.id].texto, "", "O que você responderia? (opcional)") +
      revelar("Mostrar a resposta comentada", fmt(a.pense.r), "pense:" + a.id), "pense");
    h += sec("O raciocínio", fmt(a.raciocinio));
    h += sec("Exemplos e analogias", fmt(a.exemplos));
    h += sec("Comparando visões", '<div class="comparacoes">' + a.comparacao.map(function (c) {
      return '<div class="comp"><b>' + esc(c[0]) + "</b><p>" + inline(esc(c[1])) + "</p></div>";
    }).join("") + "</div>");
    var cont = fmt(a.contestado);
    if (a.niveis) {
      cont += '<h3>Separando os níveis</h3><div class="niveis">' +
        [["fato", "Fato histórico"], ["doutrina", "Doutrina"], ["evidencia", "Evidência"], ["interpretacao", "Interpretação"]].map(function (p) {
          return '<div class="nivel ' + p[0] + '"><b>' + p[1] + "</b><span>" + inline(esc(a.niveis[p[0]])) + "</span></div>";
        }).join("") + "</div>";
    }
    h += sec("Onde isso é contestado", cont, "contestado");
    h += sec("Em resumo", "<p>" + inline(esc(a.resumo)) + "</p>", "resumo");
    var termos = X.glossario.filter(function (g) { return g[2] === a.id; });
    h += '<div class="fontes"><p><strong>Fontes para consultar:</strong> ' + inline(esc(a.fontes)) + "</p>" +
      (termos.length ? "<p><strong>No glossário:</strong> " + termos.map(function (g) { return '<a href="#/glossario?q=' + encodeURIComponent(g[0]) + '">' + esc(g[0]) + "</a>"; }).join(", ") + "</p>" : "") + "</div>";
    var vids = (X.videos || {})[a.id] || [];
    if (vids.length) h += '<div class="fontes"><p><strong>Vídeos sobre o tema:</strong></p><ul>' + vids.map(function (v) {
      return '<li><a href="https://www.youtube.com/watch?v=' + v[0] + '" target="_blank" rel="noopener">▶ ' + esc(v[1]) + "</a></li>"; }).join("") + "</ul></div>";
    var feita = !!estado.aulas[a.id];
    h += '<div class="botoes"><button class="botao ' + (feita ? "ok" : "") + '" type="button" data-acao="concluir" data-id="' + a.id + '">' +
      (feita ? "✓ Aula concluída" : "Marcar como concluída") + "</button></div>";
    var ant = i > 1 ? "#/aula/" + n + "/" + (i - 1) : "#/modulo/" + n;
    var prox = i < m.aulas.length ? "#/aula/" + n + "/" + (i + 1) : "#/modulo/" + n;
    h += '<div class="nav-aulas"><a class="botao sec" href="' + ant + '">‹ ' + (i > 1 ? "Aula anterior" : "Módulo") + "</a>" +
      '<a class="botao" href="' + prox + '">' + (i < m.aulas.length ? "Próxima aula" : "Debate e exercícios") + " ›</a></div>";
    return { html: h, aba: "modulos", titulo: "Aula " + a.id.replace("-", ".") + ": " + a.titulo };
  }

  function vArena() {
    var h = '<span class="rotulo">Prática</span><h1>Arena de Debate</h1><p class="suave">Leia a objeção, escreva a sua resposta e só então abra a resposta espírita, a tréplica crítica e o comentário. Suas respostas ficam salvas para você ver como sua argumentação evolui.</p>';
    h += '<div class="lista">' + X.arena.map(function (o, i) {
      var n = (estado.arena[o.id] || []).length;
      return item("#/arena/" + o.id, "<span class=\"suave\">" + (i + 1) + ".</span> " + esc(primeiraFrase(o.objecao)), esc(o.tema),
        n ? '<span class="tag ok">' + n + (n > 1 ? " respostas" : " resposta") + "</span>" : '<span class="tag">Sem resposta</span>');
    }).join("") + "</div>";
    return { html: h, aba: "arena", titulo: "Arena de Debate" };
  }
  function vArenaItem(id) {
    var o = X.arena.filter(function (x) { return x.id === id; })[0];
    if (!o) return vNaoEncontrado();
    var hist = estado.arena[id] || [], tem = hist.length > 0;
    var h = '<div class="migalha"><a href="#/arena">Arena</a> › ' + esc(o.tema) + "</div><span class=\"rotulo\">Objeção</span>" +
      '<div class="objecao">' + esc(o.objecao) + "</div>";
    h += '<div class="cartao"><h3>Sua resposta</h3>' +
      campo("arenaRascunho|" + id, estado.arenaRascunho[id] && estado.arenaRascunho[id].texto, "", "Responda à objeção com o melhor argumento que conseguir…") +
      '<div class="botoes"><button class="botao" type="button" data-acao="arena-salvar" data-id="' + id + '">Salvar resposta</button></div>' +
      (tem ? '<h3>Suas respostas anteriores</h3><div class="historico">' + hist.slice().reverse().map(function (e) {
        return '<div class="entrada"><time>' + data(e.data) + "</time><p>" + esc(e.texto) + "</p></div>";
      }).join("") + "</div>" : "") + "</div>";
    var trava = tem ? "" : "bloqueado";
    var dica = tem ? "" : ' <span class="pequeno suave">(salve uma resposta para abrir)</span>';
    h += revelar("Resposta espírita" + dica, fmt(o.resposta), "arena:" + id + ":r", trava) +
      revelar("Tréplica crítica" + dica, fmt(o.treplica), "arena:" + id + ":t", trava) +
      revelar("Comentário: a lógica de cada lado" + dica, fmt(o.comentario), "arena:" + id + ":c", trava);
    h += '<p class="fontes">Para aprofundar: ' + linkAula(o.aula) + "</p>";
    var idx = X.arena.indexOf(o), prox = X.arena[idx + 1];
    h += '<div class="nav-aulas"><a class="botao sec" href="#/arena">‹ Todas</a>' + (prox ? '<a class="botao" href="#/arena/' + prox.id + '">Próxima objeção ›</a>' : "") + "</div>";
    return { html: h, aba: "arena", titulo: "Arena: " + o.tema };
  }

  function vCasos() {
    var h = '<span class="rotulo">Prática</span><h1>Estudos de caso</h1><p class="suave">Situações reais ou realistas para analisar por vários ângulos. Escreva sua análise primeiro; depois compare com os ângulos e o comentário.</p>';
    h += '<div class="lista">' + X.casos.map(function (c) {
      var feito = estado.casos[c.id] && estado.casos[c.id].texto;
      return item("#/caso/" + c.id, esc(c.titulo), esc(primeiraFrase(c.situacao)), feito ? '<span class="tag ok">Analisado</span>' : '<span class="tag">A analisar</span>');
    }).join("") + "</div>";
    return { html: h, aba: "casos", titulo: "Estudos de caso" };
  }
  function vCaso(id) {
    var c = X.casos.filter(function (x) { return x.id === id; })[0];
    if (!c) return vNaoEncontrado();
    var h = '<div class="migalha"><a href="#/casos">Estudos de caso</a></div><span class="rotulo">Estudo de caso</span><h1>' + esc(c.titulo) + "</h1>" +
      '<div class="cartao abertura">' + fmt(c.situacao) + "</div>" +
      '<div class="cartao"><h3>Para pensar</h3><ul>' + c.perguntas.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
      campo("casos|" + id, estado.casos[id] && estado.casos[id].texto, "Sua análise", "Analise o caso com suas palavras…") + "</div>";
    h += revelar("Ver os ângulos", '<div class="comparacoes">' + c.angulos.map(function (a) {
      return '<div class="comp"><b>' + esc(a[0]) + "</b><p>" + inline(esc(a[1])) + "</p></div>";
    }).join("") + "</div>", "caso:" + id + ":a");
    h += revelar("Ver comentário", fmt(c.comentario), "caso:" + id + ":c");
    h += '<p class="fontes">Aulas relacionadas: ' + c.aulas.map(linkAula).join("; ") + "</p>";
    var idx = X.casos.indexOf(c), prox = X.casos[idx + 1];
    h += '<div class="nav-aulas"><a class="botao sec" href="#/casos">‹ Todos</a>' + (prox ? '<a class="botao" href="#/caso/' + prox.id + '">Próximo caso ›</a>' : "") + "</div>";
    return { html: h, aba: "casos", titulo: c.titulo };
  }

  function vGlossario(q) {
    var h = '<span class="rotulo">Consulta</span><h1>Glossário</h1><p class="suave">Para consultar, não para decorar. Cada termo leva à aula em que aparece.</p>' +
      '<input type="search" id="busca" placeholder="Buscar termo ou explicação…" value="' + esc(q || "") + '" aria-label="Buscar no glossário">' +
      '<p class="pequeno suave" id="busca-info"></p><div id="termos">' +
      X.glossario.slice().sort(function (a, b) { return a[0].localeCompare(b[0], "pt-BR"); }).map(function (g) {
        return '<div class="termo" data-busca="' + esc((g[0] + " " + g[1]).toLowerCase()) + '"><h3>' + esc(g[0]) + "</h3><p>" + esc(g[1]) + "</p>" + linkAula(g[2]) + "</div>";
      }).join("") + "</div>";
    return { html: h, aba: "", titulo: "Glossário", depois: filtrarGlossario };
  }
  function semAcento(s) { return s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s; }
  function filtrarGlossario() {
    var doc = global.document; if (!doc) return;
    var campoBusca = doc.getElementById("busca"); if (!campoBusca) return;
    var q = semAcento(campoBusca.value.trim().toLowerCase()), n = 0;
    Array.prototype.forEach.call(doc.querySelectorAll(".termo"), function (el) {
      var ok = !q || semAcento(el.getAttribute("data-busca")).indexOf(q) >= 0;
      el.style.display = ok ? "" : "none"; if (ok) n++;
    });
    doc.getElementById("busca-info").textContent = q ? n + " termo(s) encontrado(s)" : X.glossario.length + " termos";
  }

  function vLinha() {
    var h = '<span class="rotulo">Contexto</span><h1>Linha do tempo</h1><p class="suave">Datas como contexto narrativo, não para decorar: cada evento vem com uma frase sobre por que ele importa.</p><ol class="tempo">' +
      X.linha.map(function (e) {
        return '<li><span class="ano">' + esc(e[0]) + '</span><span class="evento">' + esc(e[1]) + '</span><span class="porque">' + esc(e[2]) + "</span></li>";
      }).join("") + "</ol>";
    return { html: h, aba: "", titulo: "Linha do tempo" };
  }
  function vBiblio() {
    var h = '<span class="rotulo">Consulta</span><h1>Bibliografia comentada</h1><p class="suave">Fontes primárias, estudos acadêmicos e críticas, com o que cada obra ajuda a entender.</p>';
    X.bibliografia.forEach(function (g) {
      h += "<h2>" + esc(g.grupo) + '</h2><div class="cartao">' + g.itens.map(function (b) {
        return '<div class="termo"><h3>' + esc(b[0]) + "</h3><p>" + esc(b[1]) + "</p></div>";
      }).join("") + "</div>";
    });
    return { html: h, aba: "", titulo: "Bibliografia" };
  }

  function vDiario() {
    var h = '<span class="rotulo">Seu espaço</span><h1>Diário de reflexão</h1><p class="suave">Ao fim de cada módulo há uma pergunta aberta. Suas respostas ficam salvas neste aparelho; você pode editá-las aqui.</p>';
    h += C.modulos.map(function (m) {
      var r = estado.reflexoes[m.n];
      return '<div class="cartao"><span class="rotulo">Módulo ' + m.n + " — " + esc(m.titulo) + "</span><p><strong>" + esc(m.reflexao) + "</strong></p>" +
        campo("reflexoes|" + m.n, r && r.texto, "", "Ainda não escrita…") + (r && r.data ? '<p class="pequeno suave">Última edição: ' + data(r.data) + "</p>" : "") + "</div>";
    }).join("");
    return { html: h, aba: "", titulo: "Diário de reflexão" };
  }

  function vProgresso() {
    var ta = totalAulas(), af = C.modulos.reduce(function (s, m) { return s + aulasFeitas(m); }, 0);
    var te = totalExercicios(), ef = 0;
    C.modulos.forEach(function (m) { m.exercicios.forEach(function (e, i) { if (exFeito(m.n + "-" + (i + 1))) ef++; }); });
    var ar = X.arena.filter(function (o) { return (estado.arena[o.id] || []).length; }).length;
    var rf = C.modulos.filter(function (m) { return estado.reflexoes[m.n] && estado.reflexoes[m.n].texto; }).length;
    var cs = X.casos.filter(function (c) { return estado.casos[c.id] && estado.casos[c.id].texto; }).length;
    var h = '<span class="rotulo">Seu percurso</span><h1>Progresso</h1><p class="suave">Tudo fica salvo só neste aparelho e neste navegador. Use a exportação para guardar uma cópia ou levar para outro aparelho.</p>' +
      '<div class="grade-stats">' +
      stat(af + "/" + ta, "aulas concluídas") + stat(ef + "/" + te, "exercícios feitos") +
      stat(ar + "/" + X.arena.length, "objeções respondidas") + stat(rf + "/" + C.modulos.length, "reflexões escritas") + "</div>" +
      '<p class="pequeno suave">Estudos de caso analisados: ' + cs + "/" + X.casos.length + "</p>";
    h += "<h2>Por módulo</h2>" + listaModulos();
    h += '<div class="cartao"><h2>Seus dados</h2><p class="pequeno">Exporte um arquivo com aulas concluídas, respostas, reflexões e análises. Para restaurar, importe o mesmo arquivo.</p>' +
      '<div class="botoes"><button class="botao" type="button" data-acao="exportar">Exportar progresso</button>' +
      '<button class="botao sec" type="button" data-acao="importar">Importar progresso</button>' +
      '<button class="botao sec" type="button" data-acao="apagar">Apagar tudo</button></div>' +
      '<input type="file" id="arquivo-import" accept="application/json,.json" hidden></div>';
    return { html: h, aba: "progresso", titulo: "Progresso" };
  }
  function stat(v, r) { return '<div class="stat"><b>' + v + "</b><span>" + r + "</span></div>"; }

  function vNaoEncontrado() {
    return { html: '<h1>Página não encontrada</h1><p>Este endereço não existe no curso.</p><p><a class="botao" href="#/">Voltar ao início</a></p>', aba: "", titulo: "Não encontrado" };
  }

  /* ---------- Roteador ---------- */
  function rotear(hash) {
    var h = (hash || "").replace(/^#\/?/, ""), q = "";
    var iq = h.indexOf("?");
    if (iq >= 0) { q = h.slice(iq + 1); h = h.slice(0, iq); }
    var p = h.split("/").filter(Boolean);
    var params = {};
    q.split("&").forEach(function (kv) { var a = kv.split("="); if (a[0]) { try { params[a[0]] = decodeURIComponent(a[1] || ""); } catch (e) { params[a[0]] = a[1]; } } });
    switch (p[0]) {
      case undefined: return vInicio();
      case "modulos": return vModulos();
      case "modulo": return vModulo(+p[1]);
      case "aula": return vAula(+p[1], +p[2]);
      case "arena": return p[1] ? vArenaItem(p[1]) : vArena();
      case "casos": return vCasos();
      case "caso": return vCaso(p[1]);
      case "glossario": return vGlossario(params.q);
      case "linha": return vLinha();
      case "bibliografia": return vBiblio();
      case "diario": return vDiario();
      case "progresso": return vProgresso();
      default: return vNaoEncontrado();
    }
  }

  /* ---------- Interface (somente no navegador) ---------- */
  var timerAviso;
  function aviso(msg) {
    var el = global.document && global.document.getElementById("aviso");
    if (!el) return;
    el.textContent = msg; el.classList.add("visivel");
    clearTimeout(timerAviso); timerAviso = setTimeout(function () { el.classList.remove("visivel"); }, 2600);
  }

  function render() {
    var doc = global.document, main = doc.getElementById("conteudo");
    var r = rotear(global.location.hash);
    main.innerHTML = r.html;
    doc.title = r.titulo + " · ESPIRITISMO";
    Array.prototype.forEach.call(doc.querySelectorAll(".abas a"), function (a) { a.classList.toggle("ativo", a.getAttribute("data-aba") === r.aba); });
    var base = (global.location.hash || "#/").split("?")[0];
    Array.prototype.forEach.call(doc.querySelectorAll(".menu a"), function (a) { a.classList.toggle("ativo", a.getAttribute("href") === base); });
    fecharMenu();
    global.scrollTo(0, 0);
    try { main.focus({ preventScroll: true }); } catch (e) { main.focus(); }
    if (r.depois) r.depois();
  }

  function fecharMenu() {
    var m = global.document.getElementById("menu"), b = global.document.getElementById("btn-menu");
    m.classList.remove("aberto"); b.setAttribute("aria-expanded", "false");
  }

  var timers = {};
  function aoDigitar(el) {
    var chave = el.getAttribute("data-campo"), partes = chave.split("|"), loja = partes[0], id = partes[1];
    if (loja === "reflexoes-deb") { loja = "reflexoes"; id = "deb" + id; }
    clearTimeout(timers[chave]);
    timers[chave] = setTimeout(function () {
      estado[loja][id] = { texto: el.value, data: new Date().toISOString() };
      var ok = salvar();
      var ind = global.document.querySelector('[data-salvo="' + chave.replace(/"/g, '\\"') + '"]');
      if (ind) ind.textContent = ok ? "Salvo no aparelho ✓" : "Não salvo (armazenamento indisponível)";
    }, 450);
  }

  function aoClicar(ev) {
    var btn = ev.target.closest("[data-acao]");
    if (!btn) return;
    var acao = btn.getAttribute("data-acao"), id = btn.getAttribute("data-id");
    if (acao === "concluir") {
      estado.aulas[id] = !estado.aulas[id]; salvar();
      btn.classList.toggle("ok", !!estado.aulas[id]);
      btn.textContent = estado.aulas[id] ? "✓ Aula concluída" : "Marcar como concluída";
      aviso(estado.aulas[id] ? "Aula marcada como concluída" : "Marcação removida");
    } else if (acao === "arena-salvar") {
      var r = estado.arenaRascunho[id], ta = global.document.querySelector('[data-campo="arenaRascunho|' + id + '"]');
      var texto = (ta ? ta.value : (r && r.texto) || "").trim();
      if (texto.length < 15) { aviso("Escreva uma resposta um pouco mais completa antes de salvar."); return; }
      (estado.arena[id] = estado.arena[id] || []).push({ texto: texto, data: new Date().toISOString() });
      delete estado.arenaRascunho[id]; salvar(); render();
      aviso("Resposta salva. Agora você pode abrir os argumentos.");
    } else if (acao === "exportar") {
      try {
        var blob = new Blob([JSON.stringify(estado, null, 2)], { type: "application/json" });
        var a = global.document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = "progresso-curso-espiritismo.json";
        global.document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      } catch (e) { aviso("Não foi possível exportar neste navegador."); }
    } else if (acao === "importar") {
      global.document.getElementById("arquivo-import").click();
    } else if (acao === "apagar") {
      if (btn.getAttribute("data-confirmar") !== "1") {
        btn.setAttribute("data-confirmar", "1"); btn.textContent = "Toque de novo para confirmar";
        setTimeout(function () { if (btn.isConnected) { btn.removeAttribute("data-confirmar"); btn.textContent = "Apagar tudo"; } }, 4000);
        return;
      }
      var tema = estado.tema; estado = normalizar({}); if (tema) estado.tema = tema; salvar(); render(); aviso("Progresso apagado");
    }
  }

  function aoAlternar(ev) {
    var d = ev.target;
    if (!d || d.tagName !== "DETAILS") return;
    if (d.open && d.classList.contains("bloqueado")) { d.open = false; aviso("Escreva e salve sua resposta antes de ver os argumentos."); return; }
    var k = d.getAttribute("data-visto");
    if (d.open && k && !estado.vistos[k]) { estado.vistos[k] = true; salvar(); }
  }

  function aoImportar(ev) {
    var f = ev.target.files && ev.target.files[0];
    if (!f) return;
    var leitor = new FileReader();
    leitor.onload = function () {
      try {
        var dados = JSON.parse(leitor.result);
        if (!dados || typeof dados !== "object" || !dados.aulas) throw new Error("formato");
        estado = normalizar(dados); salvar(); render(); aviso("Progresso importado");
      } catch (e) { aviso("Arquivo inválido: não parece um progresso deste curso."); }
    };
    leitor.readAsText(f);
  }

  function aplicarTema(t) { global.document.documentElement.setAttribute("data-tema", t); }

  function iniciar() {
    var doc = global.document;
    if (!estado.tema) estado.tema = doc.documentElement.getAttribute("data-tema") || "claro";
    aplicarTema(estado.tema);
    doc.getElementById("btn-tema").addEventListener("click", function () {
      estado.tema = estado.tema === "escuro" ? "claro" : "escuro"; aplicarTema(estado.tema); salvar();
    });
    doc.getElementById("btn-menu").addEventListener("click", function () {
      var m = doc.getElementById("menu"), aberto = m.classList.toggle("aberto");
      this.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    doc.addEventListener("click", function (ev) {
      var m = doc.getElementById("menu");
      if (m.classList.contains("aberto") && !ev.target.closest("#menu") && !ev.target.closest("#btn-menu")) fecharMenu();
    });
    doc.addEventListener("keydown", function (ev) { if (ev.key === "Escape") fecharMenu(); });
    var main = doc.getElementById("conteudo");
    main.addEventListener("input", function (ev) {
      if (ev.target.matches("textarea[data-campo]")) aoDigitar(ev.target);
      if (ev.target.id === "busca") filtrarGlossario();
    });
    main.addEventListener("click", aoClicar);
    main.addEventListener("toggle", aoAlternar, true);
    main.addEventListener("change", function (ev) { if (ev.target.id === "arquivo-import") aoImportar(ev); });
    global.addEventListener("hashchange", render);
    render();
    if ("serviceWorker" in global.navigator) {
      global.addEventListener("load", function () {
        global.navigator.serviceWorker.register('../sw.js',{scope:'../'}).catch(function () { /* sem offline, segue normal */ });
      });
    }
  }

  global.APP = { rotear: rotear, fmt: fmt };
  if (global.document && global.document.getElementById("conteudo")) iniciar();
})(typeof window !== "undefined" ? window : globalThis);
