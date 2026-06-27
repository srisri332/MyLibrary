import { LinkButton } from "@/components/ui/link-button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-start justify-center">
      <p className="pixel text-5xl text-accent">PAGE NOT FOUND_</p>
      <p className="mt-4 max-w-xl text-sm leading-6 text-muted">
        This shelf is empty. Go back to the dashboard or search your library.
      </p>
      <LinkButton className="mt-6" href="/" variant="primary">
        Dashboard
      </LinkButton>
    </section>
  );
}
