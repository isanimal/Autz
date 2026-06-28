import Link from "next/link";
import { notFound } from "next/navigation";
import { CigarVisual } from "@/components/CigarVisual";
import { Header } from "@/components/Header";
import { ProductActions } from "@/components/ProductActions";
import { getProduct, products } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen px-4 py-6">
      <section className="relative mx-auto min-h-[calc(100vh-3rem)] max-w-6xl overflow-hidden rounded-lg border border-white/10 bg-[#1a0907]/78 shadow-glow">
        <Header />
        <div className="relative px-5 pb-10 pt-3 md:px-24">
          <p className="text-sm text-smoke/72">
            <Link href="/">Cigar</Link> &gt; {product.family} &gt; {product.name}
          </p>
          <div className="relative grid min-h-[38rem] gap-10 pt-12 md:grid-cols-[0.8fr_1.2fr]">
            <aside className="z-10 self-end rounded-lg bg-[#24100b]/72 p-6 text-sm leading-6 text-white/88 backdrop-blur-md md:max-w-sm">
              <h1 className="mb-7 font-display text-5xl font-black uppercase leading-[0.95] text-[#efc0aa] md:absolute md:-top-2 md:left-0 md:mb-0 md:text-6xl">
                {product.name}
              </h1>
              <p className="mt-0 md:mt-36">{product.description}</p>
              <div className="my-5 h-px bg-brass/60" />
              <p>
                <strong>Producer:</strong> {product.producer}
              </p>
              <p>
                <strong>Origin:</strong> {product.origin}
              </p>
              <div className="my-5 h-px bg-brass/60" />
              <p>
                <strong>Length:</strong> {product.length}
              </p>
              <p>
                <strong>Diameter:</strong> {product.diameter}
              </p>
              <p>
                <strong>Ring:</strong> {product.ring}
              </p>
              <div className="my-5 h-px bg-brass/60" />
              <p>
                <strong>Availability:</strong> {product.availability}
              </p>
              <p>
                <strong>Code:</strong> {product.code}
              </p>
            </aside>
            <div className="relative min-h-[32rem]">
              <CigarVisual accent={product.accent} />
              <div className="absolute bottom-24 left-1/2 z-10 w-full max-w-md -translate-x-1/2">
                <ProductActions price={product.price} />
              </div>
              <div className="absolute bottom-0 right-0 hidden w-64 rotate-[-8deg] rounded-lg border border-white/10 bg-[#2d1b12] p-4 shadow-2xl md:block">
                <div className="rounded-md border border-brass/45 bg-[#4a3927] p-3 text-center text-xs font-black text-brass">
                  {product.name}
                </div>
                <div className="mt-4 grid grid-cols-6 gap-1">
                  {Array.from({ length: 24 }).map((_, index) => (
                    <div key={index} className="h-16 rounded-full bg-[#a46a35]" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
