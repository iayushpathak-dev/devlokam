import { Suspense } from "react";
// Dashboard is not localized, so plain next/link (not @/components/ui/Link).
import NextLink from "next/link";
import strings from "@/content/en/dashboard.json";
import LoginForm from "@/components/dashboard/LoginForm";
import { isAuthConfigured } from "@/lib/auth/session";

export const metadata = { title: strings.meta.loginTitle };

export default function LoginPage({ searchParams }) {
  const s = strings.login;
  return (
    <main className="flex flex-1 items-center justify-center bg-muted/40 px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="gradient-sunset mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full shadow-glow">
            <span className="text-2xl text-primary-foreground" aria-hidden="true">
              ॐ
            </span>
          </div>
          <h1 className="font-display text-3xl font-semibold text-foreground">{s.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{s.subtitle}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <Suspense>
            <NextParam searchParams={searchParams} labels={s} configured={isAuthConfigured()} />
          </Suspense>
        </div>
        <p className="mt-6 text-center text-sm">
          <NextLink href="/" className="text-muted-foreground hover:text-primary">
            {s.backToSite}
          </NextLink>
        </p>
      </div>
    </main>
  );
}

async function NextParam({ searchParams, labels, configured }) {
  const { next } = await searchParams;
  return <LoginForm labels={labels} next={typeof next === "string" ? next : ""} configured={configured} />;
}
