# ARA 1601 — Periodic Table Explorer

[English](README.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Uma parede de azulejos de elementos que você busca em três idiomas.

## O que faz

Explora um conjunto curado de 35 elementos — os 20 primeiros completos (H a Ca) mais os pesados conhecidos (Fe, Cu, Zn, Br, Kr, Ag, I, Xe, Ba, W, Pt, Au, Hg, Pb, U) — com símbolo, nomes em inglês/português/espanhol, massa atômica, grupo, período, categoria e eletronegatividade de Pauling. A busca aceita símbolo, número atômico ou nome em qualquer dos três idiomas (acento opcional: `oxigenio` acha o O); filtros por categoria e período; contagem por categoria e nota de tendência acompanham cada resposta.

![Print da interface](assets/print.png)

![Gráfico gerado pelo próprio código](assets/grafico.svg)

## Demo

```sh
./bin/ara1601 demo
./bin/ara1601 explore exemplo/busca.json
```

A demo lista o período 2 (Li a Ne, 8 elementos) com cartões completos; o exemplo busca `ferro` e acha Fe / Iron / Hierro.

## Como rodar

```sh
make test
make demo
make serve   # http://127.0.0.1:16010
```

The web interface is fully trilingual (English by default, Português and
Español in the EN/PT/ES selector; the choice is saved in localStorage).
A interface web é trilíngue completa (inglês padrão, português e espanhol no
seletor EN/PT/ES, preferência salva). La interfaz web es trilingüe completa
(inglés por defecto, portugués y español en el selector EN/PT/ES).

## API (somente local)

| Route | Description |
|---|---|
| `GET /` | Trilingual web interface |
| `GET /api/health` | `{"ok":true,"agente":"ara1601","porta":16010}` |
| `GET /api/demo` | Deterministic offline demo (JSON) |
| `POST /api/explore` | Main analysis (JSON in, JSON out) |

## Testes

```sh
make check
```

Tests cover the domain core, the three interface languages (same i18n keys in
EN/PT/ES, selector, linked READMEs) and the deterministic chart.

## Privacidade

Local-first: binds only to `127.0.0.1:16010`, standard library only, zero
dependencies, no external network, no CDN, no telemetry, no account.

## Limites honestos

35 de 118 elementos — um subconjunto didático, não a tabela completa. As massas são pesos atômicos padrão arredondados como exibidos; a eletronegatividade é de Pauling e falta (null) para He, Ne e Ar. Os nomes de categoria seguem o uso comum dos livros.

Referência educacional; para trabalho de laboratório use fichas oficiais e orientações de segurança de cada substância.

## Licença

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
