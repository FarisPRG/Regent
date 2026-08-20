import { ArrowRight, Clock } from "lucide-react";
import { Section, SectionHeading } from "./Section";
import { useLanguage } from "@/lib/i18n";

export function Programs() {
  const { t } = useLanguage();

  return (
    <Section id="programs" className="bg-navy-deep">
      <SectionHeading eyebrow={t.programs.eyebrow} title={t.programs.title} lead={t.programs.lead} />

      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {t.programs.items.map((p) => (
          <article
            key={p.name}
            className="group relative flex flex-col bg-navy-deep p-8 transition-colors duration-500 hover:bg-card"
          >
            <span className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
            <p className="text-[10px] uppercase tracking-[0.24em] text-gold">{p.category}</p>
            <h3 className="mt-5 text-2xl leading-snug text-foreground">{p.name}</h3>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
              {p.description}
            </p>
            <div className="mt-7 flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="size-3.5 text-gold" />
              <span>
                {t.programs.durationLabel}: {p.duration}
              </span>
            </div>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:text-gold"
            >
              {t.programs.cta}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}