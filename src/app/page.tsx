import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react';
import { ProductCard, Product } from "@/components/ui/ProductCard";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

export default async function Home() {
  const { data: products } = await supabase
    .from('products')
    .select('*, product_images(image_url)')
    .eq('is_featured', true)
    .eq('is_visible', true)
    .limit(4);

  const formattedProducts: Product[] = (products || []).map((p: any) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    condition: p.condition,
    stock_status: p.stock_status,
    image_url: p.product_images?.[0]?.image_url
  }));

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white px-4 py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/50 to-slate-900/50" />
        <div className="container relative mx-auto flex flex-col items-center text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-200 text-sm font-medium mb-8">
            <ShieldCheck className="w-4 h-4" />
            <span>Trusted Local Showroom since 2011</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            Premium Electronics &<br /> Genuine Smartphones
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Browse our catalog online and visit our physical store for the best deals, transparent pricing, and trusted service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/products" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-medium transition-colors shadow-lg shadow-brand-600/30">
              Browse Products
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-medium backdrop-blur-sm transition-colors border border-white/10">
              Visit Store
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-white shrink-0">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-slate-900">Why choose Ram Mobiles?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center max-w-5xl mx-auto">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-2 shadow-sm border border-blue-100">
                <CheckCircle2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">15+ Years Experience</h3>
              <p className="text-slate-600 max-w-xs leading-relaxed">Serving our local community with unshakable trust and clear transparency since 2011.</p>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <Image src="https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=1000&auto=format&fit=crop" fill className="object-cover" alt="Shop Interior" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mb-2 shadow-sm border border-green-100">
                <ShieldCheck className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">100% Genuine</h3>
              <p className="text-slate-600 max-w-xs leading-relaxed">We sell only 100% authentic brands with verified warranties and original accessories.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="text-brand-600" /> Featured Collection
              </h2>
              <p className="text-slate-500 mt-2">Explore our most popular and recent arrivals</p>
            </div>
            <Link href="/products" className="hidden sm:inline-flex font-medium text-brand-600 hover:text-brand-700 transition-colors">
              View Entire Catalog
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {formattedProducts.length > 0 ? (
              formattedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center text-slate-500">
                No featured products currently available.
              </div>
            )}
          </div>

          <div className="mt-10 sm:hidden text-center">
            <Link href="/products" className="inline-flex font-medium text-brand-600 hover:text-brand-700 transition-colors">
              View Entire Catalog
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
