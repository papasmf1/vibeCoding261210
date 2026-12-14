"use server";

import { redirect } from "next/navigation";
import * as z from "zod";
import { sql } from "@/lib/db";
import { LoginSchema, SignupSchema, type FormState } from "@/lib/definitions";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSession, deleteSession } from "@/lib/session";

export async function signup(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
  };
  const parsed = SignupSchema.safeParse({
    ...values,
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const { name, email, password } = parsed.data;
  const passwordHash = await hashPassword(password);
  const [user] = (await sql`
    INSERT INTO users (name, email, password_hash)
    VALUES (${name}, ${email}, ${passwordHash})
    ON CONFLICT (email) DO NOTHING
    RETURNING id`) as { id: number }[];
  if (!user) {
    return { errors: { email: ["이미 가입된 이메일입니다."] }, values };
  }

  await createSession(user.id);
  redirect("/");
}

export async function login(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = { email: String(formData.get("email") ?? "") };
  const parsed = LoginSchema.safeParse({
    ...values,
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const [user] = (await sql`
    SELECT id, password_hash AS hash FROM users
    WHERE email = ${parsed.data.email}`) as { id: number; hash: string }[];
  const valid = await verifyPassword(parsed.data.password, user?.hash);
  if (!user || !valid) {
    return { message: "이메일 또는 비밀번호가 올바르지 않습니다.", values };
  }

  await createSession(user.id);
  redirect("/");
}

export async function logout() {
  await deleteSession();
  redirect("/");
}
