// ---------- Dados fixos usados nos filtros e no cadastro ----------
const TIPOS = [
    "Normal", "Fogo", "Água", "Planta", "Elétrico", "Gelo", "Lutador", "Veneno", "Terrestre",
    "Voador", "Psíquico", "Inseto", "Pedra", "Fantasma", "Dragão", "Sombrio", "Aço", "Fada"
];

const REGIOES = {
    1: "Kanto", 2: "Johto", 3: "Hoenn", 4: "Sinnoh", 5: "Unova",
    6: "Kalos", 7: "Alola", 8: "Galar", 9: "Paldea"
};

// Cor de fundo e cor do texto de cada tipo (chave sem acento)
const CORES_TIPOS = {
    normal: ["#a4acaf", "#212121"],
    fogo: ["#fd7d24", "#fff"],
    agua: ["#4592c4", "#fff"],
    planta: ["#9bcc50", "#212121"],
    eletrico: ["#eed535", "#212121"],
    gelo: ["#51c4e7", "#212121"],
    lutador: ["#d56723", "#fff"],
    veneno: ["#b97fc9", "#fff"],
    terrestre: ["#ab9842", "#fff"],
    voador: ["#3dc7ef", "#212121"],
    psiquico: ["#f366b9", "#fff"],
    inseto: ["#729f3f", "#fff"],
    pedra: ["#a38c21", "#fff"],
    fantasma: ["#7b62a3", "#fff"],
    dragao: ["#f16e57", "#fff"],
    sombrio: ["#707070", "#fff"],
    aco: ["#9eb7b8", "#212121"],
    fada: ["#fdb9e9", "#212121"]
};

// Cores vibrantes usadas só nos botões do filtro por tipo
const CORES_FILTRO = {
    normal: "#b5b39f", fogo: "#ff6a13", agua: "#3b79f0", planta: "#16b838",
    eletrico: "#f2c200", gelo: "#1fbfe6", lutador: "#b5121b", veneno: "#b81fbd",
    terrestre: "#d69a52", voador: "#a08ee8", psiquico: "#ff2d77", inseto: "#8cc71c",
    pedra: "#5e4433", fantasma: "#6b2f8f", dragao: "#1a3fa6", sombrio: "#2e3d5c",
    aco: "#4f8a8a", fada: "#f2709f"
};

// Ícones próprios (SVG 24x24) para os botões de tipo. "var(--cor)" recorta detalhes na cor do botão.
const TRACO = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
const ICONES_TIPOS = {
    normal: `<circle cx="12" cy="12" r="7.5" ${TRACO} stroke-width="3"/><circle cx="12" cy="12" r="2.5"/>`,
    fogo: `<path d="M12 2c.8 3.6 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.4 1.2-4.2 2.5-5.3-.1 2.1.8 3.5 2.1 3.8-.6-3.4.2-6.6.9-9.5z"/><path d="M12 13.5c1.4 1.1 2.2 2.2 2.2 3.5a2.2 2.2 0 0 1-4.4 0c0-1.3.9-2.4 2.2-3.5z" style="fill:var(--cor)"/>`,
    agua: `<path d="M12 2.5C9 7 5.8 10.6 5.8 14.6a6.2 6.2 0 0 0 12.4 0C18.2 10.6 15 7 12 2.5z"/><path d="M9 15.2a3 3 0 0 0 3 3" ${TRACO} stroke-width="1.8" style="stroke:var(--cor)"/>`,
    planta: `<path d="M4.5 19.5C4.5 10.5 10 4.8 20 4c-.6 10.2-6.3 15.5-15.5 15.5z"/><path d="M5 19L15 9" ${TRACO} stroke-width="1.8" style="stroke:var(--cor)"/>`,
    eletrico: `<path d="M13.5 2L4.5 13.5h6.2L9.5 22l9.5-12.2h-6.4z"/>`,
    gelo: `<g ${TRACO} stroke-width="2.2"><path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></g>`,
    lutador: `<path d="M6 10.5V8.8a1.8 1.8 0 0 1 3.6 0V8a1.8 1.8 0 0 1 3.6 0v.6a1.8 1.8 0 0 1 3.6 0v1a1.8 1.8 0 0 1 3.2 1.1v3.6A6.7 6.7 0 0 1 13.3 21h-1.6A6.7 6.7 0 0 1 5 14.3v-2.1a1.7 1.7 0 0 1 1-1.7z"/><path d="M9.6 9v3M13.2 8.6v3.2M16.8 9.6v2.6" ${TRACO} stroke-width="1.4" style="stroke:var(--cor)"/>`,
    veneno: `<circle cx="10" cy="14" r="6.5"/><circle cx="17.5" cy="6.5" r="3.2"/><circle cx="19.5" cy="13.5" r="1.7"/><circle cx="8" cy="12.5" r="1.6" style="fill:var(--cor)"/>`,
    terrestre: `<path d="M1.8 20.5L8.8 7.5l4.2 6.4 3-4.2 6.2 10.8z"/><path d="M7.2 10.5l1.6 1.5 1.5-1.2" ${TRACO} stroke-width="1.4" style="stroke:var(--cor)"/>`,
    voador: `<path d="M2.5 16.5c6.8.4 12.8-3.6 19-12-.6 5.4-3.2 9-6.4 11.1 1.5.2 3-.2 4.6-1-2.3 3.6-6.6 5.6-11.8 5.4-2.5-.1-4.5-1.6-5.4-3.5z"/>`,
    psiquico: `<path d="M1.8 12S5.8 5.5 12 5.5 22.2 12 22.2 12 18.2 18.5 12 18.5 1.8 12 1.8 12z"/><circle cx="12" cy="12" r="4" style="fill:var(--cor)"/><circle cx="12" cy="12" r="1.7"/>`,
    inseto: `<ellipse cx="12" cy="14.5" rx="5" ry="6.5"/><circle cx="12" cy="6" r="2.6"/><path d="M10.5 4L8 1.8M13.5 4L16 1.8M7 12.5H3.5M7 16.5L4 18.5M17 12.5h3.5M17 16.5l3 2" ${TRACO} stroke-width="1.8"/><path d="M12 9.5v11" ${TRACO} stroke-width="1.4" style="stroke:var(--cor)"/>`,
    pedra: `<path d="M7.2 3.5h8.6l5.2 6.3-3.1 10.7H6.8L3 11z"/><path d="M8.5 9.5l3 2.5 3.5-1.5M11.5 12l-1 4.5" ${TRACO} stroke-width="1.4" style="stroke:var(--cor)"/>`,
    fantasma: `<path d="M5 21.5V11a7 7 0 0 1 14 0v10.5l-2.4-2-2.3 2-2.3-2-2.3 2-2.3-2z"/><ellipse cx="9.5" cy="11" rx="1.4" ry="2" style="fill:var(--cor)"/><ellipse cx="14.5" cy="11" rx="1.4" ry="2" style="fill:var(--cor)"/>`,
    dragao: `<path d="M3.5 20.5C3.8 11.8 9.2 5 20.5 3.5c-3.6 2.8-5.6 5.6-5.8 8.4 2-1.1 4-1.3 6-.6-4 .9-7.2 3.5-8.6 7.2-2.6-.6-5.4.1-8.6 2z"/><circle cx="14.6" cy="7.6" r="1.1" style="fill:var(--cor)"/>`,
    sombrio: `<path d="M15.5 2.8a9.5 9.5 0 1 0 5.9 15.6A8.2 8.2 0 0 1 15.5 2.8z"/>`,
    aco: `<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="3.3 2.98"/><circle cx="12" cy="12" r="5.6"/><circle cx="12" cy="12" r="2.3" style="fill:var(--cor)"/>`,
    fada: `<path d="M12 21.2S3.8 16 3.8 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.2 2.8c0 6.2-8.2 11.4-8.2 11.4z"/><path d="M12 9.6l.9 2 2.1.2-1.6 1.4.5 2.1-1.9-1.1-1.9 1.1.5-2.1-1.6-1.4 2.1-.2z" style="fill:var(--cor)"/>`
};

