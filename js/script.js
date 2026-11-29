// ==========================================
// Elos - Script principal
// Cada parte só roda se o elemento existir na página
// ==========================================

// Os dados fictícios (instituições, doações e notificações) estão em dados.js

// As doações que o usuário faz pelo site ficam salvas no navegador
// e aparecem antes das doações de exemplo
function carregarDoacoes() {
  let novas = localStorage.getItem("novasDoacoes");
  if (novas == null) {
    return doacoesPadrao;
  }
  return JSON.parse(novas).concat(doacoesPadrao);
}

function salvarNovaDoacao(doacao) {
  let novas = localStorage.getItem("novasDoacoes");
  let lista = [];
  if (novas != null) {
    lista = JSON.parse(novas);
  }
  lista.unshift(doacao);
  localStorage.setItem("novasDoacoes", JSON.stringify(lista));
}

// Só aceita e-mail que termina com @gmail.com ou @hotmail.com
function emailValido(email) {
  email = email.trim().toLowerCase();
  if (email.endsWith("@gmail.com") || email.endsWith("@hotmail.com")) {
    return true;
  } else {
    return false;
  }
}

// Retorna o caminho do ícone de cada categoria (arquivos da pasta img)
function iconeCategoria(categoria) {
  categoria = categoria.toLowerCase();
  if (categoria == "alimentos") return "img/food-restaurant.svg";
  if (categoria == "roupas") return "img/t-shirt.svg";
  if (categoria == "higiene") return "img/toilet-paper.svg";
  if (categoria == "escolares") return "img/book.svg";
  return "img/donate.svg";
}

// Procura uma instituição pelo id
function procurarInstituicao(id) {
  for (let i = 0; i < instituicoes.length; i++) {
    if (instituicoes[i].id == id) {
      return instituicoes[i];
    }
  }
  return null;
}

// Retorna a cor do badge de acordo com o status
function corStatus(status) {
  if (status == "Entregue") return "text-bg-success";
  if (status == "Em andamento") return "text-bg-warning";
  return "text-bg-danger";
}

// Monta o HTML de uma doação na lista
function htmlDoacao(doacao) {
  return `
    <li class="list-group-item d-flex align-items-center gap-3 py-3">
      <img src="${iconeCategoria(doacao.categoria)}" class="icone-img icone-lista" alt="">
      <div class="flex-grow-1">
        <strong>${doacao.categoria}</strong> - ${doacao.instituicao}<br>
        <small class="text-muted">${doacao.descricao} · ${doacao.data}</small>
      </div>
      <span class="badge ${corStatus(doacao.status)}">${doacao.status}</span>
    </li>`;
}

// Mostra ou tira o erro de um campo (usa as classes do Bootstrap)
function marcarCampo(campo, valido) {
  if (valido) {
    campo.classList.remove("is-invalid");
  } else {
    campo.classList.add("is-invalid");
  }
}


// ==========================================
// PÁGINA INICIAL - barra de busca
// ==========================================
let formBuscaHome = document.getElementById("form-busca-home");
if (formBuscaHome) {
  formBuscaHome.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let texto = document.getElementById("campo-busca-home").value;
    window.location.href = "busca.html?busca=" + texto;
  });
}


