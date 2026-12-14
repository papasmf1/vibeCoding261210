import type { Metadata } from "next";
import { Suspense } from "react";
import { PostForm } from "@/components/post-form";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "글쓰기" };

export default function NewPostPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">글쓰기</h1>
      <Suspense fallback={<p className="text-muted-foreground">불러오는 중…</p>}>
        <ProtectedForm />
      </Suspense>
    </>
  );
}

async function ProtectedForm() {
  await requireUser();
  return <PostForm />;
}
