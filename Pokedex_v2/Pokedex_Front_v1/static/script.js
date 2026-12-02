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
// O back-end identifica cada Pokémon pelo número (na URL) + nome (Catalogo.buscar_por_numero).
function parametrosVariacao(pokemon) {
    return new URLSearchParams({ nome: pokemon.nome });
}

function descreverVariacao(pokemon) {
    return pokemon.nome;
}

// Shiny é só visual: guarda quais cards estão mostrando o sprite shiny (não vai para o CSV)
const cardsShiny = new Set();

function chavePokemon(pokemon) {
    return `${pokemon.numero_pokedex}|${pokemon.nome}`;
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

    if (resposta.ok) cardsShiny.delete(chavePokemon(pokemon));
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
const cadDescricao = document.getElementById("cad-descricao");
const infoStatus = document.getElementById("info-status");
let buscaSprite = 0;
let timerSprite;
let buscaInfo = 0;
let modoSprite = "nome"; // "nome", "numero" ou "atual" (foto já salva, na edição)
let pokemonEditando = null; // variação sendo editada (null = cadastro novo)

// LEDs do topo indicam o estado da busca: "buscando", "ok" ou "erro"
function definirEstado(estado, topo = pokedexTopo) {
    topo.dataset.estado = estado || "";
}

function urlPorNumero(numero) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${numero}.png`;
}

function limparSprite() {
    buscaSprite++;
    buscaInfo++;
    infoStatus.textContent = "";
    clearTimeout(timerSprite);
    spriteReserva = "";
    spritePreview.hidden = true;
    spritePreview.removeAttribute("src");
    alternativa.hidden = true;
    usarNumero.checked = false;
    modoSprite = "nome";
    definirEstado("");
    spriteStatus.textContent = "Digite o nome para visualizar a imagem.";
}

// Na edição, se o nome continua o do cadastro, o servidor mantém a foto
// salva; então a prévia mostra essa mesma foto.
function mantemFotoAtual() {
    return Boolean(pokemonEditando)
        && cadNome.value.trim().toLowerCase() === pokemonEditando.nome.toLowerCase();
}

// PNG estático (gen5) tentado uma única vez quando o GIF não carregar
let spriteReserva = "";

function mostrarFotoAtual() {
    buscaSprite++;
    modoSprite = "atual";
    definirEstado("buscando");
    spriteStatus.textContent = "Carregando imagem atual...";
    spriteReserva = pokemonEditando.foto_estatica || "";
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
        const resposta = await fetch("/api/sprite?" + new URLSearchParams({nome}));
        const dados = await resposta.json();
        if (id !== buscaSprite || modal.hidden) return;
        if (!resposta.ok) {
            definirEstado("erro");
            spriteStatus.textContent = dados.erro;
            alternativa.hidden = false;
            return;
        }
        // A confirmação só aparece quando a imagem realmente carregar (evento "load")
        spriteReserva = dados.foto_estatica || "";
        spritePreview.src = dados.foto;
    } catch {
        if (id === buscaSprite) {
            definirEstado("erro");
            spriteStatus.textContent = "Não foi possível conectar ao servidor local.";
        }
    }
}

// Número nacional e descrição pelo nome (buscar_informacoes do jogo.py, via /api/informacoes)
async function buscarInformacoes() {
    const nome = cadNome.value.trim();
    const id = ++buscaInfo;
    if (!nome) return;
    infoStatus.textContent = "Buscando número e descrição...";
    try {
        const resposta = await fetch("/api/informacoes?" + new URLSearchParams({nome}));
        const dados = await resposta.json();
        if (id !== buscaInfo || modal.hidden) return;
        if (!resposta.ok) {
            infoStatus.textContent = `${dados.erro} Preencha o número manualmente.`;
            return;
        }
        cadNumero.value = dados.numero_pokedex;
        cadDescricao.value = dados.descricao;
        infoStatus.textContent = "Número e descrição preenchidos automaticamente.";
        if (usarNumero.checked) visualizarAlternativa();
        atualizarPrevia();
        agendarVerificacaoNumero();
    } catch {
        if (id === buscaInfo) infoStatus.textContent = "Não foi possível conectar ao servidor local.";
    }
}

cadNome.addEventListener("input", () => {
    limparSprite();
    agendarVerificacaoNumero();
    if (cadNome.value.trim()) {
        timerSprite = setTimeout(() => {
            visualizarSprite();
            buscarInformacoes();
        }, 450);
    }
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
    spriteReserva = "";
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
        : "Imagem encontrada!";
});
spritePreview.addEventListener("error", () => {
    if (modal.hidden || !spritePreview.getAttribute("src")) return;
    // Sem GIF animado: troca pelo PNG estático correspondente (continua pixel art)
    if (modoSprite !== "numero" && spriteReserva && spritePreview.getAttribute("src") !== spriteReserva) {
        spritePreview.src = spriteReserva;
        spriteReserva = "";
        return;
    }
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
    const nome = cadNome.value.trim();
    if (!nome || !cadNumero.value || !Number.isInteger(numero) || numero < 1) return;
    try {
        // Conflito = mesmo número + mesmo nome (Catalogo.buscar_por_numero no servidor)
        const resposta = await fetch(`/api/pokemons/${numero}?` + new URLSearchParams({nome}));
        if (id !== buscaNumero || modal.hidden) return;
        if (resposta.ok) {
            const existente = await resposta.json();
            marcarNumero(`Já usado por ${descreverVariacao(existente)}.`);
        }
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
                marcarNumero("Esse Pokémon já está cadastrado.");
                cadNumero.focus();
            }
            formErro.textContent = resultado.erro;
            formErro.hidden = false;
            return;
        }

        // O nome pode ter mudado: o card editado continua com o shiny que estava
        if (editando && cardsShiny.delete(chavePokemon(editando))) cardsShiny.add(chavePokemon(resultado));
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

// ---------- Transformação Shiny (card e detalhes) ----------
// Ativar: o sprite clareia, estrelas de 4 pontas giram ao redor, faíscas se espalham e,
// no auge do brilho, o sprite troca para o Shiny. Desativar: esmaece e troca suavemente.
// O efeito fica numa camada absoluta (.efeito-shiny) e só usa transform/opacity/filter,
// então não desloca o layout. Cada "palco" guarda um número da troca atual: cliques
// rápidos cancelam a anterior sem deixar estrelas ou classes presas.
const DURACAO_SHINY = 800; // ms (deve acompanhar o CSS)
const TROCA_SHINY = 300;   // ms: momento da troca do sprite, no auge do brilho
const trocasShiny = new WeakMap();

function cancelarShiny(palco) {
    trocasShiny.set(palco, (trocasShiny.get(palco) || 0) + 1);
    palco.classList.remove("shiny-ativando", "shiny-desativando");
    for (const efeito of palco.querySelectorAll(".efeito-shiny")) efeito.remove();
}

function criarEfeitoShiny(palco, imagem) {
    const efeito = document.createElement("span");
    efeito.className = "efeito-shiny";
    efeito.setAttribute("aria-hidden", "true");
    efeito.innerHTML = `<b class="aura-shiny"></b>`;
    const raio = Math.max(36, (imagem.offsetWidth || 120) * 0.5);
    const adicionar = (classe, quantidade, distancia, atrasoMaximo, tamanhos) => {
        for (let i = 0; i < quantidade; i++) {
            const angulo = (i / quantidade) * 2 * Math.PI + Math.random() * 0.6;
            const raioItem = raio * (distancia + Math.random() * 0.45);
            const item = document.createElement("i");
            item.className = classe;
            item.style.setProperty("--x", `${Math.round(Math.cos(angulo) * raioItem)}px`);
            item.style.setProperty("--y", `${Math.round(Math.sin(angulo) * raioItem)}px`);
            item.style.setProperty("--atraso", `${Math.round(Math.random() * atrasoMaximo)}ms`);
            item.style.setProperty("--tamanho", `${tamanhos[0] + Math.round(Math.random() * (tamanhos[1] - tamanhos[0]))}px`);
            efeito.appendChild(item);
        }
    };
    adicionar("estrela", 8, 0.55, 220, [16, 26]);
    adicionar("faisca", 12, 0.8, 150, [3, 6]);
    palco.appendChild(efeito);
}

// A animação começa na hora; o sprite novo carrega em paralelo (carregando = Promise da URL)
// e trocar(url) é chamada no auge do brilho. Devolve false se foi cancelada.
async function animarShiny(palco, imagem, ativar, carregando, trocar) {
    cancelarShiny(palco);
    const id = trocasShiny.get(palco);
    void palco.offsetWidth; // reinicia as animações mesmo em cliques seguidos
    palco.classList.add(ativar ? "shiny-ativando" : "shiny-desativando");
    if (ativar) criarEfeitoShiny(palco, imagem);

    const [url] = await Promise.all([carregando, esperar(TROCA_SHINY)]);
    if (trocasShiny.get(palco) !== id) return false;
    trocar(url);

    await esperar(DURACAO_SHINY - TROCA_SHINY);
    if (trocasShiny.get(palco) === id) cancelarShiny(palco);
    return true;
}

// Ícone de brilho usado nos botões shiny
const ICONE_SHINY = `
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="M10 5.5Q10 14 18.5 14Q10 14 10 22.5Q10 14 1.5 14Q10 14 10 5.5Z" fill="currentColor"/>
        <path d="M18 1.5Q18 6 22.5 6Q18 6 18 10.5Q18 6 13.5 6Q18 6 18 1.5Z" fill="currentColor"/>
    </svg>`;

function criarCard(pokemon, indice) {
    const item = document.createElement("li");
    const chave = chavePokemon(pokemon);
    let shinyCard = cardsShiny.has(chave);
    item.className = shinyCard ? "card card-e-shiny" : "card";
    item.style.animationDelay = `${Math.min(indice, 12) * 30}ms`;
    item.tabIndex = 0;
    item.setAttribute("aria-label", `Ver detalhes de ${pokemon.nome}`);

    let tipos = criarTipo(pokemon.tipo1);
    if (pokemon.tipo2) tipos += criarTipo(pokemon.tipo2);

    item.innerHTML = `
        <div class="card-imagem">
            <img src="${escapar(shinyCard ? pokemon.foto_shiny : pokemon.foto)}" alt="${escapar(pokemon.nome)}" loading="lazy">
            <button type="button" class="card-favorito ${pokemon.favorito ? "ativo" : ""}"
                    title="${pokemon.favorito ? "Desfavoritar" : "Favoritar"}">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6L2.5 9.3l6.6-.8z"
                          fill="currentColor"/>
                </svg>
            </button>
            <button type="button" class="card-shiny" aria-pressed="${shinyCard}"
                    title="${shinyCard ? "Ver sprite normal" : "Ver sprite shiny"}">
                ${ICONE_SHINY}
                <span class="visualmente-oculto">Shiny</span>
            </button>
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

    // Sem GIF animado: troca pelo PNG estático (só se o erro for da imagem atual)
    const imagemCard = item.querySelector(".card-imagem img");
    imagemCard.addEventListener("error", () => {
        const animado = shinyCard ? pokemon.foto_shiny : pokemon.foto;
        const estatico = shinyCard ? pokemon.foto_shiny_estatica : pokemon.foto_estatica;
        if (estatico && imagemCard.getAttribute("src") === animado) imagemCard.src = estatico;
    });

    // Alterna entre o sprite normal e o shiny sem alterar o cadastro
    const botaoShinyCard = item.querySelector(".card-shiny");
    const caixaImagem = item.querySelector(".card-imagem");
    botaoShinyCard.addEventListener("click", () => {
        shinyCard = !shinyCard;
        const ativar = shinyCard;
        if (ativar) cardsShiny.add(chave);
        else cardsShiny.delete(chave);
        botaoShinyCard.setAttribute("aria-pressed", String(ativar));
        botaoShinyCard.title = ativar ? "Ver sprite normal" : "Ver sprite shiny";

        // Pré-carrega o sprite (GIF ou, se faltar, o PNG) durante o brilho: a troca não pisca
        const animado = ativar ? pokemon.foto_shiny : pokemon.foto;
        const estatico = ativar ? pokemon.foto_shiny_estatica : pokemon.foto_estatica;
        animarShiny(caixaImagem, imagemCard, ativar, carregarImagem([animado, estatico]), (url) => {
            imagemCard.src = url || animado;
            item.classList.toggle("card-e-shiny", ativar);
        });
    });

    // Clique no card (fora dos botões) abre os detalhes
    item.addEventListener("click", (evento) => {
        if (!evento.target.closest("button")) abrirDetalhes(pokemon, item);
    });
    item.addEventListener("keydown", (evento) => {
        if (evento.target === item && (evento.key === "Enter" || evento.key === " ")) {
            evento.preventDefault();
            abrirDetalhes(pokemon, item);
        }
    });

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
// A mesma animação serve para o cadastro e para os detalhes: cada modal tem o seu
// fundo (.modal-fundo), o seu aparelho (.pokedex) e a sua capa (.pokedex-capa).
function criarAnimacaoPokedex(fundo, aparelho, aoFechar) {
    const capa = aparelho.querySelector(".pokedex-capa");
    let timer;

    // A capa (Pokédex fechada) cobre a metade esquerda + a dobradiça e gira na borda
    // da tampa direita. As medidas vêm do layout atual, então valem em qualquer largura.
    function posicionarCapa() {
        const esq = aparelho.querySelector(".pokedex-esq");
        const dir = aparelho.querySelector(".pokedex-dir");
        const vertical = getComputedStyle(aparelho).flexDirection === "column";
        const largura = vertical ? esq.offsetWidth : dir.offsetLeft - esq.offsetLeft;
        const altura = dir.offsetTop - esq.offsetTop;
        // Lado a lado, a capa vai do topo ao fim do aparelho (bottom: 0): se o conteúdo
        // crescer durante a animação (ex.: botões de forma chegando), ela acompanha.
        Object.assign(capa.style, {
            left: `${esq.offsetLeft}px`,
            top: `${esq.offsetTop}px`,
            width: `${largura}px`,
            height: vertical ? `${altura}px` : "",
            bottom: vertical ? "" : "0px"
        });
        // Fechada, a Pokédex fica centralizada (no modo empilhado ela já começa no topo)
        const deslizeX = vertical ? 0 : aparelho.offsetWidth / 2 - (esq.offsetLeft + largura / 2);
        aparelho.style.setProperty("--deslize-x", `${Math.round(deslizeX)}px`);
        aparelho.style.setProperty("--deslize-y", "0px");
    }

    function finalizar() {
        clearTimeout(timer);
        fundo.removeEventListener("animationend", aoTerminar);
        if (fundo.classList.contains("fechando")) {
            fundo.classList.remove("fechando");
            fundo.hidden = true;
            document.body.classList.remove("sem-rolagem");
            aoFechar();
        }
        fundo.classList.remove("abrindo");
    }

    function aoTerminar(evento) {
        if (evento.target !== fundo && !fundo.contains(evento.target)) return;
        const fim = fundo.classList.contains("fechando") ? "fundo-sair" : "abrir-tampa";
        if (evento.animationName.startsWith(fim)) finalizar();
    }

    return function animar(classe, tempo) {
        clearTimeout(timer);
        fundo.removeEventListener("animationend", aoTerminar);
        fundo.classList.remove("abrindo", "fechando");
        void fundo.offsetWidth; // reinicia a animação mesmo se a classe for repetida
        fundo.classList.add(classe);
        posicionarCapa(); // medido já com a classe aplicada (layout final da animação)
        fundo.addEventListener("animationend", aoTerminar);
        timer = setTimeout(finalizar, tempo + 150);
    };
}

// Ao fechar o cadastro, o foco volta para o botão de cadastro (ou para o card, se veio dos detalhes)
let focoAposCadastro = null;
const animarModal = criarAnimacaoPokedex(modal, formCadastro, () => {
    const destino = focoAposCadastro && document.contains(focoAposCadastro)
        ? focoAposCadastro
        : document.getElementById("botao-cadastrar");
    focoAposCadastro = null;
    destino.focus();
});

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
    cadDescricao.value = pokemon.descricao || "";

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

// ---------- Modal de detalhes ----------
// Mostra os atributos salvos e permite ver, só na tela, o sprite shiny e as formas
// Mega / Gigantamax que a PokéAPI informar (buscar_informacoes do jogo.py).
const modalDetalhes = document.getElementById("modal-detalhes");
const pokedexDetalhes = document.getElementById("pokedex-detalhes");
const detalhesTopo = document.getElementById("detalhes-topo");
const detalhesTela = document.getElementById("detalhes-tela");
const detalhesSprite = document.getElementById("detalhes-sprite");
const detalhesStatus = document.getElementById("detalhes-status");
const detalhesNome = document.getElementById("detalhes-nome");
const detalhesForma = document.getElementById("detalhes-forma");
const detalhesSeloShiny = document.getElementById("detalhes-shiny");
const detalhesBotaoShiny = document.getElementById("detalhes-botao-shiny");
const detalhesShinyEstado = document.getElementById("detalhes-shiny-estado");
const detalhesFormas = document.getElementById("detalhes-formas");
const formasBotoes = document.getElementById("formas-botoes");
const formasStatus = document.getElementById("formas-status");
const detDescricao = document.getElementById("det-descricao");

const ROTULOS_FORMAS = { mega: "Mega", megax: "Mega X", megay: "Mega Y", gmax: "Gigantamax" };

let pokemonDetalhes = null;
let formasDetalhes = [];
let formaAtual = null;      // null = forma normal
let shinyDetalhes = false;
let buscaDetalhes = 0;
let focoAposDetalhes = null;
let aposFecharDetalhes = null;

const animarDetalhes = criarAnimacaoPokedex(modalDetalhes, pokedexDetalhes, () => {
    const proximo = aposFecharDetalhes;
    aposFecharDetalhes = null;
    if (proximo) proximo();
    else if (focoAposDetalhes && document.contains(focoAposDetalhes)) focoAposDetalhes.focus();
});

// "charizard-megax" -> "Mega X" (só o texto do botão)
function rotuloForma(forma) {
    return ROTULOS_FORMAS[forma.nome.split("-").pop()] || forma.nome;
}

// ----- Transformação (Mega Evolução / Gigantamax) -----
// 1) "transformando": energia se concentra e o sprite atual vira uma silhueta brilhante;
// 2) "revelando": clarão, as partículas se espalham e o novo sprite surge do brilho.
// Cada troca recebe um número (trocaSprite); trocas antigas são ignoradas, então
// cliques rápidos entre as formas nunca misturam sprites nem deixam efeitos presos.
const DURACAO_CARGA = 750;   // ms (deve acompanhar o CSS da fase "transformando")
const DURACAO_REVELAR = 850; // ms (fase "revelando")
const TOTAL_PARTICULAS = 16;
const particulasTransformacao = document.getElementById("transformacao-particulas");
let trocaSprite = 0;

function esperar(ms) {
    return new Promise((resolver) => setTimeout(resolver, Math.max(0, ms)));
}

// Pré-carrega a primeira imagem que existir (GIF animado e, se faltar, o PNG estático).
// URLs que já falharam (ex.: Gigantamax sem GIF) não são pedidas de novo.
const urlsIndisponiveis = new Set();

function carregarImagem(urls) {
    return new Promise((resolver) => {
        const tentar = (indice) => {
            if (indice >= urls.length) return resolver(null);
            if (!urls[indice] || urlsIndisponiveis.has(urls[indice])) return tentar(indice + 1);
            const imagem = new Image();
            imagem.onload = () => resolver(urls[indice]);
            imagem.onerror = () => {
                urlsIndisponiveis.add(urls[indice]);
                tentar(indice + 1);
            };
            imagem.src = urls[indice];
        };
        tentar(0);
    });
}

// Os efeitos (transformação e brilho do Shiny) nascem no centro real do sprite
function centralizarEfeito() {
    const alvo = detalhesSprite.hidden ? detalhesStatus : detalhesSprite;
    const centro = alvo.offsetTop + alvo.offsetHeight / 2;
    detalhesTela.style.setProperty("--centro-efeito", `${Math.round(centro)}px`);
}

function limparTransformacao() {
    detalhesTela.classList.remove("transformando", "revelando", "energia-mega", "energia-gmax");
    particulasTransformacao.innerHTML = "";
}

function criarParticulas() {
    for (let i = 0; i < TOTAL_PARTICULAS; i++) {
        const angulo = (i / TOTAL_PARTICULAS) * 2 * Math.PI + Math.random() * 0.4;
        const distancia = 80 + Math.random() * 60;
        const particula = document.createElement("i");
        particula.style.setProperty("--x", `${Math.round(Math.cos(angulo) * distancia)}px`);
        particula.style.setProperty("--y", `${Math.round(Math.sin(angulo) * distancia)}px`);
        particula.style.setProperty("--atraso", `${Math.round(Math.random() * 250)}ms`);
        particula.style.setProperty("--tamanho", `${4 + Math.round(Math.random() * 5)}px`);
        particulasTransformacao.appendChild(particula);
    }
}

// Tipos exibidos: os da forma selecionada (temporário) ou os do cadastro
function mostrarTiposDetalhes() {
    const tiposForma = formaAtual && formaAtual.tipos && formaAtual.tipos.length ? formaAtual.tipos : null;
    const [tipo1, tipo2] = tiposForma || [pokemonDetalhes.tipo1, pokemonDetalhes.tipo2];
    let tipos = criarTipo(tipo1);
    if (tipo2) tipos += criarTipo(tipo2);
    document.getElementById("detalhes-tipos").innerHTML = tipos;
    document.getElementById("det-tipo1").textContent = tipo1;
    document.getElementById("det-tipo2").textContent = tipo2 || "Nenhum";
    for (const id of ["det-tipo1", "det-tipo2"]) {
        document.getElementById(id).classList.toggle("tipo-da-forma", Boolean(tiposForma));
    }
}

// Fundo brilhante da tela e selo "Shiny" (na animação Shiny, aplicados no auge do brilho)
function aplicarVisualShiny() {
    detalhesSeloShiny.hidden = !shinyDetalhes;
    detalhesTela.classList.toggle("shiny", shinyDetalhes);
}

function atualizarInfoForma(adiarShiny = false) {
    detalhesNome.textContent = pokemonDetalhes.nome;
    detalhesForma.hidden = !formaAtual;
    detalhesForma.textContent = formaAtual ? rotuloForma(formaAtual) : "";
    detalhesBotaoShiny.setAttribute("aria-pressed", String(shinyDetalhes));
    detalhesShinyEstado.textContent = shinyDetalhes ? "ON" : "OFF";
    if (!adiarShiny) aplicarVisualShiny();
    for (const botao of formasBotoes.children) {
        botao.setAttribute("aria-pressed", String(botao.dataset.forma === (formaAtual ? formaAtual.nome : "")));
    }
    mostrarTiposDetalhes();
}

function exibirSpriteDetalhes(url) {
    detalhesSprite.alt = `${pokemonDetalhes.nome}${formaAtual ? " " + rotuloForma(formaAtual) : ""}${shinyDetalhes ? " shiny" : ""}`;
    detalhesSprite.src = url; // já pré-carregada: aparece sem piscar
    detalhesSprite.hidden = false;
    detalhesStatus.hidden = true;
    definirEstado("ok", detalhesTopo);
}

function mostrarSpriteIndisponivel() {
    detalhesSprite.hidden = true;
    detalhesStatus.hidden = false;
    detalhesStatus.textContent = "Sprite indisponível para esta versão.";
    definirEstado("erro", detalhesTopo);
}

// efeitoShiny: anima a troca normal <-> Shiny (vale para a forma atual: Mega, Gigantamax, regional)
async function mostrarSpriteDetalhes({ transformar = false, ocultar = false, efeitoShiny = false } = {}) {
    const id = ++trocaSprite;
    const origem = formaAtual || pokemonDetalhes;
    const animado = shinyDetalhes ? origem.foto_shiny : origem.foto;
    const estatico = shinyDetalhes ? origem.foto_shiny_estatica : origem.foto_estatica;
    const animarTrocaShiny = efeitoShiny && !transformar && !detalhesSprite.hidden;

    cancelarShiny(detalhesTela); // uma troca nova interrompe a animação Shiny anterior
    atualizarInfoForma(animarTrocaShiny);
    limparTransformacao();
    if (ocultar) {
        detalhesSprite.hidden = true;
        detalhesSprite.removeAttribute("src");
    }
    detalhesStatus.hidden = !detalhesSprite.hidden; // o sprite anterior fica até o novo carregar
    detalhesStatus.textContent = "Carregando imagem...";
    definirEstado("buscando", detalhesTopo);

    if (transformar) {
        centralizarEfeito();
        void detalhesTela.offsetWidth; // reinicia as animações mesmo em cliques seguidos
        detalhesTela.classList.add("transformando",
            formaAtual.nome.endsWith("-gmax") ? "energia-gmax" : "energia-mega");
        criarParticulas();
    }

    const inicio = performance.now();
    const carregando = carregarImagem([animado, estatico]);

    // Shiny: a animação começa na hora e o sprite troca no auge do brilho
    if (animarTrocaShiny) {
        const ativar = shinyDetalhes;
        centralizarEfeito();
        await animarShiny(detalhesTela, detalhesSprite, ativar, carregando, (url) => {
            if (id !== trocaSprite || modalDetalhes.hidden) return;
            aplicarVisualShiny();
            if (!url) {
                mostrarSpriteIndisponivel();
                return;
            }
            exibirSpriteDetalhes(url);
            // "Estouro" de brilhos já existente, agora no auge da transformação
            detalhesTela.classList.remove("estouro");
            void detalhesTela.offsetWidth;
            if (ativar) detalhesTela.classList.add("estouro");
        });
        return;
    }

    const url = await carregando;
    if (id !== trocaSprite || modalDetalhes.hidden) return;

    if (transformar) {
        await esperar(DURACAO_CARGA - (performance.now() - inicio));
        if (id !== trocaSprite || modalDetalhes.hidden) return;
    }

    if (!url) {
        limparTransformacao();
        aplicarVisualShiny();
        mostrarSpriteIndisponivel();
        return;
    }

    exibirSpriteDetalhes(url);

    if (transformar) {
        detalhesTela.classList.add("revelando");
        await esperar(DURACAO_REVELAR);
        if (id === trocaSprite) limparTransformacao();
    }
}

function renderizarFormas() {
    formasBotoes.innerHTML = "";
    // O seletor só aparece quando há Mega Evolução ou Gigantamax
    detalhesFormas.hidden = formasDetalhes.length === 0;
    if (!formasDetalhes.length) return;

    for (const forma of [null, ...formasDetalhes]) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "forma-botao";
        botao.dataset.forma = forma ? forma.nome : "";
        botao.textContent = forma ? rotuloForma(forma) : "Normal";
        botao.setAttribute("aria-pressed", String(forma === formaAtual));
        botao.addEventListener("click", () => {
            if (formaAtual === forma) return;
            formaAtual = forma;
            // Mega / Gigantamax ganham a animação de transformação; "Normal" só troca o sprite
            mostrarSpriteDetalhes({ transformar: forma !== null });
        });
        formasBotoes.appendChild(botao);
    }
}

