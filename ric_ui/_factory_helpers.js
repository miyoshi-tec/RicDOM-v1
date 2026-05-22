// RicUI — factory helpers (internal)
//
// create_ui_* ファクトリは内部 event listener / interval / animationend 等から
// 自分自身の再描画をトリガーする必要があるため、RicDOM が set trap 経由で
// `inst.__notify` をファクトリ instance に自動注入する。
//
// この注入は **「ファクトリを state のトップレベル (s.foo = create_ui_xxx(...))
// に置く」** ことで初めて発火する。state 外で生成して module level const として
// 持つと __notify は undefined のまま — 内部状態 (splitter._cl 等) は変化するが
// 全体再描画が呼ばれず、ユーザーから見ると「コンポーネントが固まった」状態になる。
//
// `safe_notify(inst, factory_name)` を経由することで:
//   - __notify があれば従来どおり再描画
//   - 無ければ factory_name ごとに **1 回だけ** console.warn を出して、
//     state 配置の誤りであることを 5 秒で気付かせる
//
// 既存の正しい使い方には何の影響もない (typeof check が増えるだけ)。
//
// 詳しくは TUTORIAL.md「ありがちな誤用 — create_ui_* を state 外に置かない」
// 参照 (SPEC.md 冒頭の API 表でも canon を明示)。

'use strict';

// factory_name ごとに warn 済みかを記録する。spam 防止。
const _warned = new Set();

const safe_notify = (inst, factory_name) => {
  if (typeof inst.__notify === 'function') {
    inst.__notify();
    return;
  }
  if (_warned.has(factory_name)) return;
  _warned.add(factory_name);
  // 概念的には開発時のみ出したいが、RicDOM 自体に DEV フラグが無いので常時出す。
  // 正しく state に入れていれば __notify はあるため、正規 user は踏まない。
  console.warn(
    '[RicDOM] ' + factory_name + '() instance has no __notify — ' +
    'place the factory at the top level of state so RicDOM can wire it up:\n' +
    '  create_RicDOM(target, { my_widget: ' + factory_name + '({...}) })\n' +
    'Internal events (collapse / theme-change / etc.) will not trigger re-render ' +
    'until you do this. See TUTORIAL.md "ありがちな誤用".'
  );
};

// test 用: warning 履歴を全クリア。各テスト間で独立にしたいときに呼ぶ。
// production の user code から触る必要はない (公開はしない予定だが、
// ric_ui/index.js でも export しない方針なので別 module から require する形)。
const _reset_safe_notify_warnings = () => { _warned.clear(); };

// ──────────────────────────────────────────────
// hljs (highlight.js) の未読み込み警告 (v0.3.22〜)
// ──────────────────────────────────────────────
// ui_code_pre / ui_md_pre は window.hljs があれば syntax highlight、
// 無ければプレーンテキストにフォールバックする。後者は silent だったため
// 「なぜハイライトされない?」が分かりにくかった (App-B dev 報告)。
// 初回 1 度だけ warn を出して dev に気付かせる。
// SSR / Node 環境 (= window 自体が無い) では発火しない。
// 両ファイルから同じ helper を呼ぶことで「複数 component 使用時も計 1 回」を保証。
let _hljs_warned = false;
const warn_hljs_missing = () => {
  if (_hljs_warned) return;
  if (typeof console === 'undefined' || typeof console.warn !== 'function') return;
  _hljs_warned = true;
  console.warn(
    '[RicUI] ui_code_pre / ui_md_pre: window.hljs が見つかりません。' +
    'シンタックスハイライト無しのプレーンテキスト表示にフォールバックしています。' +
    '有効化するには <script src="highlight.min.js"> 等で hljs を window グローバルに読み込んでください。',
  );
};

// test 用 reset
const _reset_hljs_warning = () => { _hljs_warned = false; };

module.exports = {
  safe_notify, _reset_safe_notify_warnings,
  warn_hljs_missing, _reset_hljs_warning,
};
