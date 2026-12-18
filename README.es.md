# ARA 1601 — Periodic Table Explorer

[English](README.md) · [Português](README.pt-BR.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Un muro de fichas de elementos que buscas en tres idiomas.

## Qué hace

Explora un conjunto curado de 35 elementos — los 20 primeros completos (H a Ca) más los pesados conocidos (Fe, Cu, Zn, Br, Kr, Ag, I, Xe, Ba, W, Pt, Au, Hg, Pb, U) — con símbolo, nombres en inglés/portugués/español, masa atómica, grupo, período, categoría y electronegatividad de Pauling. La búsqueda acepta símbolo, número atómico o nombre en cualquiera de los tres idiomas (acento opcional: `oxigenio` encuentra O); filtros por categoría y período; conteo por categoría y nota de tendencia en cada respuesta.

![Captura de la interfaz](assets/print.png)

![Gráfico generado por el propio código](assets/grafico.svg)

## Demo

```sh
./bin/ara1601 demo
./bin/ara1601 explore exemplo/busca.json
```

La demo lista el período 2 (Li a Ne, 8 elementos) con tarjetas completas; el ejemplo busca `ferro` y encuentra Fe / Iron / Hierro.

## Cómo ejecutarlo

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

## API (solo local)

| Route | Description |
|---|---|
| `GET /` | Trilingual web interface |
| `GET /api/health` | `{"ok":true,"agente":"ara1601","porta":16010}` |
| `GET /api/demo` | Deterministic offline demo (JSON) |
| `POST /api/explore` | Main analysis (JSON in, JSON out) |

## Pruebas

```sh
make check
```

Tests cover the domain core, the three interface languages (same i18n keys in
EN/PT/ES, selector, linked READMEs) and the deterministic chart.

## Privacidad

Local-first: binds only to `127.0.0.1:16010`, standard library only, zero
dependencies, no external network, no CDN, no telemetry, no account.

## Límites honestos

35 de 118 elementos: un subconjunto didáctico, no la tabla completa. Las masas son pesos atómicos estándar redondeados como se muestran; la electronegatividad es de Pauling y falta (null) para He, Ne y Ar. Los nombres de categoría siguen el uso común de los libros.

Referencia educativa; para trabajo de laboratorio usa fichas oficiales y guías de seguridad de cada sustancia.

## Licencia

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