// ==========================================
// PÁGINA DE BUSCA - filtros e resultados
// ==========================================
let listaResultados = document.getElementById("lista-resultados");
if (listaResultados) {
  let campoBusca = document.getElementById("campo-busca");
  let filtroEstado = document.getElementById("filtro-estado");
  let filtroCidade = document.getElementById("filtro-cidade");
  let checkCategorias = document.querySelectorAll(".filtro-categoria");
  let checkTipos = document.querySelectorAll(".filtro-tipo");

  // Se veio da página inicial, já preenche a busca ou marca a categoria
  let parametros = new URLSearchParams(window.location.search);
  if (parametros.get("busca")) {
    campoBusca.value = parametros.get("busca");
  }
  for (let i = 0; i < checkCategorias.length; i++) {
    if (checkCategorias[i].value == parametros.get("categoria")) {
      checkCategorias[i].checked = true;
    }
  }
  for (let i = 0; i < checkTipos.length; i++) {
    if (checkTipos[i].value == parametros.get("tipo")) {
      checkTipos[i].checked = true;
    }
  }

  // Monta a lista de estados que têm alguma instituição
  let estados = [];
  for (let i = 0; i < instituicoes.length; i++) {
    if (!estados.includes(instituicoes[i].estado)) {
      estados.push(instituicoes[i].estado);
    }
  }
  estados.sort();
  for (let i = 0; i < estados.length; i++) {
    filtroEstado.innerHTML += `<option>${estados[i]}</option>`;
  }

  // Monta a lista de cidades (só as do estado escolhido)
  function preencherCidades() {
    let estado = filtroEstado.value;
    let cidades = [];
    for (let i = 0; i < instituicoes.length; i++) {
      let inst = instituicoes[i];
      if ((estado == "" || inst.estado == estado) && !cidades.includes(inst.cidade)) {
        cidades.push(inst.cidade);
      }
    }
    cidades.sort();
    let html = '<option value="">Todas</option>';
    for (let i = 0; i < cidades.length; i++) {
      html += `<option>${cidades[i]}</option>`;
    }
    filtroCidade.innerHTML = html;
  }
  preencherCidades();

  function filtrar() {
    let texto = campoBusca.value.toLowerCase();
    let estado = filtroEstado.value;
    let cidade = filtroCidade.value;

    // Pega as categorias e tipos marcados
    let categoriasMarcadas = [];
    for (let i = 0; i < checkCategorias.length; i++) {
      if (checkCategorias[i].checked) categoriasMarcadas.push(checkCategorias[i].value);
    }
    let tiposMarcados = [];
    for (let i = 0; i < checkTipos.length; i++) {
      if (checkTipos[i].checked) tiposMarcados.push(checkTipos[i].value);
    }

    let html = "";
    let quantidade = 0;

    for (let i = 0; i < instituicoes.length; i++) {
      let inst = instituicoes[i];

      // Confere cada filtro
      let passaTexto = inst.nome.toLowerCase().includes(texto) ||
                       inst.descricao.toLowerCase().includes(texto) ||
                       inst.cidade.toLowerCase().includes(texto) ||
                       inst.tipo.toLowerCase().includes(texto) ||
                       inst.categorias.join(" ").includes(texto);
      let passaEstado = estado == "" || inst.estado == estado;
      let passaCidade = cidade == "" || inst.cidade == cidade;
      let passaTipo = tiposMarcados.length == 0 || tiposMarcados.includes(inst.tipo);
      let passaCategoria = categoriasMarcadas.length == 0;
      for (let j = 0; j < categoriasMarcadas.length; j++) {
        if (inst.categorias.includes(categoriasMarcadas[j])) passaCategoria = true;
      }

      if (passaTexto && passaEstado && passaCidade && passaTipo && passaCategoria) {
        quantidade++;
        html += `
          <div class="col-lg-6">
            <div class="card h-100">
              <div class="row g-0 h-100">
                <div class="col-4"><div class="imagem-falsa h-100"><img src="${iconeCategoria(inst.categorias[0])}" class="icone-img" alt=""></div></div>
                <div class="col-8">
                  <div class="card-body d-flex flex-column h-100">
                    <h5 class="card-title mb-1">${inst.nome}</h5>
                    <span class="badge badge-elos mb-2 align-self-start">${inst.tipo}</span>
                    <p class="card-text text-muted small">${inst.descricao}</p>
                    <p class="text-muted small"><i class="bi bi-geo-alt-fill"></i> ${inst.cidade} - ${inst.estado}</p>
                    <a href="instituicao.html?id=${inst.id}" class="btn btn-elos btn-sm mt-auto align-self-end">Ver detalhes</a>
                  </div>
                </div>
              </div>
            </div>
          </div>`;
      }
    }

    if (quantidade == 0) {
      html = '<p class="text-muted">Nenhum resultado encontrado. Tente tirar algum filtro.</p>';
    }

    listaResultados.innerHTML = html;
    document.getElementById("titulo-resultados").textContent = "Resultados da busca (" + quantidade + ")";
  }

  // Filtra de novo sempre que o usuário mexer em algo
  campoBusca.addEventListener("input", filtrar);
  filtroEstado.addEventListener("change", function () {
    preencherCidades();
    filtrar();
  });
  filtroCidade.addEventListener("change", filtrar);
  for (let i = 0; i < checkCategorias.length; i++) checkCategorias[i].addEventListener("change", filtrar);
  for (let i = 0; i < checkTipos.length; i++) checkTipos[i].addEventListener("change", filtrar);

  filtrar();
}


