import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

export function CtaBand() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden border-y border-gold/20 bg-navy px-6 py-24 md:px-10 md:py-28">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 mx-auto h-px w-1/2 gold-rule"
      />
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
          {t.cta.title}
        </h2>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">{t.cta.body}</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Button variant="gold" size="xl" asChild>
            <a href="#contact">{t.cta.primary}</a>
          </Button>
          <Button variant="goldOutline" size="xl" asChild>
            <a href="#programs">{t.cta.secondary}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}