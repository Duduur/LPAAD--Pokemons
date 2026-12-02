import sys
from functools import lru_cache
from pathlib import Path

import requests
from flask import Flask, jsonify, render_template, request

# Caminhos absolutos a partir deste arquivo, independentemente do terminal.
PASTA_FRONT = Path(__file__).resolve().parent
PASTA_PROJETO = PASTA_FRONT.parent
PASTA_CATALOGO = PASTA_PROJETO / "Catalogo_Pokemon_2.1"
CAMINHO_CSV = PASTA_CATALOGO / "catalogo_pokemons.csv"

for arquivo in ("jogo.py", "catalogo.py"):
    caminho = PASTA_CATALOGO / arquivo
    if not caminho.is_file():
        raise FileNotFoundError(f"Arquivo do catálogo não encontrado: {caminho}")

# Prioriza os módulos locais, mesmo ao executar de outra pasta.
sys.path.insert(0, str(PASTA_CATALOGO))
from jogo import Jogo, buscar_foto  # noqa: E402
from catalogo import Catalogo  # noqa: E402


app = Flask(__name__)

catalogo = Catalogo()
if CAMINHO_CSV.is_file():
    catalogo.importar_csv(CAMINHO_CSV)


# Funções auxiliares
def pokemon_para_dict(pokemon):
    return {
        "nome": pokemon.nome,
        "tipo1": pokemon.tipo1,
        "tipo2": pokemon.tipo2,
        "foto": pokemon.foto,
        "numero_pokedex": pokemon.numero_pokedex,
        "estagio_evolucao": pokemon.estagio_evolucao,
        "geracao": pokemon.geracao,
        "regiao": pokemon.regiao,
        "favorito": pokemon in catalogo.favoritos,
        "shiny": pokemon.shiny,
    }


def converter_inteiro(valor, campo):
    try:
        return int(valor)
    except (TypeError, ValueError):
        raise ValueError(f"O campo {campo} deve ser um número inteiro.")


def salvar():
    catalogo.exportar_csv(CAMINHO_CSV)


# Página
@app.route("/")
def index():
    return render_template("index.html")


# Listagem com busca e filtros (usa os métodos do Catalogo)
@app.route("/api/pokemons", methods=["GET"])
def listar():
    busca = request.args.get("busca", "").strip().lstrip("#")
    tipo = request.args.get("tipo", "")
    geracao = request.args.get("geracao", "")
    regiao = request.args.get("regiao", "")
    somente_favoritos = request.args.get("favoritos") == "1"

    resultado = list(catalogo.pokemons)

    if busca.isdigit():
        # Todas as variações daquele número (normal, shiny e formas regionais)
        resultado = catalogo.filtrar_por_numero(int(busca))
    elif busca:
        resultado = catalogo.filtrar_por_nome(busca)

    if tipo:
        encontrados = catalogo.filtrar_por_tipo(tipo)
        resultado = [p for p in resultado if p in encontrados]

    if geracao:
        encontrados = catalogo.filtrar_por_geracao(geracao)
        resultado = [p for p in resultado if p in encontrados]

    if regiao:
        encontrados = catalogo.filtrar_por_regiao(regiao)
        resultado = [p for p in resultado if p in encontrados]

    if somente_favoritos:
        resultado = [p for p in resultado if p in catalogo.favoritos]

    return jsonify([pokemon_para_dict(p) for p in resultado])


# Busca da imagem pelo nome
@app.route("/api/sprite")
def sprite():
    nome = request.args.get("nome", "").strip().lower()

    if not nome:
        return jsonify({"erro": "Informe o nome do Pokémon."}), 400

    shiny = request.args.get("shiny") == "1"

    return jsonify({"foto": buscar_foto(nome, shiny), "shiny": shiny})

