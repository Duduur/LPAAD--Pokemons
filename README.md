# LPAAD--Pokemons

Pokédex em Python com interface web em Flask, catálogo persistido em CSV e
exemplos em um notebook Jupyter.

## Recursos

- Cadastro e remoção de Pokémon.
- Busca por nome ou número e filtros por tipo, geração, região e favoritos.
- Sprites animados, variações shiny e formas regionais.
- Favoritos e dados do catálogo salvos em CSV.

## Estrutura

```text
Pokedex_v2/
├── Catalogo_Pokemon_2.1/
│   ├── catalogo.py
│   ├── jogo.py
│   ├── catalogo_pokemons.csv
│   └── main.ipynb
└── Pokedex_Front_v1/
    ├── app.py
    ├── requirements.txt
    ├── templates/
    └── static/
```

## Executar no Windows

Com o Python instalado, abra um terminal na raiz do repositório e execute:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r .\Pokedex_v2\Pokedex_Front_v1\requirements.txt
.\.venv\Scripts\python.exe .\Pokedex_v2\Pokedex_Front_v1\app.py
```

Abra <http://127.0.0.1:5000> no navegador e mantenha o terminal aberto.
Para parar, pressione `Ctrl + C`. Para iniciar novamente, repita o último comando.

As pastas `Catalogo_Pokemon_2.1` e `Pokedex_Front_v1` devem permanecer lado a lado.
O aplicativo calcula os caminhos dos módulos e do CSV a partir do próprio `app.py`.
As imagens são carregadas de serviços externos e precisam de conexão à internet.

O ambiente virtual `.venv` e os caches são locais e não fazem parte do repositório.