async function carregarDetalhes(pokemon) {
    const id = ++buscaDetalhes;
    formasStatus.textContent = "Buscando Mega Evoluções e Gigantamax...";
    try {
        const url = `/api/pokemons/${pokemon.numero_pokedex}/detalhes?${parametrosVariacao(pokemon)}`;
        const resposta = await fetch(url);
        const dados = await resposta.json();
        if (id !== buscaDetalhes || modalDetalhes.hidden) return;
        if (!resposta.ok) {
            formasStatus.textContent = dados.erro;
            return;
        }
        detDescricao.textContent = dados.descricao;
        formasDetalhes = dados.formas;
        formasStatus.textContent = dados.formas_disponiveis
            ? ""
            : "Não foi possível consultar as formas na PokéAPI.";
        renderizarFormas();
    } catch {
        if (id === buscaDetalhes) formasStatus.textContent = "Não foi possível conectar ao servidor.";
    }
}

function abrirDetalhes(pokemon, card) {
    pokemonDetalhes = pokemon;
    focoAposDetalhes = card;
    formasDetalhes = [];
    formaAtual = null;
    shinyDetalhes = cardsShiny.has(chavePokemon(pokemon)); // começa como o card está
    renderizarFormas();
    detalhesTela.classList.remove("estouro");

    document.getElementById("detalhes-numero").textContent = formatarNumero(pokemon.numero_pokedex);
    document.getElementById("det-nome").textContent = pokemon.nome;
    document.getElementById("det-numero").textContent = formatarNumero(pokemon.numero_pokedex);
    document.getElementById("det-geracao").textContent = `Geração ${pokemon.geracao}`;
    document.getElementById("det-regiao").textContent = pokemon.regiao;
    document.getElementById("det-estagio").textContent = pokemon.estagio_evolucao;
    document.getElementById("det-favorito").textContent = pokemon.favorito ? "Sim ★" : "Não";
    detDescricao.textContent = pokemon.descricao;

    modalDetalhes.hidden = false;
    mostrarSpriteDetalhes({ ocultar: true });
    document.body.classList.add("sem-rolagem");
    animarDetalhes("abrindo", TEMPO_ABRIR);
    document.getElementById("detalhes-fechar").focus({ preventScroll: true });
    carregarDetalhes(pokemon);
}

