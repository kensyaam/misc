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
