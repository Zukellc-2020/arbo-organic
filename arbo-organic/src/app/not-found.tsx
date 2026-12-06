import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="font-serif text-4xl">We couldn&rsquo;t find that page.</h1>
      <Link href="/shop" className="btn-primary mt-8">Browse the collection</Link>
    </div>
  );
}
