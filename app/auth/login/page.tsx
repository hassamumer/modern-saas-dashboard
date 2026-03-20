import Link from "next/link";
import { AuthLayoutShell } from "@/components/layout/auth-layout-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <AuthLayoutShell title="Welcome back" description="Sign in to access your workspace.">
      <form className="space-y-4"><Input placeholder="Email" type="email" required /><Input placeholder="Password" type="password" required /><Button className="w-full">Sign in</Button></form>
      <p className="mt-4 text-center text-sm text-muted-foreground">New here? <Link href="/auth/signup" className="text-primary underline">Create account</Link></p>
    </AuthLayoutShell>
  );
}
