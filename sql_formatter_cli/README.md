# SQL Formatter（sql-formatter-plus）を exe 化する手順（Windows）

## 前提

* Node.js はインストール済み

---

## 1. 作業ディレクトリに移動

```bash
cd <空ディレクトリ>
```

---

## 2. package.json を自動生成

```bash
npm init -y
```

---

## 3. sql-formatter-plus をインストール

```bash
npm install sql-formatter-plus
```

---

## 4. エントリーポイント（index.js）を作成

```js
#!/usr/bin/env node

const sqlFormatter = require('sql-formatter-plus');
const fs = require('fs');

const input = process.argv[2];

function formatSql(sql) {
  const formatted = sqlFormatter.format(sql);
  console.log(formatted);
}

if (input && input !== "-") {
  // ファイルから読み取り
  const sql = fs.readFileSync(input, "utf-8");
  formatSql(sql);
} else if (!process.stdin.isTTY || input === "-") {
  // 標準入力から読み取り
  let sql = "";
  process.stdin.setEncoding("utf-8");
  process.stdin.on("data", (chunk) => {
    sql += chunk;
  });
  process.stdin.on("end", () => {
    formatSql(sql);
  });
} else {
  console.error("Usage:");
  console.error("  sqlfmt <file.sql>");
  console.error("  cat file.sql | sqlfmt");
  console.error("  echo \"SELECT * FROM t;\" | sqlfmt");
  process.exit(1);
}
```

※ `index.js` はプロジェクト直下に作成

---

## 5. package.json を修正（CLI & pkg 設定）

```json
{
  "name": "sql_formatter_cli",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "private": true,
  "bin": {
    "sqlfmt": "./index.js"
  },
  "dependencies": {
    "sql-formatter-plus": "^1.3.6"
  }
}
```

※ 既存の package.json の`dependencies`をマージ

---

## 6. pkg をインストール

```bash
npm install -g pkg
```

---

## 7. exe をビルド

```bash
pkg . --targets node18-win-x64 --output sqlfmt.exe
```

---

## 8. 動作確認

```bash
sqlfmt.exe sample.sql
```

---

## 9. 配布用ファイル

```
sqlfmt.exe
```

これだけ配布すれば OK
（Node.js や npm は配布先に不要）

---

## 参考

* リポジトリ

  * [https://github.com/kufii/sql-formatter-plus](https://github.com/kufii/sql-formatter-plus)
* pkg

  * [https://www.npmjs.com/package/pkg](https://www.npmjs.com/package/pkg)

---

必要なら、

* 入力を標準入力対応
* オプション（--upper / --lower 等）
* GUI化

ここまで含めた **完成版 exe** の設計も一緒に詰めますよ。
