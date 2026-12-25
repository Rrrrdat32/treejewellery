import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center">
      <p className="text-[10px] uppercase tracking-luxe text-forest">404</p>
      <h1 className="mt-4 font-serif text-5xl text-ink">This piece has moved.</h1>
      <p className="mt-4 text-sm text-ink/60">The page you were looking for is not here. Explore the edit instead.</p>
      <Link href="/" className="mt-10 bg-moss px-7 py-4 text-xs uppercase tracking-[0.25em] text-cream hover:bg-forest">
        Back to Tree Jewels
      </Link>
    </div>
  );
}
