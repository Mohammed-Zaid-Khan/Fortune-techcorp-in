import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This page has moved or never existed." seed={2}>
      <div className="flex flex-wrap gap-3">
        <Button href="/" variant="accent">
          Back to home
        </Button>
        <Button href="/contact" variant="outline">
          Contact us
        </Button>
      </div>
    </PageHero>
  );
}