// ---------- Dropdown personalizado ----------
// O <select> original continua guardando o valor (escondido); o componente só cuida da aparência.
const ICONES_DROPDOWN = {
    regiao: `<path d="M12 21.5s-7-6.1-7-11.8a7 7 0 0 1 14 0c0 5.7-7 11.8-7 11.8z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="9.6" r="2.6" fill="currentColor"/>`,
    geracao: `<path d="M12 3l9 4.6-9 4.6-9-4.6z" fill="currentColor"/><path d="M3 12.2l9 4.6 9-4.6M3 16.6l9 4.6 9-4.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>`,
    funil: `<path d="M3.5 4.5h17l-6.6 8v6.2l-3.8 1.8v-8z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>`
};
const SETA_DROPDOWN = `<svg class="dropdown-seta" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><polyline points="6 9 12 15 18 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const dropdowns = [];
let contadorDropdown = 0;

function criarDropdown(container) {
    const select = container.querySelector("select");
    const compacto = container.classList.contains("dropdown-compacto");
    const rotulo = container.dataset.rotulo;
    const idLista = `dropdown-lista-${++contadorDropdown}`;

    const gatilho = document.createElement("button");
    gatilho.type = "button";
    gatilho.className = "dropdown-gatilho";
    gatilho.setAttribute("aria-haspopup", "listbox");
    gatilho.setAttribute("aria-expanded", "false");
    gatilho.setAttribute("aria-controls", idLista);
    gatilho.innerHTML = `
        <span class="dropdown-icone"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${ICONES_DROPDOWN[container.dataset.icone]}</svg></span>
        ${compacto ? "" : `<span class="dropdown-textos"><small>${escapar(rotulo)}</small><strong class="dropdown-valor"></strong></span>${SETA_DROPDOWN}`}`;
    if (compacto) gatilho.title = rotulo;

    const lista = document.createElement("ul");
    lista.className = "dropdown-lista";
    lista.id = idLista;
    lista.setAttribute("role", "listbox");
    lista.setAttribute("aria-label", rotulo);
    lista.hidden = true;
    lista.innerHTML = (compacto ? `<li class="dropdown-titulo" role="presentation">${escapar(rotulo)} por</li>` : "") +
        [...select.options].map((opcao) => `
            <li role="option" tabindex="-1" data-valor="${escapar(opcao.value)}">
                <span class="opcao-marca" aria-hidden="true"></span>
                <span class="opcao-textos">
                    <span class="opcao-nome">${escapar(opcao.textContent)}</span>
                    ${opcao.dataset.detalhe ? `<small>${escapar(opcao.dataset.detalhe)}</small>` : ""}
                </span>
            </li>`).join("");

    container.append(gatilho, lista);
    const itens = () => [...lista.querySelectorAll('[role="option"]')];

    function sincronizar() {
        const opcao = select.selectedOptions[0];
        const texto = opcao ? (opcao.dataset.curto || opcao.textContent) : "";
        if (!compacto) container.querySelector(".dropdown-valor").textContent = texto;
        gatilho.setAttribute("aria-label", `${rotulo}: ${opcao ? opcao.textContent : ""}`);
        container.classList.toggle("ativo", !compacto && select.value !== "");
        for (const item of itens()) {
            item.setAttribute("aria-selected", String(item.dataset.valor === select.value));
        }
    }

    function abrir() {
        for (const outro of dropdowns) if (outro.container !== container) outro.fechar(false);
        lista.hidden = false;
        container.classList.add("aberto");
        gatilho.setAttribute("aria-expanded", "true");
        (itens().find((i) => i.getAttribute("aria-selected") === "true") || itens()[0]).focus();
    }

    function fechar(devolverFoco) {
        if (lista.hidden) return;
        lista.hidden = true;
        container.classList.remove("aberto");
        gatilho.setAttribute("aria-expanded", "false");
        if (devolverFoco) gatilho.focus();
    }

    function escolher(valor) {
        if (select.value !== valor) {
            select.value = valor;
            select.dispatchEvent(new Event("change"));
        }
        sincronizar();
        fechar(true);
    }

    gatilho.addEventListener("click", () => (lista.hidden ? abrir() : fechar(false)));
    gatilho.addEventListener("keydown", (evento) => {
        if (evento.key === "ArrowDown" || evento.key === "ArrowUp") {
            evento.preventDefault();
            abrir();
        }
    });
    lista.addEventListener("click", (evento) => {
        const item = evento.target.closest('[role="option"]');
        if (item) escolher(item.dataset.valor);
    });
    lista.addEventListener("keydown", (evento) => {
        const todos = itens();
        const atual = todos.indexOf(document.activeElement);
        const mover = (indice) => todos[(indice + todos.length) % todos.length].focus();
        switch (evento.key) {
            case "ArrowDown": evento.preventDefault(); mover(atual + 1); break;
            case "ArrowUp": evento.preventDefault(); mover(atual - 1); break;
            case "Home": evento.preventDefault(); mover(0); break;
            case "End": evento.preventDefault(); mover(todos.length - 1); break;
            case "Enter":
            case " ":
                evento.preventDefault();
                if (atual >= 0) escolher(todos[atual].dataset.valor);
                break;
            case "Escape": evento.preventDefault(); evento.stopPropagation(); fechar(true); break;
            case "Tab": fechar(false); break;
        }
    });

    sincronizar();
    dropdowns.push({ container, sincronizar, fechar });
}

document.addEventListener("click", (evento) => {
    for (const dropdown of dropdowns) {
        if (!dropdown.container.contains(evento.target)) dropdown.fechar(false);
    }
});

// ---------- Elementos da página ----------
const campoBusca = document.getElementById("campo-busca");
const filtroGeracao = document.getElementById("filtro-geracao");
const filtroRegiao = document.getElementById("filtro-regiao");
const seletorOrdem = document.getElementById("ordem");
const lista = document.getElementById("lista-pokemons");
const contador = document.getElementById("contador");
const mensagemVazio = document.getElementById("vazio");

const atalhosTipos = document.getElementById("atalhos-tipos");
const atalhoFavoritos = document.getElementById("atalho-favoritos");
const botaoLimparBusca = document.getElementById("botao-limpar-busca");
const botaoRedefinir = document.getElementById("botao-redefinir");

const modal = document.getElementById("modal");
const formCadastro = document.getElementById("form-cadastro");
const formErro = document.getElementById("form-erro");
const botaoSalvar = document.getElementById("botao-salvar");

let pokemons = [];
let tipoSelecionado = "";
let somenteFavoritos = false;

// ---------- Funções auxiliares ----------
function normalizar(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

function escapar(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
}

function formatarNumero(numero) {
    return "Nº " + String(numero).padStart(4, "0");
}

function criarOpcoes(select, valores) {
    for (const [valor, texto] of valores) {
        const opcao = document.createElement("option");
        opcao.value = valor;
        opcao.textContent = texto;
        select.appendChild(opcao);
    }
}

function mostrarAviso(texto) {
    const aviso = document.getElementById("aviso");
    aviso.textContent = texto;
    aviso.hidden = false;
    clearTimeout(mostrarAviso.timer);
    mostrarAviso.timer = setTimeout(() => (aviso.hidden = true), 2800);
}

// ---------- Comunicação com o back-end ----------
async function carregarPokemons() {
    const parametros = new URLSearchParams();

    if (campoBusca.value.trim()) parametros.set("busca", campoBusca.value.trim());
    if (tipoSelecionado) parametros.set("tipo", tipoSelecionado);
    if (filtroGeracao.value) parametros.set("geracao", filtroGeracao.value);
    if (filtroRegiao.value) parametros.set("regiao", filtroRegiao.value);
    if (somenteFavoritos) parametros.set("favoritos", "1");

    atualizarFiltrosVisuais();

    const resposta = await fetch("/api/pokemons?" + parametros);
    pokemons = await resposta.json();
    renderizar();
}

// ---------- Atalhos de tipo, favoritos e limpar ----------
function criarAtalhosTipos() {
    for (const tipo of TIPOS) {
        const cor = CORES_FILTRO[normalizar(tipo)];
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "chip-tipo";
        botao.dataset.tipo = tipo;
        botao.style.setProperty("--cor", cor);
        botao.title = tipo;
        botao.innerHTML = `
            <svg class="chip-icone" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONES_TIPOS[normalizar(tipo)]}</svg>
            <span class="chip-nome">${escapar(tipo)}</span>`;
        botao.addEventListener("click", () => {
            tipoSelecionado = tipoSelecionado === tipo ? "" : tipo;
            carregarPokemons();
        });
        atalhosTipos.appendChild(botao);
    }
}

function atualizarFiltrosVisuais() {
    atalhosTipos.classList.toggle("tem-selecao", Boolean(tipoSelecionado));
    const tipoAtivo = document.getElementById("tipo-ativo");
    tipoAtivo.hidden = !tipoSelecionado;
    tipoAtivo.textContent = tipoSelecionado ? `· ${tipoSelecionado}` : "";
    for (const botao of atalhosTipos.children) {
        const ativo = botao.dataset.tipo === tipoSelecionado;
        botao.classList.toggle("ativo", ativo);
        botao.setAttribute("aria-pressed", String(ativo));
    }
    atalhoFavoritos.classList.toggle("ativo", somenteFavoritos);
    atalhoFavoritos.setAttribute("aria-pressed", String(somenteFavoritos));
    for (const dropdown of dropdowns) dropdown.sincronizar();

    botaoLimparBusca.hidden = !campoBusca.value;
    botaoRedefinir.hidden = !(campoBusca.value.trim() || tipoSelecionado || somenteFavoritos
        || filtroRegiao.value || filtroGeracao.value);
}

atalhoFavoritos.addEventListener("click", () => {
    somenteFavoritos = !somenteFavoritos;
    carregarPokemons();
});

botaoLimparBusca.addEventListener("click", () => {
    campoBusca.value = "";
    campoBusca.focus();
    carregarPokemons();
});

// ---------- Identificação de cada variação ----------
// Uma variação é única pela combinação número + região + shiny.
function parametrosVariacao(pokemon) {
    return new URLSearchParams({
        regiao: pokemon.regiao,
        shiny: String(Boolean(pokemon.shiny)) // o backend espera "true" ou "false"
    });
}

function descreverVariacao(pokemon) {
    return `${pokemon.nome} (${pokemon.regiao}${pokemon.shiny ? ", shiny" : ""})`;
}

async function alternarFavorito(pokemon) {
    const url = `/api/pokemons/${pokemon.numero_pokedex}/favorito?${parametrosVariacao(pokemon)}`;
    const resposta = await fetch(url, { method: "POST" });
    const dados = await resposta.json();

    if (!resposta.ok) {
        mostrarAviso(dados.erro);
        return;
    }

    mostrarAviso(dados.favorito
        ? `${descreverVariacao(dados)} foi adicionado aos favoritos!`
        : `${descreverVariacao(dados)} foi removido dos favoritos.`);
    carregarPokemons();
}

async function removerPokemon(pokemon) {
    if (!confirm(`Deseja remover ${descreverVariacao(pokemon)} do catálogo?`)) return;

    const url = `/api/pokemons/${pokemon.numero_pokedex}?${parametrosVariacao(pokemon)}`;
    const resposta = await fetch(url, { method: "DELETE" });
    const dados = await resposta.json();

    mostrarAviso(resposta.ok
        ? `${descreverVariacao(pokemon)} foi removido do catálogo.`
        : dados.erro);
    carregarPokemons();
}

const cadNome = document.getElementById("cad-nome");
const cadNumero = document.getElementById("cad-numero");
const spritePreview = document.getElementById("sprite-preview");
const spriteStatus = document.getElementById("sprite-status");
const alternativa = document.getElementById("sprite-alternativa");
const usarNumero = document.getElementById("usar-numero");
const cadTipo1 = document.getElementById("cad-tipo1");
const cadTipo2 = document.getElementById("cad-tipo2");
const cadGeracao = document.getElementById("cad-geracao");
const cadRegiao = document.getElementById("cad-regiao");
const cadEstagio = document.getElementById("cad-estagio");
const numeroAviso = document.getElementById("numero-aviso");
const pokedexTopo = document.querySelector(".pokedex-topo");
const previaNome = document.getElementById("previa-nome");
const previaNumero = document.getElementById("previa-numero");
const previaDetalhe = document.getElementById("previa-detalhe");
const previaTipos = document.getElementById("previa-tipos");
const botaoShiny = document.getElementById("botao-shiny");
const shinyEstado = document.getElementById("shiny-estado");
const telaPrevia = document.getElementById("tela-previa");
const previaShiny = document.getElementById("previa-shiny");
let buscaSprite = 0;
let timerSprite;
let modoSprite = "nome"; // "nome", "numero" ou "atual" (foto já salva, na edição)
let shiny = false;
let pokemonEditando = null; // variação sendo editada (null = cadastro novo)

// ---------- Botão shiny ----------
function definirShiny(valor) {
    shiny = valor;
    botaoShiny.setAttribute("aria-pressed", String(shiny));
    shinyEstado.textContent = shiny ? "ON" : "OFF";
    telaPrevia.classList.toggle("shiny", shiny);
    previaShiny.hidden = !shiny;
}

function atualizarSpriteAtual() {
    if (usarNumero.checked) visualizarAlternativa();
    else if (cadNome.value.trim()) visualizarSprite();
}

botaoShiny.addEventListener("click", () => {
    definirShiny(!shiny);
    // Reinicia a animação de "estouro" de brilhos
    telaPrevia.classList.remove("estouro");
    void telaPrevia.offsetWidth;
    if (shiny) telaPrevia.classList.add("estouro");
    atualizarSpriteAtual();
});

// LEDs do topo indicam o estado da busca: "buscando", "ok" ou "erro"
function definirEstado(estado) {
    pokedexTopo.dataset.estado = estado || "";
}

function urlPorNumero(numero) {
    const pasta = shiny ? "official-artwork/shiny" : "official-artwork";
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/${pasta}/${numero}.png`;
}

