import {
  Briefcase,
  Award,
  Compass,
  ClipboardCheck,
  Presentation,
  BookOpen,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading } from "./Section";
import { useLanguage } from "@/lib/i18n";

const icons: LucideIcon[] = [Briefcase, Award, Compass, ClipboardCheck, Presentation, BookOpen];

export function Services() {
  const { t } = useLanguage();

  return (
    <Section id="services">
      <SectionHeading
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        lead={t.services.lead}
        align="center"
      />

      <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {t.services.items.map((s, i) => {
          const Icon = icons[i % icons.length]!;
          return (
            <div key={s.name} className="group border-t border-border pt-8 transition-colors hover:border-gold/50">
              <Icon className="size-6 text-gold" strokeWidth={1.25} />
              <h3 className="mt-6 text-xl text-foreground">{s.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}