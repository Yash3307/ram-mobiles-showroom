import { ProductCard, Product } from "@/components/ui/ProductCard";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

export default async function ProductsPage() {
  const { data: products } = await supabase
    .from('products')
    .select('*, product_images(image_url)')
    .eq('is_visible', true)
    .order('created_at', { ascending: false });

  const formattedProducts: Product[] = (products || []).map((p: any) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    condition: p.condition,
    stock_status: p.stock_status,
    image_url: p.product_images?.[0]?.image_url
  }));

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Products</h1>
          <p className="text-slate-500 max-w-2xl">
            Browse our complete collection of genuine smartphones, latest electronics, and reliable home appliances.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {formattedProducts.length > 0 ? (
            formattedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-slate-500">
              No products found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