function limparSprite() {
    buscaSprite++;
    clearTimeout(timerSprite);
    spritePreview.hidden = true;
    spritePreview.removeAttribute("src");
    alternativa.hidden = true;
    usarNumero.checked = false;
    modoSprite = "nome";
    definirEstado("");
    spriteStatus.textContent = "Digite o nome para visualizar a imagem.";
}

// Na edição, se o nome e o shiny continuam os do cadastro, o servidor mantém a foto
// salva; então a prévia mostra essa mesma foto.
function mantemFotoAtual() {
    return Boolean(pokemonEditando)
        && cadNome.value.trim().toLowerCase() === pokemonEditando.nome.toLowerCase()
        && shiny === Boolean(pokemonEditando.shiny);
}

function mostrarFotoAtual() {
    buscaSprite++;
    modoSprite = "atual";
    definirEstado("buscando");
    spriteStatus.textContent = "Carregando imagem atual...";
    spritePreview.src = pokemonEditando.foto;
}

async function visualizarSprite() {
    const nome = cadNome.value.trim();
    if (nome && mantemFotoAtual()) {
        mostrarFotoAtual();
        return;
    }
    const id = ++buscaSprite;
    if (!nome) return;
    modoSprite = "nome";
    definirEstado("buscando");
    spriteStatus.textContent = "Buscando imagem...";
    try {
        const resposta = await fetch("/api/sprite?" + new URLSearchParams({nome, shiny: shiny ? "1" : "0"}));
        const dados = await resposta.json();
        if (id !== buscaSprite || modal.hidden) return;
        if (!resposta.ok) {
            definirEstado("erro");
            spriteStatus.textContent = dados.erro;
            alternativa.hidden = false;
            return;
        }
        // A confirmação só aparece quando a imagem realmente carregar (evento "load")
        spritePreview.src = dados.foto;
    } catch {
        if (id === buscaSprite) {
            definirEstado("erro");
            spriteStatus.textContent = "Não foi possível conectar ao servidor local.";
        }
    }
}

