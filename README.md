# The World in One Day — Thursday 3 December 2026

[![make.fun bounty](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/lxgy1024/news-image-20261203-lxgy1024/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard)
[![reward](https://make.fun/badge/news-image-20261203/lxgy1024/news-image-20261203-lxgy1024/reward.svg)](https://make.fun/bounty/news-image-20261203)

A one-image summary of the world news of Thursday, 3 December 2026, built for
the make.fun bounty
[news-image-20261203](https://make.fun/bounty/news-image-20261203).

The picture is a newspaper front-page collage. Under the masthead
"THURSDAY 3 DECEMBER 2026 — THE WORLD IN ONE DAY" it shows the day's biggest
stories, one panel each:

- **Kyiv** — a Russian strike hits a shopping centre, at least 4 killed
- **Strait of Hormuz** — an oil tanker hits a sea mine and catches fire
- **Climate** — November heat tops 2°C above pre-industrial levels, a first
  (Copernicus data)
- **Nepal** — 3,915 people missing from August's floods confirmed dead
- **Washington** — Nvidia's chief admits chip smuggling to senators; Bitcoin
  falls to a two-year low
- **Israel** — Eisenkot's coalition bid to unseat Netanyahu nears its deadline

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies the picture stored in this
repository (`entry.png`, 1024×1024, under the 1 MiB limit) to
`/output/entry.png` — or to `$MAKEFUN_OUTPUT_DIR/entry.png` when that variable
is set. It runs with no network and writes identical bytes on every run.

## License

MIT — see [LICENSE](LICENSE).
