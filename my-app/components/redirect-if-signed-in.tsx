import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

export async function RedirectIfSignedIn() {
  if (await getCurrentUser()) redirect("/");
  return null;
}
