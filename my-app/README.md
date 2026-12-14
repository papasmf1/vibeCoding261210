# 게시판

Next.js, TypeScript, shadcn/ui로 만든 회원제 게시판입니다. Node.js 20.9 이상이 필요합니다.

`.env.example`을 `.env.local`로 복사해 Neon 연결 문자열을 넣은 뒤 실행하세요.

```bash
npm install
npm run db:setup   # 테이블 생성 (처음 한 번)
npm run dev
```

http://localhost:3000 에서 열립니다.

- 글 목록과 본문은 누구나 볼 수 있고, 글쓰기는 로그인이 필요합니다.
- 데이터는 Neon(PostgreSQL)에 저장합니다. 테이블 정의는 `db/schema.sql`에 있습니다.
- 비밀번호는 scrypt로 해시하고, 로그인 세션은 DB에 저장합니다(7일 유지).

배포할 때는 호스팅 환경 변수에 `DATABASE_URL`을 등록하세요.
