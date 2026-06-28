import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CigarVisual } from "@/components/CigarVisual";
import { Header } from "@/components/Header";
import { formatPrice, products } from "@/lib/products";

export default function Home() {
  const featured = products[0];

  return (
    <main className="min-h-screen px-4 py-6">
      <section className="relative mx-auto min-h-[calc(100vh-3rem)] max-w-6xl overflow-hidden rounded-lg border border-white/10 bg-[#1a0907]/74 shadow-glow">
        <Header />
        <div className="relative grid gap-10 px-5 pb-12 pt-6 md:grid-cols-[1.05fr_0.95fr] md:px-24 md:pt-16">
          <div className="z-10 max-w-xl">
            <p className="mb-4 text-sm text-smoke/70">Cigar &gt; Cuban cigars &gt; Cohiba</p>
            <h1 className="font-display text-5xl font-black uppercase leading-[0.95] text-[#efc0aa] sm:text-7xl">
              Curated Cigars
            </h1>
            <p className="mt-7 max-w-md rounded-lg bg-black/24 p-5 text-sm leading-6 text-white/86 backdrop-blur">
              A quiet storefront for rare boxes, short-format classics, and refined accessories.
              Browse the collection or open the featured product for the full tasting profile.
            </p>
            <Link
              href={`/products/${featured.slug}`}
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-mahogany hover:bg-smoke"
            >
              View featured
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="relative min-h-72">
            <CigarVisual accent={featured.accent} compact />
            <div className="absolute bottom-0 right-0 hidden w-64 rounded-lg border border-white/10 bg-[#2a150f] p-4 shadow-2xl md:block">
              <div className="grid grid-cols-5 gap-1 border-b border-brass/50 pb-3">
                {Array.from({ length: 15 }).map((_, index) => (
                  <div key={index} className="h-3 rounded-full bg-[#a46a35]" />
                ))}
              </div>
              <p className="mt-3 text-sm font-bold text-brass">{featured.name}</p>
              <p className="text-xs text-white/60">{featured.family}</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4 px-5 pb-8 md:grid-cols-4 md:px-24">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="product-card group rounded-lg p-4 transition hover:-translate-y-1 hover:border-brass/50"
            >
              <CigarVisual accent={product.accent} compact />
              <div className="mt-3 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold">{product.name}</h2>
                  <p className="mt-1 text-xs text-white/58">{product.origin}</p>
                </div>
                <p className="whitespace-nowrap text-sm font-bold text-brass">
                  {formatPrice(product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
