"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import * as z from "zod";
import { PostSchema, type FormState } from "@/lib/definitions";
import { insertPost } from "@/lib/posts";
import { requireUser } from "@/lib/session";

export async function createPost(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();

  const values = {
    title: String(formData.get("title") ?? ""),
    content: String(formData.get("content") ?? ""),
  };
  const parsed = PostSchema.safeParse(values);
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const id = await insertPost(
    user.id,
    parsed.data.title,
    parsed.data.content,
  );
  revalidatePath("/");
  redirect(`/posts/${id}`);
}
