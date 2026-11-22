import Button from "@/components/ui/Button";
import { getNotFoundPage } from "@/lib/content";

export default async function NotFound() {
  const page = await getNotFoundPage();
  return (
    <main className="flex flex-1 items-center justify-center bg-muted/40 py-24">
      <div className="text-center">
        <h1 className="mb-4 font-display text-6xl font-semibold text-maroon">{page.code}</h1>
        <p className="mb-6 text-xl text-muted-foreground">{page.title}</p>
        <Button href={page.cta.href} variant="saffron">
          {page.cta.label}
        </Button>
      </div>
    </main>
  );
}
