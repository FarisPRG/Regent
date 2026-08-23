import heroImage from "@/assets/hero.jpg";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <img
        src={heroImage}
        alt="Executive leadership session at Regent Sama Al-Najah"
        width={1920}
        height={1088}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-navy-deep/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-background/60" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-28 pb-20 md:px-10">
        <p className="reveal text-xs uppercase tracking-[0.3em] text-gold">{t.hero.eyebrow}</p>
        <h1
          className="reveal mt-8 max-w-3xl text-4xl leading-[1.08] text-foreground sm:text-6xl md:text-7xl"
          style={{ animationDelay: "0.12s" }}
        >
          {t.hero.title} <span className="italic text-gold">{t.hero.titleAccent}</span>
        </h1>
        <p
          className="reveal mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          style={{ animationDelay: "0.24s" }}
        >
          {t.hero.body}
        </p>
        <div
          className="reveal mt-11 flex flex-col gap-4 sm:flex-row"
          style={{ animationDelay: "0.36s" }}
        >
          <Button variant="gold" size="xl" asChild>
            <a href="#programs">{t.hero.primary}</a>
          </Button>
          <Button variant="ghostOutline" size="xl" asChild>
            <a href="#contact">{t.hero.secondary}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}