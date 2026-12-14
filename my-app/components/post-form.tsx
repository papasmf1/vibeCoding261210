"use client";

import { useActionState } from "react";
import { createPost } from "@/app/actions/posts";
import { errorProps, FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function PostForm() {
  const [state, action, pending] = useActionState(createPost, undefined);
  const errors = state?.errors;

  return (
    <form action={action} className="grid gap-5">
      <FormField id="title" label="제목" errors={errors?.title}>
        <Input
          id="title"
          name="title"
          maxLength={100}
          defaultValue={state?.values?.title}
          {...errorProps("title", errors?.title)}
        />
      </FormField>
      <FormField id="content" label="내용" errors={errors?.content}>
        <Textarea
          id="content"
          name="content"
          maxLength={10000}
          className="min-h-64"
          defaultValue={state?.values?.content}
          {...errorProps("content", errors?.content)}
        />
      </FormField>
      <Button
        type="submit"
        size="lg"
        disabled={pending}
        className="justify-self-end"
      >
        {pending ? "등록 중…" : "등록"}
      </Button>
    </form>
  );
}
