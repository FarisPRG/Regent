import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 px-6 py-24 md:px-10 md:py-32", className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "start",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "start" | "center";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="text-xs uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
      <h2 className="mt-5 text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {lead ? <p className="mt-5 text-base leading-relaxed text-muted-foreground">{lead}</p> : null}
      <div className={cn("mt-8 h-px w-24 gold-rule", align === "center" && "mx-auto")} />
    </div>
  );
}