cadNome.addEventListener("input", () => {
    limparSprite();
    if (cadNome.value.trim()) timerSprite = setTimeout(visualizarSprite, 450);
});

function visualizarAlternativa() {
    if (!usarNumero.checked) {
        // Volta a buscar pelo nome
        spritePreview.hidden = true;
        visualizarSprite();
        return;
    }
    modoSprite = "numero";
    buscaSprite++;
    const numero = Number(cadNumero.value);
    if (!Number.isInteger(numero) || numero < 1 || numero > 1025) {
        spritePreview.hidden = true;
        definirEstado("erro");
        spriteStatus.textContent = "Informe um número de 1 a 1025.";
        return;
    }
    definirEstado("buscando");
    spriteStatus.textContent = "Buscando imagem pelo número...";
    spritePreview.src = urlPorNumero(numero);
}
usarNumero.addEventListener("change", visualizarAlternativa);

spritePreview.addEventListener("load", () => {
    if (modal.hidden || !spritePreview.getAttribute("src")) return;
    spritePreview.hidden = false;
    definirEstado("ok");
    spriteStatus.textContent = modoSprite === "numero"
        ? "Imagem pelo número informado; confira se corresponde ao nome."
        : modoSprite === "atual" ? "Imagem atual do Pokémon."
        : shiny ? "Versão shiny encontrada!" : "Imagem encontrada!";
});
spritePreview.addEventListener("error", () => {
    if (modal.hidden || !spritePreview.getAttribute("src")) return;
    spritePreview.hidden = true;
    definirEstado("erro");
    if (modoSprite === "numero") {
        spriteStatus.textContent = "Não há imagem para esse número.";
    } else if (modoSprite === "atual") {
        spriteStatus.textContent = "Não foi possível carregar a imagem atual. Você pode usar a imagem pelo número.";
        alternativa.hidden = false;
    } else {
        spriteStatus.textContent = "Imagem não encontrada. Confira a grafia do nome ou use o número.";
        alternativa.hidden = false;
    }
});