// ==========================================
// PÁGINA DA INSTITUIÇÃO
// ==========================================
let instNome = document.getElementById("inst-nome");
if (instNome) {
  let parametros = new URLSearchParams(window.location.search);
  let id = parametros.get("id");
  if (id == null) id = 1;

  // Procura a instituição pelo id
  let inst = procurarInstituicao(id);

  if (inst) {
    instNome.textContent = inst.nome;
    document.title = "Elos - " + inst.nome;
    document.getElementById("inst-tipo").textContent = inst.tipo;
    document.getElementById("inst-descricao").textContent = inst.descricao;
    document.getElementById("inst-local").textContent = inst.cidade + " - " + inst.estado;
    document.getElementById("inst-site").textContent = inst.site;
    document.getElementById("inst-sobre").textContent = inst.sobre;
    document.getElementById("inst-entrega").textContent = inst.entrega;
    document.getElementById("inst-fundacao").textContent = inst.fundacao;
    document.getElementById("inst-atendidos").textContent = inst.atendidos;
    document.getElementById("inst-email").textContent = inst.email;
    document.getElementById("botao-doar").href = "doacao.html?id=" + inst.id;

    let html = "";
    for (let i = 0; i < inst.necessidades.length; i++) {
      let n = inst.necessidades[i];
      let porcentagem = Math.round((n.atual / n.meta) * 100);
      html += `
        <li class="list-group-item d-flex justify-content-between align-items-center gap-3 py-3">
          <img src="${iconeCategoria(n.categoria)}" class="icone-img icone-lista" alt="">
          <div class="flex-grow-1">
            <strong>${n.nome}</strong><br>
            <small class="text-muted">(${n.detalhe})</small>
          </div>
          <div class="text-end">
            <small class="text-muted">${n.atual}/${n.meta}</small>
            <div class="progress mt-1"><div class="progress-bar" style="width: ${porcentagem}%"></div></div>
          </div>
        </li>`;
    }
    document.getElementById("inst-necessidades").innerHTML = html;

    // Lista de campanhas anteriores
    let htmlCampanhas = "";
    for (let i = 0; i < inst.campanhasAnteriores.length; i++) {
      let c = inst.campanhasAnteriores[i];
      htmlCampanhas += `
        <li class="list-group-item px-0">
          <div class="d-flex justify-content-between flex-wrap">
            <strong>${c.nome}</strong>
            <small class="text-muted">${c.data}</small>
          </div>
          <small><i class="bi bi-check-circle text-success"></i> ${c.resultado}</small>
        </li>`;
    }
    if (htmlCampanhas == "") {
      htmlCampanhas = '<li class="list-group-item px-0 text-muted">Nenhuma campanha anterior cadastrada.</li>';
    }
    document.getElementById("inst-campanhas").innerHTML = htmlCampanhas;
  } else {
    instNome.textContent = "Instituição não encontrada";
  }
}


