// ==================================
// 0. ALERTA DINÂMICO (SEM ALERT NATIVO)
// ==================================
function mostrarAlerta(mensagem, tipo) {
    let caixa = document.getElementById("alerta-dinamico");
    if (!caixa) return;
    caixa.textContent = mensagem;
    caixa.className = "alerta-dinamico " + (tipo === "erro" ? "erro" : "sucesso");
    caixa.hidden = false;
}

// ==================================
// 1. MODO ESCURO E MODO CLARO PERSISTENTE
// ==================================
let botaoTema = document.getElementById("tema");

if (botaoTema) {
    if (localStorage.getItem("tema") === "escuro") {
        document.body.classList.add("escuro");
        botaoTema.textContent = "☀️";
    }

    botaoTema.addEventListener("click", function () {
        document.body.classList.toggle("escuro");
        let estaEscuro = document.body.classList.contains("escuro");
        localStorage.setItem("tema", estaEscuro ? "escuro" : "claro");
        botaoTema.textContent = estaEscuro ? "☀️" : "🌙";
        mostrarAlerta(estaEscuro ? "Modo escuro ativado." : "Modo claro ativado.", "sucesso");
    });
}

// ==================================
// 2. BANNER COM FRASES ROTATIVAS
// ==================================
let frases = [
    "Um lugar para conhecer histórias e cultura.",
    "A arte guarda lembranças de diferentes épocas.",
    "Música, cinema, novelas e teatro em um só lugar."
];

let numeroFrase = 0;
let banner = document.getElementById("frase-banner");

if (banner) {
    setInterval(function () {
        numeroFrase++;
        if (numeroFrase >= frases.length) {
            numeroFrase = 0;
        }
        banner.textContent = frases[numeroFrase];
    }, 4000);
}

// ==================================
// 3. BARRA DE PESQUISA / FILTRO INTERATIVO
// ==================================
let pesquisa = document.getElementById("pesquisa");

if (pesquisa) {
    pesquisa.addEventListener("input", function () {
        let palavra = pesquisa.value.toLowerCase();
        let cartoes = document.querySelectorAll(".cartao");

        cartoes.forEach(function (cartao) {
            let texto = cartao.textContent.toLowerCase();
            cartao.style.display = texto.includes(palavra) ? "" : "none";
        });
    });
}

// ==================================
// 4. LISTA DE TAREFAS (SALVA TEXTO E CONCLUSÃO)
// ==================================
let campoTarefa = document.getElementById("nova-tarefa");
let botaoAdicionar = document.getElementById("adicionar");
let lista = document.getElementById("lista-tarefas");

function obterTarefasArmazenadas() {
    let raw = JSON.parse(localStorage.getItem("tarefas_arte")) || [];
    return raw.map(function (item) {
        if (typeof item === "string") {
            return { texto: item, concluida: false };
        }
        return { texto: item.texto || "", concluida: Boolean(item.concluida) };
    });
}

function salvarTarefas() {
    let tarefas = [];
    document.querySelectorAll("#lista-tarefas li").forEach(function (item) {
        let span = item.querySelector(".tarefa-texto");
        if (span) {
            tarefas.push({
                texto: span.textContent,
                concluida: span.classList.contains("tarefa-concluida")
            });
        }
    });
    localStorage.setItem("tarefas_arte", JSON.stringify(tarefas));
}

function criarTarefa(dados) {
    if (!lista) return;

    let texto = typeof dados === "string" ? dados : dados.texto;
    let concluida = typeof dados === "object" && dados !== null ? Boolean(dados.concluida) : false;

    let item = document.createElement("li");
    let nome = document.createElement("span");
    let excluir = document.createElement("button");

    nome.textContent = texto;
    nome.className = "tarefa-texto" + (concluida ? " tarefa-concluida" : "");
    excluir.type = "button";
    excluir.textContent = "Excluir";

    item.appendChild(nome);
    item.appendChild(excluir);
    lista.appendChild(item);

    nome.addEventListener("click", function () {
        nome.classList.toggle("tarefa-concluida");
        salvarTarefas();
    });

    excluir.addEventListener("click", function () {
        item.remove();
        salvarTarefas();
        mostrarAlerta("Tarefa removida.", "sucesso");
    });
}

if (lista) {
    let tarefasSalvas = obterTarefasArmazenadas();
    tarefasSalvas.forEach(function (tarefa) {
        criarTarefa(tarefa);
    });
}

