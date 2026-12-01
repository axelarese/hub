// Feature 1 · SSO — /sso/authorize : the fictional identity provider "Nova ID".
// It plays the company directory: it signs a person in and sends a one-time code to /sso/callback.
// PROTOTYPE: three variants behind ?variant=A|B|C (and ?show=empty). Read-only, buttons are stubs.
import { db } from "@/lib/db";
import { Empty, IdpA, IdpB, IdpC } from "./prototype/idp-variants";

export default async function IdpPage({
  searchParams,
}: {
  searchParams?: Promise<{ variant?: string; show?: string }>;
}) {
  const { variant, show } = (await searchParams) ?? {};
  const people =
    show === "empty"
      ? []
      : await db.user.findMany({
          select: { id: true, name: true, team: true, role: true },
          orderBy: { name: "asc" },
        });
  if (people.length === 0) {
    return (
      <main className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Nova ID</h1>
        <Empty />
      </main>
    );
  }
  if (variant === "B") return <IdpB people={people} />;
  if (variant === "C") return <IdpC people={people} />;
  return <IdpA people={people} />;
}