// ==========================================
// PÁGINA DE REGISTRAR DOAÇÃO (3 etapas)
// ==========================================
let passo1 = document.getElementById("passo-1");
if (passo1) {
  let parametros = new URLSearchParams(window.location.search);
  let id = parametros.get("id");
  if (id == null) id = 1;
  let inst = procurarInstituicao(id);
  let nomeInstituicao = inst ? inst.nome : "Instituição";
  document.getElementById("doacao-instituicao").textContent = nomeInstituicao;

  let categoriaEscolhida = "";
  let botoesCategoria = document.querySelectorAll(".opcao-categoria");

  // Quando clica numa categoria, ela fica selecionada
  for (let i = 0; i < botoesCategoria.length; i++) {
    botoesCategoria[i].addEventListener("click", function () {
      for (let j = 0; j < botoesCategoria.length; j++) {
        botoesCategoria[j].classList.remove("selecionado");
      }
      this.classList.add("selecionado");
      categoriaEscolhida = this.dataset.categoria;
      document.getElementById("erro-categoria").textContent = "";
    });
  }

  // Troca a etapa que aparece na tela
  function mostrarPasso(numero) {
    for (let i = 1; i <= 3; i++) {
      document.getElementById("passo-" + i).classList.add("d-none");
      document.getElementById("etapa-" + i).classList.remove("ativa");
    }
    document.getElementById("passo-" + numero).classList.remove("d-none");
    for (let i = 1; i <= numero; i++) {
      document.getElementById("etapa-" + i).classList.add("ativa");
    }
  }

  // Botão Continuar: valida e mostra o resumo
  document.getElementById("botao-continuar").addEventListener("click", function () {
    let campoItem = document.getElementById("tipo-item");
    let entrega = document.querySelector('input[name="entrega"]:checked');
    let tudoCerto = true;

    if (categoriaEscolhida == "") {
      document.getElementById("erro-categoria").textContent = "Escolha uma categoria.";
      tudoCerto = false;
    }
    if (campoItem.value.trim() == "") {
      marcarCampo(campoItem, false);
      tudoCerto = false;
    } else {
      marcarCampo(campoItem, true);
    }
    if (entrega == null) {
      document.getElementById("erro-entrega").textContent = "Escolha como você vai entregar.";
      tudoCerto = false;
    } else {
      document.getElementById("erro-entrega").textContent = "";
    }

    if (tudoCerto) {
      let quantidade = document.getElementById("quantidade").value;
      if (quantidade == "") quantidade = "Não informada";

      document.getElementById("resumo-doacao").innerHTML = `
        <li class="list-group-item"><strong>Instituição:</strong> ${nomeInstituicao}</li>
        <li class="list-group-item"><strong>Categoria:</strong> ${categoriaEscolhida}</li>
        <li class="list-group-item"><strong>Item:</strong> ${campoItem.value}</li>
        <li class="list-group-item"><strong>Quantidade:</strong> ${quantidade}</li>
        <li class="list-group-item"><strong>Entrega:</strong> ${entrega.value}</li>
        <li class="list-group-item"><strong>Local e orientações:</strong> ${inst ? inst.entrega : ""}</li>`;
      mostrarPasso(2);
    }
  });

  document.getElementById("botao-voltar-passo1").addEventListener("click", function () {
    mostrarPasso(1);
  });

  // Botão Confirmar: salva a doação
  document.getElementById("botao-confirmar").addEventListener("click", function () {
    let hoje = new Date().toLocaleDateString("pt-BR");
    let descricao = document.getElementById("tipo-item").value;
    let quantidade = document.getElementById("quantidade").value;
    if (quantidade != "") {
      descricao = quantidade + " - " + descricao;
    }
    salvarNovaDoacao({ categoria: categoriaEscolhida, instituicao: nomeInstituicao, descricao: descricao, data: hoje, status: "Em andamento" });
    mostrarPasso(3);
  });
}


// ==========================================
// PÁGINA MEU PERFIL - histórico
// ==========================================
let historicoPerfil = document.getElementById("historico-perfil");
if (historicoPerfil) {
  let doacoes = carregarDoacoes();
  let html = "";
  // Mostra só as 3 mais recentes
  for (let i = 0; i < doacoes.length && i < 3; i++) {
    html += htmlDoacao(doacoes[i]);
  }
  historicoPerfil.innerHTML = html;
}


// ==========================================
// PÁGINA MINHAS DOAÇÕES - filtro por status
// ==========================================
let listaDoacoes = document.getElementById("lista-doacoes");
if (listaDoacoes) {
  let botoesFiltro = document.querySelectorAll(".botao-filtro");

  function mostrarDoacoes(status) {
    let doacoes = carregarDoacoes();
    let html = "";
    let quantidade = 0;
    for (let i = 0; i < doacoes.length; i++) {
      if (status == "todas" || doacoes[i].status == status) {
        html += htmlDoacao(doacoes[i]);
        quantidade++;
      }
    }
    if (html == "") {
      html = '<li class="list-group-item text-muted">Nenhuma doação encontrada.</li>';
    }
    listaDoacoes.innerHTML = html;
    document.getElementById("texto-quantidade").textContent = "Mostrando " + quantidade + " doação(ões). Role a lista para ver mais.";
  }

  // Conta quantas doações tem de cada status
  function contarDoacoes() {
    let doacoes = carregarDoacoes();
    let entregues = 0;
    let andamento = 0;
    let canceladas = 0;
    for (let i = 0; i < doacoes.length; i++) {
      if (doacoes[i].status == "Entregue") entregues++;
      if (doacoes[i].status == "Em andamento") andamento++;
      if (doacoes[i].status == "Cancelada") canceladas++;
    }
    document.getElementById("total-todas").textContent = doacoes.length;
    document.getElementById("total-entregue").textContent = entregues;
    document.getElementById("total-andamento").textContent = andamento;
    document.getElementById("total-cancelada").textContent = canceladas;
  }

  for (let i = 0; i < botoesFiltro.length; i++) {
    botoesFiltro[i].addEventListener("click", function () {
      for (let j = 0; j < botoesFiltro.length; j++) {
        botoesFiltro[j].classList.remove("active");
      }
      this.classList.add("active");
      mostrarDoacoes(this.dataset.status);
    });
  }

  contarDoacoes();
  mostrarDoacoes("todas");
}


