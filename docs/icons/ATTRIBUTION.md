# RicDOM アイコン — 出典とライセンス

## このセットについて

`docs/icons/icons.json` (ソースは `icons/src.json`) の 36 個のうち、**23 個は
[Feather](https://feathericons.com/) (MIT)、5 個は [Lucide](https://lucide.dev/) (ISC) に由来
します。RicDOM のオリジナルは 8 個です。** Feather と Lucide の著作権表示と許諾文の全文は、
このファイルの末尾にあります。由来のあるアイコンは、RicDOM 本体のライセンス
(PolyForm Noncommercial / Internal Use) ではなく、それぞれ元の MIT・ISC の許諾で使えます
(`LICENSE` の Third-Party Notices)。

v0.4.6 までのこのファイルは、「大半は RicDOM のオリジナル」「Lucide 由来は `contrast` だけ」と
書いていました。これは誤りでした (2026-12-12 に確かめて直しました)。v0.3.28 でアイコンを
入れたときの説明を、確かめずに使い続けていました。

`npm run build:icons` (= `node scripts/build_icons.js`) が `icons/src.json` を検証して
`docs/icons/icons.json` を再生成します。

## 由来の確かめ方 (2026-12-12)

同梱の 36 個を、Feather 4.29.2 の全アイコン (287 個) と Lucide 0.300.0・0.460.0 の全アイコンと
比べました。どれも 24×24 の線画 (線の太さ 2) として 48px で描き、塗られた画素の重なり
(共通部分 ÷ 和集合、1.00 = 同じ形) が最も大きいものを探しました。

- 0.99 以上は、数字の丸めだけが違う同じ形です。
- 0.99 未満でも、形を元に座標を変えたと読めるもの (`loader`、`eye`) は、元のアイコンの由来にしました。
- Lucide は Feather から分かれたセットなので、両方に同じ形があるときは Feather にしました。
- 矢印や `x` のような単純な形も、座標が同じなので由来に数えています。

後継の ricdom 2 (`miyoshi-tec/ricdom`) も同じ 36 個 (path も同じ) で、同じ表を持っています。
オリジナルの行の「一番近いもの」は、参考のためのいちばん重なりの大きいアイコンです。

| アイコン | 由来 | 元のアイコン (オリジナルは一番近いもの) | 重なり | 備考 |
| --- | --- | --- | --- | --- |
| `arrow-down` | Feather | Feather `arrow-down` | 0.99 |  |
| `arrow-left` | Feather | Feather `arrow-left` | 0.99 |  |
| `arrow-right` | Feather | Feather `arrow-right` | 0.99 |  |
| `arrow-up` | Feather | Feather `arrow-up` | 0.99 |  |
| `arrow-up-down` | Lucide | Lucide `arrow-up-down` | 0.99 | Feather には無い |
| `check` | Feather | Feather `check` | 1.00 |  |
| `chevron-down` | Feather | Feather `chevron-down` | 1.00 |  |
| `chevron-left` | Feather | Feather `chevron-left` | 1.00 |  |
| `chevron-right` | Feather | Feather `chevron-right` | 1.00 |  |
| `chevron-up` | Feather | Feather `chevron-up` | 1.00 |  |
| `circle-check` | Lucide | Lucide `circle-check` | 1.00 | Feather の `check-circle` とは形が違う |
| `circle-dot` | オリジナル | (Lucide `asterisk`) | 0.51 | 塗りつぶしの円 |
| `circle-x` | Feather | Feather `x-circle` | 1.00 |  |
| `contrast` | Lucide | Lucide `contrast` | 1.00 | v1 v0.4.1 で `ricdom-icon` CLI から取得 |
| `download` | Feather | Feather `download` | 1.00 |  |
| `external-link` | Feather | Feather `external-link` | 1.00 |  |
| `eye` | Lucide | Lucide `eye` (0.300.0) | 0.94 | 曲がり具合を少し変えたもの |
| `info` | Feather | Feather `info` | 1.00 |  |
| `loader` | Feather | Feather `loader` | 0.81 | 8 本の線の並びが同じで、線の長さを変えたもの |
| `menu` | Lucide | Lucide `menu` | 1.00 | Feather の `menu` は線が長い (0.90) |
| `minus` | Feather | Feather `minus` | 1.00 |  |
| `more-horizontal` | オリジナル | (Feather `minus`) | 0.29 | 点を短い線で描く |
| `more-vertical` | オリジナル | (Feather `more-vertical`) | 0.23 | 点を短い線で描く |
| `pencil` | Feather | Feather `edit-3` | 1.00 | Lucide 0.300.0 の `pen-line` も同じ形 |
| `play` | オリジナル | (Lucide `play`) | 0.53 | 角の丸い三角 |
| `plus` | Feather | Feather `plus` | 1.00 |  |
| `search` | オリジナル | (Feather `search`) | 0.40 | 円の大きさと柄の長さが違う |
| `send` | Feather | Feather `send` | 1.00 |  |
| `square` | オリジナル | (Lucide `rotate-ccw-square`) | 0.64 | 角の丸くない正方形 |
| `trash-2` | Feather | Feather `trash-2` | 1.00 |  |
| `triangle-alert` | Feather | Feather `alert-triangle` | 0.99 | 今の Lucide の形とは違う (0.87) |
| `upload` | Feather | Feather `upload` | 1.00 |  |
| `window-maximize` | オリジナル | (Lucide `rotate-ccw-square`) | 0.68 |  |
| `window-minimize` | Feather | Feather `minus` | 1.00 | `minus` と同じ形 |
| `window-restore` | オリジナル | (Lucide `bot`) | 0.52 |  |
| `x` | Feather | Feather `x` | 1.00 |  |

## 使い方

`ui_icon` (RicUI) に descriptor を渡します:

```javascript
// アイコンピッカー、または icons.json から「使う分だけ」コピーする
const ICONS = {
  check: { p: 'M20 6 9 17l-5-5' },
  x:     { p: 'M18 6 6 18M6 6l12 12' },
};

ui_icon(ICONS.check, { size: 20, label: '完了' });
```

descriptor 形式: `{ v?, s?, p }`
- `v` = viewBox (省略時 `0 0 24 24`)
- `s` = stroke-width (省略時 2、`null` で塗りつぶしモード)
- `p` = path の `d` 文字列、または複数 path の配列

`ricdom-icon` CLI (`scripts/icon.js`) とアイコンピッカー (`docs/icon_playground.html`) は、
Lucide から取得したアイコンにだけ帰属のコメントを付けます。同梱のアイコンには付きません。
上の表で由来のあるアイコンを配布物に入れるときは、このファイル (または下の Feather・Lucide の
表記) も一緒に入れてください。

## 別のアイコンセットを追加する場合

[Tabler](https://tabler.io/icons) (MIT) などの permissive ライセンスのアイコンを取り込むことも
できます。その場合:

1. 各セットの**ライセンス表記をこのファイルに残す**こと (ISC / MIT とも著作権表示と許諾文の
   保持が条件)。上の表にも由来を書く。
2. descriptor 形式 (`{ v, s, p }`) に変換して `icons/src.json` に追記するか、
   `scripts/build_icons.js` を拡張して SVG を直接読み込む。

   ※ `<rect>` / `<circle>` / `<line>` 等を含むアイコンは path に変換する (line/polyline は
     `M..L..` で厳密変換可能、rect/circle は arc 付き path に変換。`docs/icons/svg_to_descriptor.js`)。

## Feather

https://github.com/feathericons/feather

```
The MIT License (MIT)

Copyright (c) 2013-2023 Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Lucide

https://github.com/lucide-icons/lucide

```
ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```
