"use client";
// PROTOTYPE — throwaway. Three looks for the header account corner. The Sign out buttons are stubs.
// Preview a role with ?as=employee|manager|admin.
import { useSearchParams } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PrototypeSwitcher, useVariant } from "./PrototypeSwitcher";

type User = { id: string; name: string; role: string };

export function AccountVariants({ user }: { user: User }) {
  const variant = useVariant();
  const as = useSearchParams().get("as");
  const role = as === "employee" || as === "manager" || as === "admin" ? as : user.role;
  const me = { ...user, role };
  return (
    <>
      {variant === "A" && <A me={me} />}
      {variant === "B" && <B me={me} />}
      {variant === "C" && <C me={me} />}
      <PrototypeSwitcher />
    </>
  );
}

// A — name and role as quiet text, a ghost "Sign out" button with its icon.
function A({ me }: { me: User }) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-right leading-tight">
        <div className="text-sm font-medium">{me.name}</div>
        <div className="text-xs capitalize text-muted-foreground">{me.role}</div>
      </div>
      <Button type="button" variant="ghost" className="min-h-11 sm:min-h-0">
        <LogOut /> Sign out
      </Button>
    </div>
  );
}

// B — avatar initial, name, the role as a soft chip, a pill button that is icon-only on a phone.
function B({ me }: { me: User }) {
  return (
    <div className="flex items-center gap-2">
      <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
        {me.name[0]}
      </span>
      <span className="hidden text-sm font-medium sm:inline">{me.name}</span>
      <Badge variant="secondary" className="capitalize">{me.role}</Badge>
      <Button type="button" variant="outline" className="min-h-11 rounded-full sm:min-h-0">
        <LogOut />
        <span className="sr-only sm:not-sr-only">Sign out</span>
      </Button>
    </div>
  );
}

// C — two stacked lines in one pill: name on top, role and a link-style "Sign out" below.
function C({ me }: { me: User }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border bg-card px-3 py-1.5">
      {me.role === "admin" && <ShieldCheck className="size-4 text-primary" />}
      <div className="leading-tight">
        <div className="text-sm font-medium">{me.name}</div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="capitalize">{me.role}</span>
          <span>·</span>
          <Button type="button" variant="link" size="xs" className="min-h-11 px-0 sm:min-h-0">
            Sign out
          </Button>
        </div>
      </div>
    </div>
  );
}
