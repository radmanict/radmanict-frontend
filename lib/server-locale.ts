import { cookies } from "next/headers";

export type PublicLocale = "fa" | "en";

export async function getPublicLocale(): Promise<PublicLocale> {
  const store = await cookies();
  return store.get("radman-locale")?.value === "en" ? "en" : "fa";
}
