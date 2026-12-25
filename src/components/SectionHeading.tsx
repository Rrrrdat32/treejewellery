export function SectionHeading({
  kicker,
  title,
  text,
  align = "left",
}: {
  kicker: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-[10px] uppercase tracking-luxe text-bark">{kicker}</p>
      <h2 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-[15px] leading-relaxed text-ink/60">{text}</p>}
    </div>
  );
}
