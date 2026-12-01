// Feature 1 · SSO — /login : "Sign in with Nova ID". Keep the default export.
// PROTOTYPE: three variants behind ?variant=A|B|C (and ?show=error). Throwaway, replaced when we build it.
import { LoginA, LoginB, LoginC } from "./prototype/login-variants";

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<{ variant?: string; show?: string }>;
}) {
  const { variant, show } = (await searchParams) ?? {};
  const error = show === "error";
  if (variant === "B") return <LoginB error={error} />;
  if (variant === "C") return <LoginC error={error} />;
  return <LoginA error={error} />;
}
