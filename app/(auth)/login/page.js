import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = {
  title: "Sign in | Chat",
  description: "Sign in to your account",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-50 via-white to-emerald-50/30 px-4 dark:from-zinc-950 dark:via-zinc-900 dark:to-emerald-950/20">
      <LoginForm />
    </main>
  );
}
