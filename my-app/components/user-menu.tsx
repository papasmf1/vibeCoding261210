import { logout } from "@/app/actions/auth";
import { LinkButton } from "@/components/link-button";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/session";

export async function UserMenu() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <>
        <LinkButton href="/login" variant="ghost">
          로그인
        </LinkButton>
        <LinkButton href="/signup">
          회원 가입
        </LinkButton>
      </>
    );
  }

  return (
    <>
      <span className="truncate text-sm text-muted-foreground">
        {user.name}님
      </span>
      <form action={logout}>
        <Button type="submit" variant="outline">
          로그아웃
        </Button>
      </form>
    </>
  );
}
