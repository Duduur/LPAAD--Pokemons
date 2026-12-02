import requests

def buscar_foto(nome, shiny=False):
    nome = nome.strip().lower()
    regioes = ["alola", "galar", "hisui", "paldea"]

    for regiao in regioes:
        if nome.startswith(regiao + " "):
            nome = nome[len(regiao) + 1:]
            nome = "".join(c for c in nome if c.isalnum()) + "-" + regiao
            break

        if nome.endswith("-" + regiao):
            nome = "".join(c for c in nome[:-(len(regiao) + 1)] if c.isalnum()) + "-" + regiao
            break
    else:
        nome = "".join(c for c in nome if c.isalnum())

    if shiny:
        pasta = "gen5ani-shiny"
    else:
        pasta = "gen5ani"

    return f"https://play.pokemonshowdown.com/sprites/{pasta}/{nome}.gif"


class Jogo:
    def __init__(self, nome, tipo1, tipo2, geracao, foto, numero_pokedex, estagio_evolucao, regiao, shiny=False):
        self._nome = self._validar_string(nome, "nome").title()
        self._tipo1 = self._validar_string(tipo1, "tipo1")
        self._tipo2 = self._validar_tipo2(tipo2)
        self._foto = self._validar_string(foto, "foto")
        self._numero_pokedex = self._validar_int(numero_pokedex, "número da Pokédex")
        self._estagio_evolucao = self._validar_int(estagio_evolucao, "estágio de evolução")
        self._geracao = self._validar_int(geracao, "geração")
        self._regiao = self._validar_string(regiao, "regiao")
        self._shiny = self._validar_bool(shiny)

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

    @staticmethod
    def _validar_bool(valor):
        if not isinstance(valor, bool):
            raise ValueError("O atributo shiny deve ser um valor booleano.")
        return valor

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
    def shiny(self):
        return self._shiny

    # Representação textual
    def __str__(self):
        tipos = self.tipo1

        if self.tipo2 is not None:
            tipos += f" / {self.tipo2}"

        return (f"#{self.numero_pokedex:03d} - {self.nome} ({tipos}) - "
                f"Geração: {self.geracao} - Estágio: {self.estagio_evolucao} - "
                f"Shiny: {self.shiny}")

    def mostrar_detalhe(self):
        print(self)
        print(f"Foto: {self.foto}")
