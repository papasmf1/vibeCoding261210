import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let client: NeonQueryFunction<false, false> | undefined;

// 템플릿에 넣은 값은 모두 쿼리 파라미터로 전달된다.
export function sql(strings: TemplateStringsArray, ...params: unknown[]) {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL 환경 변수가 필요합니다.");
    client = neon(url);
  }
  return client(strings, ...params);
}
