import requests
from deep_translator import GoogleTranslator, MyMemoryTranslator



def normalizar_nome(nome):
    nome = Jogo._validar_string(nome, "nome").lower()
    nome = nome.replace("♀", "f").replace("♂", "m").replace("é", "e")
    regioes = ["alola", "galar", "hisui", "paldea"]

    for regiao in regioes:
        if nome.startswith(regiao + " "):
            return "".join(c for c in nome[len(regiao) + 1:] if c.isalnum()) + "-" + regiao
        if nome.endswith("-" + regiao) or nome.endswith(" " + regiao):
            return "".join(c for c in nome[:-(len(regiao) + 1)] if c.isalnum()) + "-" + regiao

    if nome.startswith("mega "):
        nome = nome[5:]
        if nome.endswith(" x") or nome.endswith(" y"):
            return nome[:-2].replace(" ", "") + "-mega" + nome[-1]
        return nome.replace(" ", "") + "-mega"

    if nome.startswith("gigantamax "):
        return nome[11:].replace(" ", "") + "-gmax"

    for forma in ["megax", "megay", "mega", "gmax"]:
        if nome.endswith("-" + forma):
            return "".join(c for c in nome[:-(len(forma) + 1)] if c.isalnum()) + "-" + forma

    return "".join(c for c in nome if c.isalnum())


def buscar_foto(nome, shiny=False, animado = True):
    nome = normalizar_nome(nome)

    # Prioriza o GIF animado; o PNG estático (gen5) é usado quando não houver GIF.
    if animado:
        pasta = "gen5ani"
        extensao = "gif"
    else:
        pasta = "gen5"
        extensao = "png"

    if shiny:
        pasta += "-shiny"

    return f"https://play.pokemonshowdown.com/sprites/{pasta}/{nome}.{extensao}"


# Número nacional, descrição e formas disponíveis (com seus tipos) na PokéAPI.
def buscar_informacoes(nome, traduzir=True):
    nome = normalizar_nome(nome)
    especie = nome.split("-")[0]
    nomes_api = {"mrmime": "mr-mime", "mrrime": "mr-rime", "mimejr": "mime-jr",
                 "nidoranf": "nidoran-f", "nidoranm": "nidoran-m", "hooh": "ho-oh",
                 "porygonz": "porygon-z", "typenull": "type-null", "jangmoo": "jangmo-o",
                 "hakamoo": "hakamo-o", "kommoo": "kommo-o", "tapu koko": "tapu-koko",
                 "tapukoko": "tapu-koko", "tapulele": "tapu-lele", "tapubulu": "tapu-bulu",
                 "tapufini": "tapu-fini", "greattusk": "great-tusk",
                 "screamtail": "scream-tail", "brutebonnet": "brute-bonnet",
                 "fluttermane": "flutter-mane", "slitherwing": "slither-wing",
                 "sandyshocks": "sandy-shocks", "irontreads": "iron-treads",
                 "ironbundle": "iron-bundle", "ironhands": "iron-hands",
                 "ironjugulis": "iron-jugulis", "ironmoth": "iron-moth",
                 "ironthorns": "iron-thorns", "roaringmoon": "roaring-moon",
                 "ironvaliant": "iron-valiant", "walkingwake": "walking-wake",
                 "ironleaves": "iron-leaves", "gougingfire": "gouging-fire",
                 "ragingbolt": "raging-bolt", "ironboulder": "iron-boulder",
                 "ironcrown": "iron-crown", "wochien": "wo-chien",
                 "chienpao": "chien-pao", "tinglu": "ting-lu", "chiyu": "chi-yu"}
    especie = nomes_api.get(especie, especie)
    url = f"https://pokeapi.co/api/v2/pokemon-species/{especie}/"
    resposta = requests.get(url, timeout=10)
    resposta.raise_for_status()
    dados = resposta.json()

    descricao = "Descrição não disponível."
    for texto in dados["flavor_text_entries"]:
        if texto["language"]["name"] == "en":
            descricao = " ".join(texto["flavor_text"].split())
            break

    # Tipos da PokéAPI com os mesmos nomes usados no catálogo.
    tipos_api = {"normal": "Normal", "fire": "Fogo", "water": "Água", "grass": "Planta",
                 "electric": "Elétrico", "ice": "Gelo", "fighting": "Lutador",
                 "poison": "Veneno", "ground": "Terrestre", "flying": "Voador",
                 "psychic": "Psíquico", "bug": "Inseto", "rock": "Pedra",
                 "ghost": "Fantasma", "dragon": "Dragão", "dark": "Sombrio",
                 "steel": "Aço", "fairy": "Fada"}

    formas = []
    tipos_formas = {}
    for variedade in dados["varieties"]:
        forma = variedade["pokemon"]["name"]
        if forma.endswith(("-mega", "-mega-x", "-mega-y", "-gmax")):
            forma_nome = forma.replace("-mega-x", "-megax").replace("-mega-y", "-megay")
            formas.append(forma_nome)

            # Tipos da forma alternativa (ex.: Mega Charizard X é Fogo / Dragão)
            tipos_formas[forma_nome] = []
            try:
                resposta_forma = requests.get(variedade["pokemon"]["url"], timeout=10)
                resposta_forma.raise_for_status()
                for tipo in resposta_forma.json()["types"]:
                    nome_tipo = tipo["type"]["name"]
                    tipos_formas[forma_nome].append(tipos_api.get(nome_tipo, nome_tipo.title()))
            except requests.RequestException:
                pass

    #tRADUÇÃO DA DESCRIÇÃO DO POKEMON PARA PORTUGUÊS
    descricao = descricao.replace("\n", " ").replace("\f", " ")
    if traduzir:
        try:
            descricao = GoogleTranslator(
            source="en", target="pt"
            ).translate(descricao)
        except Exception:
            # Segunda opção do deep-translator; se também falhar, mantém o original
            try:
                descricao = MyMemoryTranslator(
                source="en-GB", target="pt-BR"
                ).translate(descricao)
            except Exception:
                pass


    return {"numero_pokedex": dados["id"], "descricao": descricao, "formas": formas,
            "tipos_formas": tipos_formas}


