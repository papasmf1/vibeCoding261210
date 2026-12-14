import * as z from "zod";

const email = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email({ error: "올바른 이메일 주소를 입력해 주세요." }));

export const SignupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "이름은 2자 이상 입력해 주세요." })
    .max(30, { error: "이름은 30자 이하로 입력해 주세요." }),
  email,
  password: z
    .string()
    .min(8, { error: "비밀번호는 8자 이상이어야 합니다." })
    .max(128, { error: "비밀번호는 128자 이하여야 합니다." }),
});

export const LoginSchema = z.object({
  email,
  password: z
    .string()
    .min(1, { error: "비밀번호를 입력해 주세요." })
    .max(128, { error: "비밀번호는 128자 이하여야 합니다." }),
});

export const PostSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { error: "제목을 입력해 주세요." })
    .max(100, { error: "제목은 100자 이하로 입력해 주세요." }),
  content: z
    .string()
    .trim()
    .min(1, { error: "내용을 입력해 주세요." })
    .max(10000, { error: "내용은 10,000자 이하로 입력해 주세요." }),
});

export type FormState =
  | {
      errors?: Record<string, string[] | undefined>;
      message?: string;
      // 오류가 나도 입력값이 사라지지 않도록 돌려준다. (비밀번호 제외)
      values?: Record<string, string>;
    }
  | undefined;
