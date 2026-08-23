import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";
import { Section, SectionHeading } from "./Section";
import { socials } from "./Footer";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

export function Contact() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const details = [
    { icon: Phone, label: t.contact.labels.phone, value: t.contact.details.phone, ltr: true },
    { icon: Mail, label: t.contact.labels.email, value: t.contact.details.email, ltr: true },
    { icon: MapPin, label: t.contact.labels.location, value: t.contact.details.location },
    { icon: Clock, label: t.contact.labels.hours, value: t.contact.details.hours, ltr: true },
  ];

  const field =
    "w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-gold/60 focus:outline-none";

  return (
    <Section id="contact">
      <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} lead={t.contact.lead} />

      <div className="mt-16 grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget as HTMLFormElement;
            setSent(true);
            toast.success(t.contact.success);
            form.reset();
          }}
          className="space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <input required name="name" placeholder={t.contact.name} className={field} />
            <input
              required
              type="email"
              name="email"
              placeholder={t.contact.email}
              className={field}
            />
            <input name="phone" placeholder={t.contact.phone} className={field} />
            <input name="subject" placeholder={t.contact.subject} className={field} />
          </div>
          <textarea
            required
            name="message"
            rows={5}
            placeholder={t.contact.message}
            className={field}
          />
          <Button type="submit" variant="gold" size="xl">
            {t.contact.submit}
          </Button>
          {sent ? <p className="text-sm text-gold">{t.contact.success}</p> : null}
        </form>

        <div>
          <ul className="space-y-8">
            {details.map((d) => (
              <li key={d.label} className="flex gap-4 border-b border-border pb-6">
                <d.icon className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.5} />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                    {d.label}
                  </p>
                  <p className="mt-1.5 text-sm text-foreground" dir={d.ltr ? "ltr" : undefined}>
                    {d.value}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold"
              >
                <s.icon className="size-4" />
              </a>
            ))}
          </div>

          <div className="mt-8 border border-border">
            <iframe
              title={t.contact.labels.location}
              src="https://www.google.com/maps?q=King+Fahd+Road+Al+Olaya+Riyadh&output=embed"
              loading="lazy"
              className="h-64 w-full grayscale-[0.4] contrast-[1.1]"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