class Jogo:
    def __init__(self, nome, tipo1, tipo2, geracao, foto, numero_pokedex, estagio_evolucao, regiao, descricao="Descrição não disponível."):
        self._nome = self._validar_string(nome, "nome").title()
        self._tipo1 = self._validar_string(tipo1, "tipo1")
        self._tipo2 = self._validar_tipo2(tipo2)
        self._foto = self._validar_string(foto, "foto")
        self._numero_pokedex = self._validar_int(numero_pokedex, "número da Pokédex")
        self._estagio_evolucao = self._validar_int(estagio_evolucao, "estágio de evolução")
        self._geracao = self._validar_int(geracao, "geração")
        self._regiao = self._validar_string(regiao, "regiao")
        self._descricao = self._validar_string(descricao, "descricao")

    # Validação
    @staticmethod
    def _validar_string(valor, atributo):
        if not isinstance(valor, str) or not valor.strip():
            raise ValueError(f"O atributo {atributo} deve ser um texto não vazio!")
        return valor.strip()

    @staticmethod
    def _validar_int(valor, atributo):
        if type(valor) is not int or valor <= 0:
            raise ValueError(f"O atributo {atributo} deve ser um número inteiro positivo.")
        return valor

    @staticmethod
    def _validar_tipo2(valor):
        if valor is None:
            return None
        if isinstance(valor, str) and not valor.strip():
            return None
        return Jogo._validar_string(valor, "tipo2")

    # Propriedades de leitura
    @property
    def nome(self):
        return self._nome

    @property
    def tipo1(self):
        return self._tipo1

    @property
    def tipo2(self):
        return self._tipo2


    @property
    def foto(self):
        return self._foto

    @property
    def numero_pokedex(self):
        return self._numero_pokedex

    @property
    def estagio_evolucao(self):
        return self._estagio_evolucao

    @property
    def geracao(self):
        return self._geracao
    
    @property
    def regiao(self):
        return self._regiao

    @property
    def descricao(self):
        return self._descricao

    # Representação textual
    def __str__(self):
        tipos = self.tipo1

        if self.tipo2 is not None:
            tipos += f" / {self.tipo2}"

        return (f"#{self.numero_pokedex:03d} - {self.nome} ({tipos}) - "
                f"Geração: {self.geracao} - Estágio: {self.estagio_evolucao} - "
                f"Região: {self.regiao}")

    def mostrar_detalhe(self):
        print(self)
        print(f"Foto: {self.foto}")
        print(f"Descrição: {self.descricao}")
