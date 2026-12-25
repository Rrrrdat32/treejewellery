import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center">
      <p className="inline-flex rounded-full bg-forest/10 px-3.5 py-1.5 text-xs font-medium text-forest">404</p>
      <h1 className="mt-4 font-serif text-5xl font-medium text-moss">This piece has moved.</h1>
      <p className="mt-4 text-sm text-ink/60">The page you were looking for is not here. Explore the edit instead.</p>
      <Link href="/" className="mt-10 rounded-full bg-forest px-7 py-4 text-sm font-medium text-cream hover:bg-forest">
        Back to Tree Jewels
      </Link>
    </div>
  );
}