// ==========================================
// PÁGINA CADASTRAR ENTIDADE
// ==========================================
let formEntidade = document.getElementById("form-entidade");
if (formEntidade) {
  let campoCep = document.getElementById("cep");

  // Busca o endereço pelo CEP usando a API do ViaCEP
  document.getElementById("botao-buscar-cep").addEventListener("click", function () {
    let cep = campoCep.value;

    if (cep.length != 8 || isNaN(cep)) {
      document.getElementById("erro-cep").textContent = "CEP não validado. Digite 8 números.";
      marcarCampo(campoCep, false);
      return;
    }

    fetch("https://viacep.com.br/ws/" + cep + "/json/")
      .then(function (resposta) {
        return resposta.json();
      })
      .then(function (dados) {
        if (dados.erro) {
          document.getElementById("erro-cep").textContent = "CEP não encontrado.";
          marcarCampo(campoCep, false);
        } else {
          marcarCampo(campoCep, true);
          document.getElementById("logradouro").value = dados.logradouro;
          document.getElementById("bairro").value = dados.bairro;
          document.getElementById("cidade").value = dados.localidade;
          document.getElementById("estado").value = dados.uf;
        }
      })
      .catch(function () {
        document.getElementById("erro-cep").textContent = "Não foi possível buscar o CEP agora.";
        marcarCampo(campoCep, false);
      });
  });

  // Validação ao clicar em Cadastrar
  formEntidade.addEventListener("submit", function (evento) {
    evento.preventDefault();

    let nome = document.getElementById("nome-instituicao");
    let cnpj = document.getElementById("cnpj");
    let tipo = document.getElementById("tipo-entidade");
    let descricao = document.getElementById("descricao");

    let nomeOk = nome.value.trim() != "";
    let cnpjOk = cnpj.value.length == 14 && !isNaN(cnpj.value);
    let tipoOk = tipo.value != "";
    let descricaoOk = descricao.value.trim() != "";
    let cepOk = campoCep.value.length == 8;

    marcarCampo(nome, nomeOk);
    marcarCampo(cnpj, cnpjOk);
    marcarCampo(tipo, tipoOk);
    marcarCampo(descricao, descricaoOk);
    if (!cepOk) {
      document.getElementById("erro-cep").textContent = "CEP não validado.";
    }
    marcarCampo(campoCep, cepOk);

    if (nomeOk && cnpjOk && tipoOk && descricaoOk && cepOk) {
      document.getElementById("mensagem-sucesso").classList.remove("d-none");
      formEntidade.reset();
      window.scrollTo(0, 0);
    }
  });
}


// ==========================================
// NOME DO USUÁRIO (perfil e menu lateral)
// ==========================================
let nomeSalvo = localStorage.getItem("nomeUsuario");
let emailSalvo = localStorage.getItem("emailUsuario");

// Troca o "Fulano" pelos dados que a pessoa salvou
function mostrarDadosUsuario() {
  let nome = localStorage.getItem("nomeUsuario");
  let email = localStorage.getItem("emailUsuario");
  let cidade = localStorage.getItem("cidadeUsuario");
  let estado = localStorage.getItem("estadoUsuario");

  if (nome != null) {
    let campos = document.querySelectorAll(".nome-usuario");
    for (let i = 0; i < campos.length; i++) {
      campos[i].textContent = nome;
    }
  }
  if (email != null) {
    let campos = document.querySelectorAll(".email-usuario");
    for (let i = 0; i < campos.length; i++) {
      campos[i].textContent = email;
    }
  }
  if (cidade != null && estado != null) {
    let campos = document.querySelectorAll(".local-usuario");
    for (let i = 0; i < campos.length; i++) {
      campos[i].textContent = cidade + " - " + estado;
    }
  }
}

