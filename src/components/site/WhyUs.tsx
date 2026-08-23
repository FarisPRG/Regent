import { ShieldCheck, Users, Languages, LineChart, Lock, Landmark, type LucideIcon } from "lucide-react";
import { Section, SectionHeading } from "./Section";
import { useLanguage } from "@/lib/i18n";

const icons: LucideIcon[] = [ShieldCheck, Users, Languages, LineChart, Lock, Landmark];

export function WhyUs() {
  const { t } = useLanguage();

  return (
    <Section id="why" className="bg-navy-deep">
      <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} lead={t.why.lead} />

      <div className="mt-16 grid gap-px bg-border md:grid-cols-2">
        {t.why.items.map((item, i) => {
          const Icon = icons[i % icons.length]!;
          return (
            <div
              key={item.name}
              className="flex gap-5 bg-navy-deep p-8 transition-colors duration-500 hover:bg-card"
            >
              <Icon className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.25} />
              <div>
                <h3 className="text-lg text-foreground">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}