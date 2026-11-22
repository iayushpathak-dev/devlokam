import { Suspense } from "react";
import { ExternalLink, LogOut } from "lucide-react";
import strings from "@/content/en/dashboard.json";
import AdminShell from "@/components/dashboard/AdminShell";
import { logout } from "../actions";
import { requireUser } from "@/lib/dataset/admin";
import { format } from "@/lib/merge";

// Shell for every signed-in dashboard page (the login page is outside this group).
export default function AdminLayout({ children }) {
  const s = strings.shell;
  return (
    <AdminShell
      brand={strings.brand}
      nav={strings.nav}
      labels={s}
      headerRight={
        <div className="flex items-center gap-3 text-sm">
          <Suspense>
            <SignedInAs template={s.signedInAs} />
          </Suspense>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-input px-3 text-muted-foreground transition-colors hover:text-primary"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{s.viewSite}</span>
          </a>
          <form action={logout}>
            <button
              type="submit"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-maroon px-3 font-medium text-maroon-foreground transition-opacity hover:opacity-90"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{s.logout}</span>
            </button>
          </form>
        </div>
      }
    >
      <Suspense fallback={<p className="p-10 text-center text-muted-foreground">{s.loading}</p>}>{children}</Suspense>
      <p className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">{strings.footer}</p>
    </AdminShell>
  );
}

async function SignedInAs({ template }) {
  const user = await requireUser();
  return <span className="hidden text-muted-foreground md:inline">{format(template, { user })}</span>;
}
