import aboutImage from "@/assets/about.jpg";
import { Section, SectionHeading } from "./Section";
import { useLanguage } from "@/lib/i18n";

export function About() {
  const { t } = useLanguage();

  return (
    <Section id="about">
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
          <div className="mt-8 space-y-6">
            {t.about.body.map((p) => (
              <p key={p} className="text-base leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-y-10 border-t border-border pt-10 sm:grid-cols-4">
            {t.about.stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-3xl text-gold sm:text-4xl">{s.value}</dt>
                <dd className="mt-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="absolute -inset-3 border border-gold/20" aria-hidden />
          <img
            src={aboutImage}
            alt="The Regent Sama Al-Najah institute reception"
            loading="lazy"
            width={1200}
            height={1408}
            className="relative h-full w-full object-cover"
          />
        </div>
      </div>
    </Section>
  );
}