if (botaoAdicionar && campoTarefa) {
    botaoAdicionar.addEventListener("click", function () {
        let texto = campoTarefa.value.trim();
        if (texto === "") {
            mostrarAlerta("Digite uma tarefa antes de adicionar.", "erro");
            campoTarefa.focus();
            return;
        }

        criarTarefa({ texto: texto, concluida: false });
        salvarTarefas();
        campoTarefa.value = "";
        campoTarefa.focus();
        mostrarAlerta("Tarefa adicionada e salva.", "sucesso");
    });
}

// ==================================
// 5. ASSISTENTE DE ARTE (SIMULADOR)
// ==================================
let botaoEnviar = document.getElementById("enviar");
let campoPergunta = document.getElementById("pergunta");
let conversa = document.getElementById("conversa");

if (botaoEnviar && campoPergunta && conversa) {
    botaoEnviar.addEventListener("click", function () {
        let textoOriginal = campoPergunta.value.trim();
        let pergunta = textoOriginal.toLowerCase();

        if (pergunta === "") {
            mostrarAlerta("Escreva uma pergunta para o assistente.", "erro");
            return;
        }

        let resposta = "Ainda não sei responder essa pergunta. Tente perguntar sobre música, cinema, novelas ou teatro.";

        if (pergunta.includes("música") || pergunta.includes("musica")) {
            resposta = "A música brasileira possui muitos estilos e artistas importantes, como Rita Lee, Djavan, Gal Costa e Caetano Veloso.";
        } else if (pergunta.includes("cinema") || pergunta.includes("filme")) {
            resposta = "O cinema brasileiro apresenta filmes de diferentes épocas e gêneros, como Central do Brasil e Bye Bye Brasil.";
        } else if (pergunta.includes("novela")) {
            resposta = "As novelas brasileiras fazem parte da história da televisão e são conhecidas por suas histórias e personagens marcantes.";
        } else if (pergunta.includes("teatro")) {
            resposta = "O teatro é uma forma de arte em que atores representam histórias ao vivo para o público.";
        }

        let mensagem = document.createElement("p");
        mensagem.textContent = "Você: " + textoOriginal;
        conversa.appendChild(mensagem);

        let retorno = document.createElement("p");
        retorno.className = "resposta";
        retorno.textContent = "Assistente: " + resposta;
        conversa.appendChild(retorno);

        campoPergunta.value = "";
        mostrarAlerta("Resposta gerada pelo assistente.", "sucesso");
    });
}

// ==================================
// 6. BANNER INICIAL E MODAL CTA
// ==================================
let aviso = document.getElementById("aviso");
let fecharAviso = document.getElementById("fechar-aviso");

if (fecharAviso && aviso) {
    fecharAviso.addEventListener("click", function () {
        aviso.style.display = "none";
    });
}

let modalCta = document.getElementById("modal-cta");
let abrirModal = document.getElementById("abrir-modal");
let fecharModal = document.getElementById("fechar-modal");
let okModal = document.getElementById("ok-modal");

if (abrirModal && modalCta) {
    abrirModal.addEventListener("click", function () {
        modalCta.hidden = false;
    });
}

if (fecharModal && modalCta) {
    fecharModal.addEventListener("click", function () {
        modalCta.hidden = true;
    });
}

if (okModal && modalCta) {
    okModal.addEventListener("click", function () {
        modalCta.hidden = true;
    });
}

if (modalCta) {
    modalCta.addEventListener("click", function (e) {
        if (e.target === modalCta) {
            modalCta.hidden = true;
        }
    });
}

// ==================================
// 7. VALIDAÇÃO DO FORMULÁRIO 1 (SEM PHP)
// ==================================
let formCadastro = document.getElementById("form-cadastro");
if (formCadastro) {
    formCadastro.addEventListener("submit", function (e) {
        e.preventDefault();

        let nome = document.getElementById("nome-visitante").value.trim();
        let email = document.getElementById("email-visitante").value.trim();
        let area = document.getElementById("area-preferida").value;
        let retorno1 = document.getElementById("retorno-form1");

        if (!nome || !email || !area) {
            mostrarAlerta("Preencha nome, e-mail e área de interesse no Formulário 1.", "erro");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            mostrarAlerta("Digite um e-mail válido no Formulário 1.", "erro");
            return;
        }

        let cadastros = JSON.parse(localStorage.getItem("cadastros_arte")) || [];
        cadastros.push({ nome: nome, email: email, area: area });
        localStorage.setItem("cadastros_arte", JSON.stringify(cadastros));

        if (retorno1) {
            retorno1.hidden = false;
            retorno1.textContent = "Cadastro salvo: " + nome + " (" + email + ") — Interesse: " + area + ".";
        }

        mostrarAlerta("Formulário 1 enviado com sucesso!", "sucesso");
        formCadastro.reset();
    });
}