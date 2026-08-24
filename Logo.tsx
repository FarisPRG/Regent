import logoAsset from "@/assets/Regent Logo.jpg";
import { useLanguage } from "@/lib/i18n";

export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  return (
    <span className="flex items-center gap-3">
      <span
        className={`grid place-items-center rounded-md bg-white shadow-sm ring-1 ring-white/20 ${
          compact ? "h-10 w-10 p-1" : "h-11 w-11 p-1.5"
        }`}
      >
        <img
          src={logoAsset}
          alt="Regent Sama Al-Najah"
          width={44}
          height={44}
          className="h-full w-full object-contain"
        />
      </span>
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
