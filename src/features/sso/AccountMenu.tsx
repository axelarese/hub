import { AccountVariants } from "./prototype/account-variants";

// Feature 1 · SSO — slot in the header. Keep the name and the props.
// PROTOTYPE: three variants behind ?variant=A|B|C (and ?as=employee|manager|admin). Also hosts the
// floating switcher. The dev user picker is not shown here; the real version replaces all of this.
export async function AccountMenu({ user }: { user: { id: string; name: string; role: string } }) {
  return <AccountVariants user={user} />;
}
