import Link from "next/link";
import { Suspense } from "react";
import { LinkButton } from "@/components/link-button";
import { formatDate, getPosts } from "@/lib/posts";

type Props = PageProps<"/">;

export default function HomePage({ searchParams }: Props) {
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">전체 글</h1>
        <LinkButton href="/posts/new" size="lg">
          글쓰기
        </LinkButton>
      </div>
      <Suspense fallback={<p className="text-muted-foreground">불러오는 중…</p>}>
        <PostList searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function PostList({ searchParams }: Pick<Props, "searchParams">) {
  const requested = Number((await searchParams).page);
  const { posts, page, pageCount } = await getPosts(
    Number.isSafeInteger(requested) && requested > 0 ? requested : 1,
  );

  if (posts.length === 0) {
    return (
      <p className="rounded-xl border border-dashed py-16 text-center text-muted-foreground">
        아직 글이 없습니다. 첫 글을 작성해 보세요.
      </p>
    );
  }

  return (
    <>
      <ul className="divide-y border-y">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={`/posts/${post.id}`}
              className="block px-2 py-4 hover:bg-muted"
            >
              <span className="block truncate font-medium">{post.title}</span>
              <span className="mt-1 block text-sm text-muted-foreground">
                {post.author} · {formatDate(post.createdAt)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {pageCount > 1 && (
        <nav
          aria-label="페이지 이동"
          className="mt-6 flex items-center justify-center gap-4 text-sm"
        >
          {page > 1 && (
            <LinkButton
              href={`/?page=${page - 1}`}
              variant="outline"
            >
              이전
            </LinkButton>
          )}
          <span>
            {page} / {pageCount}
          </span>
          {page < pageCount && (
            <LinkButton
              href={`/?page=${page + 1}`}
              variant="outline"
            >
              다음
            </LinkButton>
          )}
        </nav>
      )}
    </>
  );
}
