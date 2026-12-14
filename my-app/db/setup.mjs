// db/schema.sql의 테이블을 만든다. 여러 번 실행해도 안전하다.
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);
const statements = readFileSync(new URL("schema.sql", import.meta.url), "utf8")
  .split(";")
  .map((statement) => statement.trim())
  .filter(Boolean);

await sql.transaction(statements.map((statement) => sql.query(statement)));
console.log("테이블 준비 완료");
