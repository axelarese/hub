// PROTOTYPE — throwaway. Three looks for /login. Buttons are stubs. Preview the error state with ?show=error.
import { ArrowRight, ShieldCheck, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function Err({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <p className="flex items-center gap-2 rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
      <TriangleAlert className="size-4 shrink-0" /> Sign-in expired. Try again.
    </p>
  );
}

// A — the pattern of docs/ui.md: one centred card, the Nova ID name, one pill button.
export function LoginA({ error }: { error: boolean }) {
  return (
    <main className="grid place-items-center py-10">
      <Card className="w-full max-w-sm space-y-5 rounded-2xl border bg-card p-6 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
          <ShieldCheck />
        </span>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sign in</h1>
          <p className="text-sm text-muted-foreground">Nova ID</p>
        </div>
        <Err show={error} />
        <Button type="button" className="min-h-11 w-full rounded-full">Sign in with Nova ID</Button>
      </Card>
    </main>
  );
}

// B — a coloured ink hero on one side (a band on a phone), the action on the other.
export function LoginB({ error }: { error: boolean }) {
  return (
    <main className="grid overflow-hidden rounded-2xl border bg-card md:grid-cols-2">
      <div className="flex flex-col justify-between gap-10 bg-ink p-8 text-white md:min-h-96">
        <span className="text-lg font-bold">Hub</span>
        <div>
          <p className="text-3xl font-bold tracking-tight">Your apps.<br />Your access.<br />Your days off.</p>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-5 p-8">
        <h1 className="text-3xl font-bold tracking-tight">Sign in</h1>
        <Err show={error} />
        <Button type="button" className="min-h-11 rounded-full">Sign in with Nova ID</Button>
        <p className="text-xs text-muted-foreground">Nova Conseil</p>
      </div>
    </main>
  );
}

// C — no card: the provider itself is the button, a wide tile with its mark and an arrow.
export function LoginC({ error }: { error: boolean }) {
  return (
    <main className="mx-auto max-w-md space-y-6 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Sign in</h1>
      <Err show={error} />
      <button
        type="button"
        className="group flex min-h-16 w-full items-center gap-4 rounded-2xl border bg-card p-4 text-left transition hover:border-primary"
      >
        <span className="grid size-10 place-items-center rounded-xl bg-ink font-bold text-white">N</span>
        <span className="flex-1">
          <span className="block font-semibold">Sign in with Nova ID</span>
          <span className="block text-xs text-muted-foreground">Nova Conseil</span>
        </span>
        <ArrowRight className="size-5 text-primary transition group-hover:translate-x-1" />
      </button>
    </main>
  );
}
