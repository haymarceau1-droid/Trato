import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AccountView } from "@/components/account/account-view";
import { getUser } from "@/lib/listings/queries";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Mi perfil", robots: { index: false } };

export default async function AccountPage() {
  const user = await getUser();
  if (!user || !user.profile) redirect("/acceder?next=/cuenta");

  const supabase = await createClient();
  const [{ data: mine }, { count: favs }] = await Promise.all([
    supabase.from("listings").select("status, views_count").eq("user_id", user.id),
    supabase.from("favorites").select("*", { count: "exact", head: true }).eq("user_id", user.id),
  ]);
  const listings = mine ?? [];

  return (
    <AccountView
      userId={user.id}
      email={user.email}
      profile={user.profile}
      stats={{
        active: listings.filter((l) => l.status === "active").length,
        sold: listings.filter((l) => l.status === "sold").length,
        views: listings.reduce((n, l) => n + (l.views_count ?? 0), 0),
        favorites: favs ?? 0,
      }}
    />
  );
}