mostrarDadosUsuario();

// Botão Editar do perfil: muda o nome
let botaoEditar = document.getElementById("editar-nome");
if (botaoEditar) {
  botaoEditar.addEventListener("click", function (evento) {
    evento.preventDefault();
    let novoNome = prompt("Digite seu novo nome de usuário:");
    if (novoNome != null && novoNome.trim() != "") {
      localStorage.setItem("nomeUsuario", novoNome.trim());
      location.reload();
    }
  });
}

// Botão Sair: apaga o nome e o e-mail salvos
let linksSair = document.querySelectorAll(".link-sair");
for (let i = 0; i < linksSair.length; i++) {
  linksSair[i].addEventListener("click", function () {
    localStorage.removeItem("nomeUsuario");
    localStorage.removeItem("emailUsuario");
  });
}


// ==========================================
// PÁGINA DE LOGIN / CADASTRO
// ==========================================

// Salva o e-mail e abre a janela que pergunta o nome
function abrirModalNome(email) {
  localStorage.setItem("emailUsuario", email.trim().toLowerCase());
  let modal = new bootstrap.Modal(document.getElementById("modal-nome"));
  modal.show();
}

let formLogin = document.getElementById("form-login");
if (formLogin) {
  // Abre a aba certa de acordo com o final do link (#entrar ou #cadastrar)
  function abrirAbaDoLink() {
    if (window.location.hash == "#cadastrar") {
      bootstrap.Tab.getOrCreateInstance(document.getElementById("tab-cadastrar")).show();
    } else {
      bootstrap.Tab.getOrCreateInstance(document.getElementById("tab-entrar")).show();
    }
  }

  abrirAbaDoLink();

  // Se a pessoa já está no login e clica em Entrar/Cadastrar no menu,
  // a página não recarrega, só muda o #. Por isso escutamos essa mudança.
  window.addEventListener("hashchange", abrirAbaDoLink);

  // Quando clica nas abas do próprio formulário, atualiza o # também
  document.getElementById("tab-entrar").addEventListener("click", function () {
    window.location.hash = "entrar";
  });
  document.getElementById("tab-cadastrar").addEventListener("click", function () {
    window.location.hash = "cadastrar";
  });

  // Mostrar/esconder senha
  document.getElementById("mostrar-senha").addEventListener("click", function () {
    let campoSenha = document.getElementById("login-senha");
    if (campoSenha.type == "password") {
      campoSenha.type = "text";
    } else {
      campoSenha.type = "password";
    }
  });

  // Entrar (o preventDefault impede de enviar com Enter se tiver erro)
  formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let email = document.getElementById("login-email");
    let senha = document.getElementById("login-senha");

    let emailOk = emailValido(email.value);
    let senhaOk = senha.value.length >= 6;
    marcarCampo(email, emailOk);
    marcarCampo(senha, senhaOk);

    if (emailOk && senhaOk) {
      abrirModalNome(email.value);
    }
  });

  // Criar conta
  document.getElementById("form-cadastro").addEventListener("submit", function (evento) {
    evento.preventDefault();
    let email = document.getElementById("cad-email");
    let senha = document.getElementById("cad-senha");

    let emailOk = emailValido(email.value);
    let senhaOk = senha.value.length >= 6;
    marcarCampo(email, emailOk);
    marcarCampo(senha, senhaOk);

    if (emailOk && senhaOk) {
      abrirModalNome(email.value);
    }
  });

  // Quando a pessoa volta a digitar, o aviso vermelho some
  let camposLogin = document.querySelectorAll("#login-email, #login-senha, #cad-email, #cad-senha, #nome-usuario");
  for (let i = 0; i < camposLogin.length; i++) {
    camposLogin[i].addEventListener("input", function () {
      this.classList.remove("is-invalid");
    });
  }

  // Se já tiver um nome salvo, já deixa preenchido no modal
  if (nomeSalvo != null) {
    document.getElementById("nome-usuario").value = nomeSalvo;
  }

  // Formulário do modal: salva o nome e vai para o perfil
  document.getElementById("form-nome").addEventListener("submit", function (evento) {
    evento.preventDefault();
    let nome = document.getElementById("nome-usuario");

    if (nome.value.trim() == "") {
      marcarCampo(nome, false);
    } else {
      localStorage.setItem("nomeUsuario", nome.value.trim());
      window.location.href = "perfil.html";
    }
  });
}