// ---------- Prévia ao vivo do card ----------
function atualizarPrevia() {
    previaNome.textContent = cadNome.value.trim() || "???";
    const numero = Number(cadNumero.value);
    previaNumero.textContent = cadNumero.value && Number.isInteger(numero) && numero > 0
        ? formatarNumero(numero)
        : "Nº ????";
    previaDetalhe.textContent =
        `${cadRegiao.value} · Geração ${cadGeracao.value} · Estágio ${cadEstagio.value}`;
    let tipos = cadTipo1.value ? criarTipo(cadTipo1.value) : "";
    if (cadTipo2.value) tipos += criarTipo(cadTipo2.value);
    previaTipos.innerHTML = tipos;
}

// Tipo 2 não pode repetir o Tipo 1
function sincronizarTipos() {
    for (const opcao of cadTipo2.options) {
        opcao.disabled = opcao.value !== "" && opcao.value === cadTipo1.value;
    }
    if (cadTipo2.value === cadTipo1.value) cadTipo2.value = "";
}

// ---------- Aviso de número já cadastrado ----------
let timerNumero;
let buscaNumero = 0;

function marcarNumero(mensagem) {
    numeroAviso.textContent = mensagem;
    if (mensagem) cadNumero.setAttribute("aria-invalid", "true");
    else cadNumero.removeAttribute("aria-invalid");
}

