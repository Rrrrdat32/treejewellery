import { LeafIcon } from "./CategoryArt";

export function Eyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium ${
        tone === "dark" ? "bg-cream/10 text-gold-light" : "bg-forest/10 text-forest"
      }`}
    >
      <LeafIcon className="h-3 w-3" />
      {children}
    </span>
  );
}

export function SectionHeading({
  kicker,
  title,
  text,
  align = "left",
  tone = "light",
}: {
  kicker: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Eyebrow tone={tone}>{kicker}</Eyebrow>
      <h2 className={`mt-5 font-serif text-4xl font-medium leading-[1.08] sm:text-5xl ${tone === "dark" ? "text-cream" : "text-moss"}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-[15px] leading-relaxed ${tone === "dark" ? "text-cream/70" : "text-ink/65"}`}>{text}</p>}
    </div>
  );
}
