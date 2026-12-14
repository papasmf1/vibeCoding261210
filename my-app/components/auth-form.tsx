"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, signup } from "@/app/actions/auth";
import { errorProps, FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const copy = {
  login: {
    title: "로그인",
    description: "가입한 이메일과 비밀번호를 입력해 주세요.",
    prompt: "아직 계정이 없으신가요?",
    href: "/signup",
    link: "회원 가입",
  },
  signup: {
    title: "회원 가입",
    description: "가입하면 게시판에 글을 쓸 수 있습니다.",
    prompt: "이미 계정이 있으신가요?",
    href: "/login",
    link: "로그인",
  },
} as const;

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const [state, action, pending] = useActionState(
    isSignup ? signup : login,
    undefined,
  );
  const text = copy[mode];
  const errors = state?.errors;

  return (
    <Card className="mx-auto w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <h1>{text.title}</h1>
        </CardTitle>
        <CardDescription>{text.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} noValidate className="grid gap-5">
          {isSignup && (
            <FormField id="name" label="이름" errors={errors?.name}>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                maxLength={30}
                defaultValue={state?.values?.name}
                {...errorProps("name", errors?.name)}
              />
            </FormField>
          )}
          <FormField id="email" label="이메일" errors={errors?.email}>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={state?.values?.email}
              {...errorProps("email", errors?.email)}
            />
          </FormField>
          <FormField
            id="password"
            label={isSignup ? "비밀번호 (8자 이상)" : "비밀번호"}
            errors={errors?.password}
          >
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              {...errorProps("password", errors?.password)}
            />
          </FormField>
          {state?.message && (
            <p role="alert" className="text-sm text-destructive">
              {state.message}
            </p>
          )}
          <Button type="submit" size="lg" disabled={pending}>
            {pending ? "처리 중…" : text.title}
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          {text.prompt}{" "}
          <Link
            href={text.href}
            className="font-medium text-foreground underline underline-offset-4"
          >
            {text.link}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