async function verificarNumero() {
    const numero = Number(cadNumero.value);
    const id = ++buscaNumero;
    marcarNumero("");
    // Na edição, a regra de duplicidade é só a do Catalogo.atualizar_pokemon (no servidor)
    if (pokemonEditando) return;
    if (!cadNumero.value || !Number.isInteger(numero) || numero < 1) return;
    try {
        const resposta = await fetch("/api/pokemons?" + new URLSearchParams({busca: numero}));
        const encontrados = await resposta.json();
        if (id !== buscaNumero || modal.hidden) return;
        // Só é conflito se já existir a mesma variação (mesma região e mesmo shiny)
        const mesmaVariacao = encontrados.find((p) =>
            normalizar(p.regiao) === normalizar(cadRegiao.value) && Boolean(p.shiny) === shiny);
        if (mesmaVariacao) marcarNumero(`Já usado por ${descreverVariacao(mesmaVariacao)}.`);
    } catch {
        // Sem conexão: o servidor valida de novo ao cadastrar
    }
}

function agendarVerificacaoNumero() {
    clearTimeout(timerNumero);
    marcarNumero("");
    timerNumero = setTimeout(verificarNumero, 350);
}

cadNumero.addEventListener("input", () => {
    if (usarNumero.checked) visualizarAlternativa();
    agendarVerificacaoNumero();
});
// Mudar região ou shiny muda a variação, então o aviso precisa ser refeito
cadRegiao.addEventListener("change", agendarVerificacaoNumero);
botaoShiny.addEventListener("click", agendarVerificacaoNumero);
cadTipo1.addEventListener("change", sincronizarTipos);
formCadastro.addEventListener("input", atualizarPrevia);
formCadastro.addEventListener("change", atualizarPrevia);

