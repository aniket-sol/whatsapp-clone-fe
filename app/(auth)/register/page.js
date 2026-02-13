import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Register | Chat",
  description: "Create your account",
};

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-50 via-white to-emerald-50/30 px-4 dark:from-zinc-950 dark:via-zinc-900 dark:to-emerald-950/20">
      <RegisterForm />
    </main>
  );
}
