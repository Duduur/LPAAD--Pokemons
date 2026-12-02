# Pokédex – Front-end v1

Interface web para o `Catalogo_Pokemon_2.1`. O `app.py` importa as classes
`Jogo` e `Catalogo` e a função `buscar_foto`.

Use a [Pokédex online no Render](https://pokedex-46tz.onrender.com/) ou veja a [visão geral do projeto](../../README.md).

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
