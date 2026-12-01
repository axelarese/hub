// PROTOTYPE — throwaway. Three looks for the Nova ID directory (/sso/authorize). Buttons are stubs.
// Preview the empty state with ?show=empty.
import { ChevronRight, Search, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export type Person = { id: string; name: string; team: string; role: string };

function Tile({ name }: { name: string }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary font-semibold text-secondary-foreground">
      {name[0]}
    </span>
  );
}

export function Empty() {
  return (
    <div className="grid place-items-center gap-2 rounded-2xl border bg-card p-10 text-center text-muted-foreground">
      <Users className="size-6" />
      <p className="text-sm">No one in the directory</p>
    </div>
  );
}

// A — one card per person in a grid: tile, name, team and role, a "Continue" button.
export function IdpA({ people }: { people: Person[] }) {
  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Nova ID</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((p) => (
          <Card key={p.id} className="flex-row items-center gap-3 rounded-2xl border bg-card p-5">
            <Tile name={p.name} />
            <div className="min-w-0 flex-1">
              <div className="truncate font-medium">{p.name}</div>
              <div className="text-xs capitalize text-muted-foreground">{p.team} · {p.role}</div>
            </div>
            <Button type="button" className="min-h-11 rounded-full sm:min-h-0">Continue</Button>
          </Card>
        ))}
      </div>
    </main>
  );
}

// B — a table, the way an admin directory looks: person, team, role, action on the right.
export function IdpB({ people }: { people: Person[] }) {
  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Nova ID</h1>
      <div className="rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Person</TableHead>
              <TableHead className="hidden sm:table-cell">Team</TableHead>
              <TableHead className="hidden sm:table-cell">Role</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {people.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-medium">{p.name}</TableCell>
                <TableCell className="hidden sm:table-cell">{p.team}</TableCell>
                <TableCell className="hidden capitalize sm:table-cell">{p.role}</TableCell>
                <TableCell className="text-right">
                  <Button type="button" variant="outline" className="min-h-11 rounded-full sm:min-h-0">Continue</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}

// C — a search box and one compact list: the whole row is the action. (The search is a stub.)
export function IdpC({ people }: { people: Person[] }) {
  return (
    <main className="mx-auto max-w-md space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Nova ID</h1>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search the directory" className="h-11 pl-9" />
      </div>
      <ul className="divide-y overflow-hidden rounded-2xl border bg-card">
        {people.map((p) => (
          <li key={p.id}>
            <button type="button" className="flex min-h-14 w-full items-center gap-3 p-3 text-left hover:bg-muted">
              <Tile name={p.name} />
              <span className="flex-1">
                <span className="block text-sm font-medium">{p.name}</span>
                <span className="block text-xs capitalize text-muted-foreground">{p.team} · {p.role}</span>
              </span>
              <ChevronRight className="size-4 text-muted-foreground" />
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
