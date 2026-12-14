import { LinkButton } from "@/components/link-button";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold">페이지를 찾을 수 없습니다</h1>
      <p className="mt-2 mb-6 text-muted-foreground">
        주소가 잘못되었거나 없는 글입니다.
      </p>
      <LinkButton href="/">
        게시판으로 이동
      </LinkButton>
    </div>
  );
}
