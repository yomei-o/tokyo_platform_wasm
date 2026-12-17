# tokyo_platform_wasm

[norio/tokyo-platform](https://github.com/norio/tokyo-platform)（高円寺駅を 2026年と 2126年で歩く Three.js 作品）を
**WebGL も WebGPU も無しで**動かす WASM 版です（作業中）。

**デモ: https://yomei-o.github.io/tokyo_platform_wasm/** ・ [2126年から始める](https://yomei-o.github.io/tokyo_platform_wasm/?year=2126) ・
[計測表示つき](https://yomei-o.github.io/tokyo_platform_wasm/?perf=1)

操作: クリックで開始、`WASD` で歩く、マウスで見回す、`T` で年を渡る、`P` で計測表示（解像度・ms・スレッド数）、`F` か下のボタンで全画面（最初は 16:9 の枠で、軽い）。

- シーン（駅・街・電車・2126年の植物）は、元の TypeScript（`upstream/src`）がブラウザ上でそのまま作ります。GPU は使いません。
- 描画は C++ のソフトウェアラスタライザ（`src/`）です。光は元の probe（`daylight.bin` / `afterlight.bin`）と、太陽の影マップから計算します。
- マルチスレッドで描きます（`sw.js` で cross-origin isolation にします）。使えない環境では 1 スレッド版で動きます。描画の解像度は約 30ms に収まるよう自動で変わります。
- URL オプション: `?year=2126`、`?perf=1`、`?scale=0.5`（解像度を固定）、`?st`（1 スレッド版）。

## 元の作品との違い

元の作品の水面反射（SSR）、ブルーム、日食の演出、ほこりや落ち葉の粒子、音はまだありません。
点字ブロックの突起（150万三角形）は省いています。遠くの草は間引いています。

## 中身

| | |
|---|---|
| `upstream/` | 元リポジトリの全ファイル（MIT。テクスチャ・元画像・光データ込み）。取り込んだコミットは `upstream/UPSTREAM_COMMIT` |
| `bake/` | 元の TS を組み立てて書き出す部分（`build.ts`、`export.ts`）と、Node での書き出し（`node bake.mjs`）、ページ用の各ビルド |
| `web/` | ページの入口（`main.ts`）とテクスチャの読み込み |
| `src/` | C++ レンダラと WASM の API |
| `tools/shot.cpp` | ネイティブで PNG を描く確認用 |
| `docs/` | GitHub Pages |

## ビルド

```sh
sh build/web.sh       # docs/ を全部作る（空、テクスチャ、app.js、tokyo{,_mt}.wasm）
sh build/native.sh    # 確認用の build/native/shot.exe（MSVC）
cd bake && node bake.mjs ../.cache/scene.bin   # シーンをファイルに書き出す
build/native/shot.exe .cache/scene.bin docs out.png future
cd bake && node check.mjs   # WebGL/WebGPU を切った Chrome で docs/ を開いてスクリーンショット
```

ライセンス: 元作品と同じ MIT（`upstream/LICENSE`）です。素材は CC0（`upstream/CREDITS.md`）です。
