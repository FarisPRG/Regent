import logo from "@/assets/logo.png";
import { useLanguage } from "@/lib/i18n";

export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  return (
    <span className="flex items-center gap-3">
      <img
        src={logo}
        alt=""
        width={40}
        height={40}
        className={compact ? "h-9 w-9" : "h-10 w-10"}
      />
      <span className="flex flex-col leading-tight">
        <span className="font-display text-base tracking-wide text-foreground sm:text-lg">
          {t.brand.name}
        </span>
        <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          {t.brand.tagline}
        </span>
      </span>
    </span>
  );
}