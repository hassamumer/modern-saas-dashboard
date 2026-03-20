import Link from "next/link";
import { AuthLayoutShell } from "@/components/layout/auth-layout-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignupPage() {
  return (
    <AuthLayoutShell title="Create account" description="Start building with the SaaS dashboard system.">
      <form className="space-y-4"><Input placeholder="Full name" required /><Input placeholder="Work email" type="email" required /><Input placeholder="Password" type="password" required /><Button className="w-full">Create account</Button></form>
      <p className="mt-4 text-center text-sm text-muted-foreground">Already have an account? <Link href="/auth/login" className="text-primary underline">Sign in</Link></p>
    </AuthLayoutShell>
  );
}