// ==========================================
// NOTIFICAÇÕES
// ==========================================
// Ícone e cor de cada tipo de notificação (ícones do Bootstrap Icons)
function iconeNotificacao(tipo) {
  if (tipo == "sucesso") return "bi-check-circle-fill text-success";
  if (tipo == "emergencia") return "bi-exclamation-triangle-fill text-danger";
  if (tipo == "local") return "bi-geo-alt-fill text-warning";
  if (tipo == "cancelada") return "bi-x-circle-fill text-danger";
  return "bi-info-circle-fill text-info";
}

// Lista com os ids das notificações já lidas
function carregarLidas() {
  let lidas = localStorage.getItem("notificacoesLidas");
  if (lidas == null) {
    return [6, 7, 8, 9]; // no começo só as mais antigas estão lidas
  }
  return JSON.parse(lidas);
}

function salvarLidas(lista) {
  localStorage.setItem("notificacoesLidas", JSON.stringify(lista));
}

// Confere se o usuário desligou esse tipo de aviso nas Configurações
function notificacaoAtiva(notificacao) {
  if (localStorage.getItem(notificacao.grupo) == "false") {
    return false;
  }
  return true;
}

// Mostra a quantidade de não lidas no menu lateral (em todas as páginas)
function atualizarContador() {
  let lidas = carregarLidas();
  let total = 0;
  for (let i = 0; i < notificacoes.length; i++) {
    if (notificacaoAtiva(notificacoes[i]) && !lidas.includes(notificacoes[i].id)) {
      total++;
    }
  }
  let contadores = document.querySelectorAll(".contador-notificacoes");
  for (let i = 0; i < contadores.length; i++) {
    if (total > 0) {
      contadores[i].textContent = total;
    } else {
      contadores[i].textContent = ""; // badge vazio some sozinho no Bootstrap
    }
  }
}

atualizarContador();

let listaNotificacoes = document.getElementById("lista-notificacoes");
if (listaNotificacoes) {
  let filtroAtual = "todas";

  function mostrarNotificacoes() {
    let lidas = carregarLidas();
    let html = "";

    for (let i = 0; i < notificacoes.length; i++) {
      let n = notificacoes[i];
      let lida = lidas.includes(n.id);

      if (!notificacaoAtiva(n)) continue;
      if (filtroAtual == "naolidas" && lida) continue;

      let classeNova = "";
      let etiqueta = "";
      if (!lida) {
        classeNova = "notificacao-nova";
        etiqueta = '<span class="badge text-bg-success ms-2">Nova</span>';
      }

      let linkHtml = "";
      if (n.link != "") {
        linkHtml = `<a href="${n.link}" class="small">Ver mais</a>`;
      }

      html += `
        <div class="list-group-item d-flex gap-3 py-3 notificacao ${classeNova}" data-id="${n.id}">
          <i class="bi ${iconeNotificacao(n.tipo)} fs-4"></i>
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between flex-wrap">
              <strong>${n.titulo}${etiqueta}</strong>
              <small class="text-muted">${n.data}</small>
            </div>
            <p class="mb-1">${n.texto}</p>
            ${linkHtml}
          </div>
        </div>`;
    }

    if (html == "") {
      html = '<div class="list-group-item text-muted py-4 text-center">Nenhuma notificação por aqui.</div>';
    }
    listaNotificacoes.innerHTML = html;

    // Clicar numa notificação marca como lida
    let itens = document.querySelectorAll(".notificacao");
    for (let i = 0; i < itens.length; i++) {
      itens[i].addEventListener("click", function () {
        let id = Number(this.dataset.id);
        let lidas = carregarLidas();
        if (!lidas.includes(id)) {
          lidas.push(id);
          salvarLidas(lidas);
          mostrarNotificacoes();
          atualizarContador();
        }
      });
    }
  }

  // Botão "Marcar todas como lidas"
  document.getElementById("marcar-todas").addEventListener("click", function () {
    let todas = [];
    for (let i = 0; i < notificacoes.length; i++) {
      todas.push(notificacoes[i].id);
    }
    salvarLidas(todas);
    mostrarNotificacoes();
    atualizarContador();
  });

  // Filtro Todas / Não lidas
  let botoesNotif = document.querySelectorAll(".botao-filtro-notif");
  for (let i = 0; i < botoesNotif.length; i++) {
    botoesNotif[i].addEventListener("click", function () {
      for (let j = 0; j < botoesNotif.length; j++) {
        botoesNotif[j].classList.remove("active");
      }
      this.classList.add("active");
      filtroAtual = this.dataset.filtro;
      mostrarNotificacoes();
    });
  }

  mostrarNotificacoes();
}


