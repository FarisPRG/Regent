import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 border border-gold/25 px-3 py-1.5 text-xs tracking-[0.12em]",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={cn(
          "cursor-pointer transition-colors",
          lang === "en" ? "text-gold" : "text-muted-foreground hover:text-foreground",
        )}
      >
        English
      </button>
      <span aria-hidden className="text-border">
        |
      </span>
      <button
        type="button"
        onClick={() => setLang("ar")}
        aria-pressed={lang === "ar"}
        className={cn(
          "cursor-pointer transition-colors",
          lang === "ar" ? "text-gold" : "text-muted-foreground hover:text-foreground",
        )}
      >
        العربية
      </button>
    </div>
  );
}