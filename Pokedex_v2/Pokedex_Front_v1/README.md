# Pokédex – Front-end v1

Interface web para o `Catalogo_Pokemon_2.1`. O `app.py` importa as classes
`Jogo` e `Catalogo` e a função `buscar_foto`.

## Estrutura

```
Catalogo_Pokemon_2.1/        <- classes, notebook e dados do catálogo
Pokedex_Front_v1/
├── app.py                   <- servidor Flask (rotas que chamam o Catalogo)
├── requirements.txt
├── templates/index.html     <- página
└── static/
    ├── style.css
    └── script.js            <- busca, filtros, ordenação, cadastro, favoritos
```

As duas pastas devem ficar **lado a lado**. Se estiverem em outro lugar, ajuste
`PASTA_CATALOGO` no início do `app.py`.

## Como rodar

No Windows, abra o terminal na raiz do repositório, onde está o `README.md`
principal, e execute:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r .\Pokedex_v2\Pokedex_Front_v1\requirements.txt
.\.venv\Scripts\python.exe .\Pokedex_v2\Pokedex_Front_v1\app.py
```

Abra http://127.0.0.1:5000 no navegador.

Se aparecer `ModuleNotFoundError: No module named 'requests'` ou `'flask'`,
o Python usado para executar o programa está sem essas dependências. Usar
`python.exe -m pip` do próprio `.venv` garante que a instalação e a execução
ocorram no mesmo ambiente. O comando `python` sozinho também pode apontar
para o atalho da Microsoft Store no Windows; o caminho explícito acima evita esse atalho.

## O que a tela faz

| Recurso | Método do back-end usado |
|---|---|
| Busca por nome | `filtrar_por_nome` |
| Busca por número | `filtrar_por_numero` |
| Filtro por tipo / geração / região | `filtrar_por_tipo`, `filtrar_por_geracao`, `filtrar_por_regiao` |
| Somente favoritos | lista `catalogo.favoritos` |
| Cadastrar Pokémon | `buscar_foto` + `Jogo(...)` + `adicionar_pokemon` |
| Favoritar (estrela) | `favoritar_pokemon` / `desfavoritar_pokemon` |
| Remover (lixeira, aparece ao passar o mouse) | `remover_pokemon` |
| Persistência | `importar_csv` ao iniciar, `exportar_csv` após cada alteração |

"Surpreenda-me!" e "Organizar por" só reorganizam os cards na tela.

Os sprites animados são carregados do Pokémon Showdown. Use o nome em inglês,
por exemplo `Squirtle` ou `Mr-Mime`. Também há suporte a sprites shiny e formas
regionais, como `Alola Raichu` ou `Raichu-Alola`. O carregamento da imagem depende
da disponibilidade do sprite no serviço externo.
