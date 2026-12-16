# tokyo_platform_wasm

[norio/tokyo-platform](https://github.com/norio/tokyo-platform)（高円寺駅を 2026年と 2126年で歩く Three.js 作品）を
**WebGL も WebGPU も無しで**動かす WASM 版です（作業中）。

- シーン（駅・街・電車・2126年の植物）は元の TypeScript（`upstream/src`）がそのまま作ります。GPU は使いません。
- 描画は C++ のソフトウェアラスタライザ（`src/`）。光は元の probe（`daylight.bin` / `afterlight.bin`）と太陽の影から。

## 中身

| | |
|---|---|
| `upstream/` | 元リポジトリの全ファイル（MIT、テクスチャ・元画像・光データ込み）。コミットは `upstream/UPSTREAM_COMMIT` |
| `bake/` | 元の TS を Node で動かしてシーンを書き出す（`node bake.mjs`）。空のパノラマは `node sky.mjs` |
| `src/` | C++ レンダラ |
| `tools/shot.cpp` | ネイティブで PNG を描く確認用 |

ライセンス: 元作品と同じ MIT（`upstream/LICENSE`）、素材は CC0（`upstream/CREDITS.md`）。
