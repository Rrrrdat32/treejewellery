export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-20 lg:px-8">
      <p className="text-[10px] uppercase tracking-luxe text-forest">TreeJewellery.com</p>
      <h1 className="mt-4 font-serif text-5xl text-ink">{title}</h1>
      <p className="mt-3 text-xs uppercase tracking-[0.2em] text-ink/40">Last updated {updated}</p>
      <div className="legal mt-12 space-y-5 text-[15px] leading-relaxed text-ink/75">{children}</div>
    </div>
  );
}
