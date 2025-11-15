import Link from "next/link";

const NotFound = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center text-white">
    <h1 className="text-3xl font-semibold">Scene missing</h1>
    <p className="max-w-md text-white/80">We couldn’t find the page you were looking for. Head back to the dashboard to keep exploring.</p>
    <Link href="/" className="inline-flex h-12 items-center rounded-full bg-white px-6 font-semibold text-brand-dark transition hover:bg-white/90">
      Return home
    </Link>
  </div>
);

export default NotFound;