def montar_pokemon(dados, original=None):
    """Cria um Jogo a partir do JSON do formulário (as validações ficam na classe Jogo).

    Na edição (original informado), a foto atual é mantida quando o nome e o shiny
    não mudaram; caso contrário o sprite é buscado de novo, como no cadastro.
    """
    nome = dados.get("nome", "")
    shiny = dados.get("shiny", False)

    if not isinstance(nome, str) or not nome.strip():
        raise ValueError("Informe o nome do Pokémon.")

    if not isinstance(shiny, bool):
        raise ValueError("O campo shiny deve ser verdadeiro ou falso.")

    numero_pokedex = converter_inteiro(
        dados.get("numero_pokedex"), "número da Pokédex"
    )

    estagio_evolucao = converter_inteiro(
        dados.get("estagio_evolucao"), "estágio de evolução"
    )

    geracao = converter_inteiro(
        dados.get("geracao"), "geração"
    )

    if dados.get("usar_numero") is True:
        pasta = "official-artwork/shiny" if shiny else "official-artwork"
        foto = (
            "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/"
            f"pokemon/other/{pasta}/{numero_pokedex}.png"
        )
    elif (original is not None
          and Catalogo._normalizar(nome) == Catalogo._normalizar(original.nome)
          and shiny == original.shiny):
        foto = original.foto
    else:
        foto = buscar_foto(nome, shiny)

    return Jogo(
        nome,
        dados.get("tipo1", ""),
        dados.get("tipo2") or None,
        geracao,
        foto,
        numero_pokedex,
        estagio_evolucao,
        dados.get("regiao", ""),
        shiny
    )


# Cadastro (o sprite é buscado pelo nome)
@app.route("/api/pokemons", methods=["POST"])
def cadastrar():
    dados = request.get_json() or {}

    try:
        pokemon = montar_pokemon(dados)
    except ValueError as erro:
        return jsonify({"erro": str(erro)}), 400

    numero_pokedex = pokemon.numero_pokedex
    if not catalogo.adicionar_pokemon(pokemon):
        return jsonify({"erro": f"Já existe um Pokémon com o número {numero_pokedex}."}), 409

    salvar()
    return jsonify(pokemon_para_dict(pokemon)), 201


# Edição (a variação original é identificada por número + região + shiny)
@app.route("/api/pokemons/<int:numero>", methods=["PUT"])
def editar(numero):
    regiao = request.args.get("regiao", "")
    shiny = request.args.get("shiny") == "true"

    original = catalogo.buscar_por_numero(numero, regiao, shiny)

    if original is None:
        return jsonify({"erro": "Pokémon não encontrado."}), 404

    dados = request.get_json() or {}

    try:
        novo = montar_pokemon(dados, original)
    except ValueError as erro:
        return jsonify({"erro": str(erro)}), 400

    # O Catalogo valida duplicidade e mantém o favorito na nova versão
    if not catalogo.atualizar_pokemon(original, novo):
        return jsonify({"erro": "Já existe outro Pokémon cadastrado com esses dados."}), 409

    salvar()
    return jsonify(pokemon_para_dict(novo))

# Remoção
@app.route("/api/pokemons/<int:numero>", methods=["DELETE"])
def remover(numero):
    regiao = request.args.get("regiao", "")
    shiny = request.args.get("shiny") == "true"

    pokemon = catalogo.buscar_por_numero(numero, regiao, shiny)

    if pokemon is None or not catalogo.remover_pokemon(pokemon):
        return jsonify({"erro": "Pokémon não encontrado."}), 404

    salvar()
    return jsonify({"removido": pokemon.nome})


# Favoritar / desfavoritar
@app.route("/api/pokemons/<int:numero>/favorito", methods=["POST"])
def alternar_favorito(numero):
    regiao = request.args.get("regiao", "")
    shiny = request.args.get("shiny") == "true"

    pokemon = catalogo.buscar_por_numero(numero, regiao, shiny)

    if pokemon is None:
        return jsonify({"erro": "Pokémon não encontrado."}), 404

    if pokemon in catalogo.favoritos:
        catalogo.desfavoritar_pokemon(pokemon)
    else:
        catalogo.favoritar_pokemon(pokemon)

    salvar()
    return jsonify(pokemon_para_dict(pokemon))


if __name__ == "__main__":
    app.run(debug=True)