// ==========================================
// CONFIGURAÇÕES
// ==========================================
let formConfig = document.getElementById("form-config");
if (formConfig) {
  let campoNome = document.getElementById("config-nome");
  let campoEmail = document.getElementById("config-email");
  let campoCidade = document.getElementById("config-cidade");
  let campoEstado = document.getElementById("config-estado");
  let switchTema = document.getElementById("switch-tema");

  // Ids dos switches que são salvos no navegador
  let opcoes = ["notifEmergencia", "notifDoacoes", "notifPerto", "notifEmail", "privNome"];

  // Preenche o formulário com o que já está salvo
  if (localStorage.getItem("nomeUsuario") != null) campoNome.value = localStorage.getItem("nomeUsuario");
  if (localStorage.getItem("emailUsuario") != null) campoEmail.value = localStorage.getItem("emailUsuario");
  if (localStorage.getItem("cidadeUsuario") != null) campoCidade.value = localStorage.getItem("cidadeUsuario");
  if (localStorage.getItem("estadoUsuario") != null) campoEstado.value = localStorage.getItem("estadoUsuario");

  for (let i = 0; i < opcoes.length; i++) {
    if (localStorage.getItem(opcoes[i]) == "false") {
      document.getElementById(opcoes[i]).checked = false;
    }
  }

  // Modo escuro muda na hora
  switchTema.checked = document.documentElement.getAttribute("data-bs-theme") == "dark";
  switchTema.addEventListener("change", function () {
    if (switchTema.checked) {
      document.documentElement.setAttribute("data-bs-theme", "dark");
      localStorage.setItem("tema", "escuro");
    } else {
      document.documentElement.removeAttribute("data-bs-theme");
      localStorage.setItem("tema", "claro");
    }
    atualizarBotaoTema(); // função do tema.js
  });

  // O aviso vermelho some quando a pessoa digita
  campoNome.addEventListener("input", function () { campoNome.classList.remove("is-invalid"); });
  campoEmail.addEventListener("input", function () { campoEmail.classList.remove("is-invalid"); });

  // Salvar
  formConfig.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let mensagem = document.getElementById("config-salva");
    mensagem.classList.add("d-none");

    let nomeOk = campoNome.value.trim() != "";
    let emailOk = emailValido(campoEmail.value);
    marcarCampo(campoNome, nomeOk);
    marcarCampo(campoEmail, emailOk);

    if (nomeOk && emailOk) {
      localStorage.setItem("nomeUsuario", campoNome.value.trim());
      localStorage.setItem("emailUsuario", campoEmail.value.trim().toLowerCase());

      if (campoCidade.value.trim() != "" && campoEstado.value != "") {
        localStorage.setItem("cidadeUsuario", campoCidade.value.trim());
        localStorage.setItem("estadoUsuario", campoEstado.value);
      }

      for (let i = 0; i < opcoes.length; i++) {
        localStorage.setItem(opcoes[i], document.getElementById(opcoes[i]).checked);
      }

      mostrarDadosUsuario();
      atualizarContador();
      mensagem.classList.remove("d-none");
      window.scrollTo(0, 0);
    }
  });

  // Apagar todos os dados salvos (menos o tema)
  document.getElementById("apagar-dados").addEventListener("click", function () {
    let certeza = confirm("Tem certeza? Isso apaga seus dados, configurações e doações registradas neste navegador.");
    if (certeza) {
      let chaves = ["nomeUsuario", "emailUsuario", "cidadeUsuario", "estadoUsuario",
                    "novasDoacoes", "notificacoesLidas"].concat(opcoes);
      for (let i = 0; i < chaves.length; i++) {
        localStorage.removeItem(chaves[i]);
      }
      alert("Seus dados foram apagados.");
      window.location.href = "login.html";
    }
  });
}
