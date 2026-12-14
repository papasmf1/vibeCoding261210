import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LinkButton } from "@/components/link-button";
import { formatDate, getPost } from "@/lib/posts";

type Props = PageProps<"/posts/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).id);
  return { title: post?.title ?? "글을 찾을 수 없습니다" };
}

export default function PostPage({ params }: Props) {
  return (
    <>
      <Suspense fallback={<p className="text-muted-foreground">불러오는 중…</p>}>
        <PostArticle params={params} />
      </Suspense>
      <div className="mt-8 border-t pt-6">
        <LinkButton href="/" variant="outline">
          목록으로
        </LinkButton>
      </div>
    </>
  );
}

async function PostArticle({ params }: Pick<Props, "params">) {
  const post = await getPost((await params).id);
  if (!post) notFound();

  return (
    <article>
      <h1 className="text-2xl font-bold wrap-anywhere">{post.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {post.author} · {formatDate(post.createdAt)}
      </p>
      <div className="mt-8 leading-7 whitespace-pre-wrap wrap-anywhere">
        {post.content}
      </div>
    </article>
  );
}