function fecharDetalhes(depois = null) {
    if (modalDetalhes.hidden || modalDetalhes.classList.contains("fechando")) return;
    buscaDetalhes++;
    trocaSprite++; // cancela qualquer transformação em andamento
    limparTransformacao();
    cancelarShiny(detalhesTela);
    aposFecharDetalhes = depois;
    animarDetalhes("fechando", TEMPO_FECHAR);
}

detalhesBotaoShiny.addEventListener("click", () => {
    shinyDetalhes = !shinyDetalhes;
    mostrarSpriteDetalhes({ efeitoShiny: true });
});

document.getElementById("detalhes-fechar").addEventListener("click", () => fecharDetalhes());
document.getElementById("detalhes-cancelar").addEventListener("click", () => fecharDetalhes());
document.getElementById("detalhes-editar").addEventListener("click", () => {
    const pokemon = pokemonDetalhes;
    fecharDetalhes(() => {
        focoAposCadastro = focoAposDetalhes;
        abrirModal(pokemon);
    });
});
modalDetalhes.addEventListener("click", (evento) => {
    if (evento.target === modalDetalhes) fecharDetalhes();
});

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
    if (evento.key !== "Escape") return;
    if (!modal.hidden) fecharModal();
    else if (!modalDetalhes.hidden) fecharDetalhes();
});

carregarPokemons();