async function cadastrarPokemon(evento) {
    evento.preventDefault();
    formErro.hidden = true;

    if (cadNumero.getAttribute("aria-invalid") === "true") {
        formErro.textContent = `Escolha outro número: ${numeroAviso.textContent}`;
        formErro.hidden = false;
        cadNumero.focus();
        return;
    }

    const dados = Object.fromEntries(new FormData(formCadastro));
    dados.usar_numero = usarNumero.checked;
    dados.shiny = shiny;

    const editando = pokemonEditando;
    const url = editando
        ? `/api/pokemons/${editando.numero_pokedex}?${parametrosVariacao(editando)}`
        : "/api/pokemons";

    botaoSalvar.disabled = true;
    botaoSalvar.textContent = "Salvando...";

    try {
        const resposta = await fetch(url, {
            method: editando ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
        const resultado = await resposta.json();

        if (!resposta.ok) {
            if ([503, 504].includes(resposta.status)) alternativa.hidden = false;
            if (resposta.status === 409 && !editando) {
                marcarNumero("Essa variação já está cadastrada.");
                cadNumero.focus();
            }
            formErro.textContent = resultado.erro;
            formErro.hidden = false;
            return;
        }

        fecharModal();
        mostrarAviso(editando
            ? `As alterações de ${descreverVariacao(resultado)} foram salvas!`
            : `O Pokémon ${resultado.nome} foi adicionado ao catálogo!`);
        carregarPokemons();
    } catch (erro) {
        formErro.textContent = "Não foi possível conectar ao servidor.";
        formErro.hidden = false;
    } finally {
        botaoSalvar.disabled = false;
        botaoSalvar.textContent = editando ? "Salvar alterações" : "Cadastrar";
    }
}

// ---------- Ordenação e exibição ----------
function ordenar(listaPokemons) {
    const copia = [...listaPokemons];

    switch (seletorOrdem.value) {
        case "numero-desc":
            return copia.sort((a, b) => b.numero_pokedex - a.numero_pokedex);
        case "nome-asc":
            return copia.sort((a, b) => a.nome.localeCompare(b.nome));
        case "nome-desc":
            return copia.sort((a, b) => b.nome.localeCompare(a.nome));
        default:
            return copia.sort((a, b) => a.numero_pokedex - b.numero_pokedex);
    }
}

function criarTipo(tipo) {
    const [fundo, texto] = CORES_TIPOS[normalizar(tipo)] || ["#a4acaf", "#212121"];
    return `<span class="tipo" style="background:${fundo};color:${texto}">${escapar(tipo)}</span>`;
}

function criarCard(pokemon, indice) {
    const item = document.createElement("li");
    item.className = pokemon.shiny ? "card card-e-shiny" : "card";
    item.style.animationDelay = `${Math.min(indice, 12) * 30}ms`;

    let tipos = criarTipo(pokemon.tipo1);
    if (pokemon.tipo2) tipos += criarTipo(pokemon.tipo2);

    item.innerHTML = `
        <div class="card-imagem">
            <img src="${escapar(pokemon.foto)}" alt="${escapar(pokemon.nome)}" loading="lazy">
            <button type="button" class="card-favorito ${pokemon.favorito ? "ativo" : ""}"
                    title="${pokemon.favorito ? "Desfavoritar" : "Favoritar"}">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6L2.5 9.3l6.6-.8z"
                          fill="currentColor"/>
                </svg>
            </button>
            ${pokemon.shiny ? `<span class="card-shiny" title="Shiny">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path d="M10 5.5Q10 14 18.5 14Q10 14 10 22.5Q10 14 1.5 14Q10 14 10 5.5Z" fill="currentColor"/>
                    <path d="M18 1.5Q18 6 22.5 6Q18 6 18 10.5Q18 6 13.5 6Q18 6 18 1.5Z" fill="currentColor"/>
                </svg>
                <span class="visualmente-oculto">Shiny</span>
            </span>` : ""}
            <button type="button" class="card-remover" title="Remover">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path d="M9 3h6l1 2h4v2H4V5h4zM6 9h12l-1 12H7z" fill="currentColor"/>
                </svg>
            </button>
            <button type="button" class="card-editar" title="Editar">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path d="M4 17.2V20h2.8l9.6-9.6-2.8-2.8zM18.7 8.1a1 1 0 0 0 0-1.4l-1.4-1.4a1 1 0 0 0-1.4 0l-1.2 1.2 2.8 2.8z" fill="currentColor"/>
                </svg>
            </button>
        </div>
        <div class="card-info">
            <p class="card-numero">${formatarNumero(pokemon.numero_pokedex)}</p>
            <h3 class="card-nome">${escapar(pokemon.nome)}</h3>
            <p class="card-detalhe">${escapar(pokemon.regiao)} · Geração ${pokemon.geracao} · Estágio ${pokemon.estagio_evolucao}</p>
            <div class="tipos">${tipos}</div>
        </div>
    `;

    item.querySelector(".card-favorito")
        .addEventListener("click", () => alternarFavorito(pokemon));
    item.querySelector(".card-remover")
        .addEventListener("click", () => removerPokemon(pokemon));
    item.querySelector(".card-editar")
        .addEventListener("click", () => abrirModal(pokemon));

    return item;
}

function renderizar() {
    const ordenados = ordenar(pokemons);

    lista.innerHTML = "";
    ordenados.forEach((pokemon, indice) => lista.appendChild(criarCard(pokemon, indice)));

    mensagemVazio.hidden = ordenados.length > 0;
    contador.textContent = ordenados.length === 1
        ? "1 Pokémon encontrado"
        : `${ordenados.length} Pokémon encontrados`;
}

// ---------- Filtros ----------
function redefinirFiltros() {
    campoBusca.value = "";
    tipoSelecionado = "";
    somenteFavoritos = false;
    filtroGeracao.value = "";
    filtroRegiao.value = "";
    carregarPokemons();
}

// ---------- Modal de cadastro ----------
// Abertura/fechamento em forma de livro: o CSS anima as classes "abrindo" e "fechando".
// O fim de cada fase é detectado pelo evento "animationend", com um tempo-limite de
// segurança, para que o modal nunca fique preso (nem dependa de imagens externas).
const TEMPO_ABRIR = 1100;  // ms (abrir-tampa: 1.1s)
const TEMPO_FECHAR = 1100; // ms (fundo-sair: 0.85s + 0.25s)
const capaPokedex = document.querySelector(".pokedex-capa");
let timerAnimacaoModal;

// A capa (Pokédex fechada) cobre a metade esquerda + a dobradiça e gira na borda
// da tampa direita. As medidas vêm do layout atual, então valem em qualquer largura.
function posicionarCapa() {
    const esq = formCadastro.querySelector(".pokedex-esq");
    const dir = formCadastro.querySelector(".pokedex-dir");
    const vertical = getComputedStyle(formCadastro).flexDirection === "column";
    const largura = vertical ? esq.offsetWidth : dir.offsetLeft - esq.offsetLeft;
    const altura = vertical ? dir.offsetTop - esq.offsetTop : esq.offsetHeight;
    Object.assign(capaPokedex.style, {
        left: `${esq.offsetLeft}px`,
        top: `${esq.offsetTop}px`,
        width: `${largura}px`,
        height: `${altura}px`
    });
    // Fechada, a Pokédex fica centralizada (no modo empilhado ela já começa no topo)
    const deslizeX = vertical ? 0 : formCadastro.offsetWidth / 2 - (esq.offsetLeft + largura / 2);
    formCadastro.style.setProperty("--deslize-x", `${Math.round(deslizeX)}px`);
    formCadastro.style.setProperty("--deslize-y", "0px");
}

function finalizarAnimacaoModal() {
    clearTimeout(timerAnimacaoModal);
    modal.removeEventListener("animationend", aoTerminarAnimacaoModal);
    if (modal.classList.contains("fechando")) {
        modal.classList.remove("fechando");
        modal.hidden = true;
        document.body.classList.remove("sem-rolagem");
        document.getElementById("botao-cadastrar").focus();
    }
    modal.classList.remove("abrindo");
}

function aoTerminarAnimacaoModal(evento) {
    const fim = modal.classList.contains("fechando") ? "fundo-sair" : "abrir-tampa";
    if (evento.animationName.startsWith(fim)) finalizarAnimacaoModal();
}

function animarModal(classe, tempo) {
    clearTimeout(timerAnimacaoModal);
    modal.removeEventListener("animationend", aoTerminarAnimacaoModal);
    modal.classList.remove("abrindo", "fechando");
    void modal.offsetWidth; // reinicia a animação mesmo se a classe for repetida
    modal.classList.add(classe);
    posicionarCapa(); // medido já com a classe aplicada (layout final da animação)
    modal.addEventListener("animationend", aoTerminarAnimacaoModal);
    timerAnimacaoModal = setTimeout(finalizarAnimacaoModal, tempo + 150);
}

// Garante que o valor salvo apareça no <select>, mesmo que não esteja nas opções fixas
function selecionarValor(select, valor) {
    const texto = valor == null ? "" : String(valor);
    if (texto && ![...select.options].some((opcao) => opcao.value === texto)) {
        criarOpcoes(select, [[texto, texto]]);
    }
    select.value = texto;
}

// Edição: preenche o formulário com os atributos atuais da variação
function preencherFormulario(pokemon) {
    cadNome.value = pokemon.nome;
    cadNumero.value = pokemon.numero_pokedex;
    selecionarValor(cadEstagio, pokemon.estagio_evolucao);
    selecionarValor(cadTipo1, pokemon.tipo1);
    selecionarValor(cadTipo2, pokemon.tipo2 || "");
    selecionarValor(cadGeracao, pokemon.geracao);
    selecionarValor(cadRegiao, pokemon.regiao);
    definirShiny(Boolean(pokemon.shiny));

    // Foto salva pelo número (arte oficial): mantém a opção marcada
    if (pokemon.foto.includes("/official-artwork/")) {
        usarNumero.checked = true;
        alternativa.hidden = false;
        visualizarAlternativa();
    } else {
        mostrarFotoAtual();
    }
}

function abrirModal(pokemon = null) {
    formCadastro.reset();
    limparSprite();
    pokemonEditando = pokemon;
    cadRegiao.value = REGIOES[1];
    formErro.hidden = true;
    definirShiny(false);
    telaPrevia.classList.remove("estouro");
    clearTimeout(timerNumero);
    buscaNumero++;
    marcarNumero("");
    document.getElementById("modal-titulo").textContent = pokemon ? "Editar Pokémon" : "Cadastrar Pokémon";
    botaoSalvar.textContent = pokemon ? "Salvar alterações" : "Cadastrar";
    if (pokemon) preencherFormulario(pokemon);
    sincronizarTipos();
    atualizarPrevia();
    modal.hidden = false;
    document.body.classList.add("sem-rolagem");
    animarModal("abrindo", TEMPO_ABRIR);
    cadNome.focus({ preventScroll: true });
}

function fecharModal() {
    if (modal.hidden || modal.classList.contains("fechando")) return;
    limparSprite();
    clearTimeout(timerNumero);
    buscaNumero++;
    animarModal("fechando", TEMPO_FECHAR);
}

// ---------- Inicialização ----------
const opcoesTipos = TIPOS.map((tipo) => [tipo, tipo]);
const opcoesGeracoes = Object.keys(REGIOES).map((geracao) => [geracao, `Geração ${geracao}`]);
const opcoesRegioes = Object.values(REGIOES).map((regiao) => [regiao, regiao]);

criarAtalhosTipos();
criarOpcoes(filtroGeracao, opcoesGeracoes);
criarOpcoes(filtroRegiao, opcoesRegioes);
criarOpcoes(document.getElementById("cad-tipo1"), opcoesTipos);
criarOpcoes(document.getElementById("cad-tipo2"), opcoesTipos);
criarOpcoes(document.getElementById("cad-geracao"), opcoesGeracoes);
criarOpcoes(document.getElementById("cad-regiao"), opcoesRegioes);

// Detalhes mostrados nas listas dos dropdowns
for (const opcao of filtroGeracao.options) {
    if (!opcao.value) continue;
    opcao.dataset.detalhe = `Região de ${REGIOES[opcao.value]}`;
    opcao.dataset.curto = `${opcao.value}ª · ${REGIOES[opcao.value]}`;
}
for (const opcao of filtroRegiao.options) {
    if (!opcao.value) continue;
    const geracao = Object.keys(REGIOES).find((g) => REGIOES[g] === opcao.value);
    opcao.dataset.detalhe = `${geracao}ª geração`;
}
document.querySelectorAll(".dropdown").forEach(criarDropdown);

// Ao escolher a geração no cadastro, a região correspondente é sugerida
cadGeracao.addEventListener("change", (evento) => {
    cadRegiao.value = REGIOES[evento.target.value];
    atualizarPrevia();
    agendarVerificacaoNumero();
});

let esperaDigitacao;
campoBusca.addEventListener("input", () => {
    botaoLimparBusca.hidden = !campoBusca.value;
    clearTimeout(esperaDigitacao);
    esperaDigitacao = setTimeout(carregarPokemons, 300);
});
campoBusca.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") carregarPokemons();
});

document.getElementById("botao-buscar").addEventListener("click", carregarPokemons);
botaoRedefinir.addEventListener("click", redefinirFiltros);
filtroRegiao.addEventListener("change", carregarPokemons);
filtroGeracao.addEventListener("change", carregarPokemons);
document.getElementById("botao-topo").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
document.getElementById("botao-cadastrar").addEventListener("click", () => abrirModal());
document.getElementById("botao-fechar").addEventListener("click", fecharModal);
document.getElementById("botao-cancelar").addEventListener("click", fecharModal);
seletorOrdem.addEventListener("change", renderizar);
formCadastro.addEventListener("submit", cadastrarPokemon);

modal.addEventListener("click", (evento) => {
    if (evento.target === modal) fecharModal();
});
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !modal.hidden) fecharModal();
});

carregarPokemons();
