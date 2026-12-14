import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { sql } from "./db";

export const PAGE_SIZE = 10;

export type PostSummary = {
  id: number;
  title: string;
  author: string;
  createdAt: Date;
};
export type Post = PostSummary & { content: string };

// connection(): 빌드 시점이 아니라 요청 시점의 DB 내용을 읽게 한다.
export async function getPosts(requestedPage: number) {
  await connection();
  const [{ total }] = (await sql`
    SELECT COUNT(*)::int AS total FROM posts`) as { total: number }[];
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, pageCount);
  const posts = (await sql`
    SELECT p.id, p.title, u.name AS author, p.created_at AS "createdAt"
    FROM posts p JOIN users u ON u.id = p.author_id
    ORDER BY p.id DESC
    LIMIT ${PAGE_SIZE} OFFSET ${(page - 1) * PAGE_SIZE}`) as PostSummary[];
  return { posts, page, pageCount };
}

export const getPost = cache(async (id: string): Promise<Post | null> => {
  await connection();
  // INTEGER 범위를 넘지 않는 양의 정수만 허용한다.
  if (!/^[1-9]\d{0,8}$/.test(id)) return null;
  const [post] = (await sql`
    SELECT p.id, p.title, p.content, u.name AS author, p.created_at AS "createdAt"
    FROM posts p JOIN users u ON u.id = p.author_id
    WHERE p.id = ${Number(id)}`) as Post[];
  return post ?? null;
});

export async function insertPost(
  authorId: number,
  title: string,
  content: string,
) {
  const [post] = (await sql`
    INSERT INTO posts (title, content, author_id)
    VALUES (${title}, ${content}, ${authorId})
    RETURNING id`) as { id: number }[];
  return post.id;
}

const dateFormat = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Seoul",
});
export const formatDate = (date: Date) => dateFormat.format(date);
