import Image from 'next/image';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { Phone, CheckCircle2 } from 'lucide-react';
import { ProductCard, Product } from '@/components/ui/ProductCard';

export const revalidate = 60;

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const { data } = await supabase
    .from('products')
    .select('*, product_images(image_url), categories(name)')
    .eq('id', id)
    .single();

  const product = data as any;

  if (!product || !product.is_visible) {
    notFound();
  }

  // Fetch similar products
  const { data: similar } = await supabase
    .from('products')
    .select('*, product_images(image_url)')
    .eq('category_id', product.category_id)
    .neq('id', id)
    .eq('is_visible', true)
    .limit(4);

  const similarProducts: Product[] = (similar || []).map((p: any) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    condition: p.condition,
    stock_status: p.stock_status,
    image_url: p.product_images?.[0]?.image_url
  }));

  const mainImage = product.product_images?.[0]?.image_url;

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm p-6 lg:p-10 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            
            {/* Image Gallery */}
            <div className="flex flex-col gap-4">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                {mainImage ? (
                  <Image src={mainImage} fill className="object-cover" alt={product.name} />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                    No image available
                  </div>
                )}
              </div>
            </div>

            {/* Product Details */}
            <div className="flex flex-col">
              <div className="mb-2">
                <span className="text-sm font-medium text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
                  {(product.categories as any)?.name || 'Gadget'}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-8">
                <span className="text-3xl font-bold text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
                {product.condition && (
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-semibold rounded-full">
                    Condition: {product.condition}
                  </span>
                )}
                {product.stock_status === 'Out of Stock' && (
                  <span className="px-3 py-1 bg-red-100 text-red-700 text-sm font-semibold rounded-full">
                    Out of Stock
                  </span>
                )}
              </div>

              {product.description && (
                <div className="prose prose-slate mb-8 max-w-none">
                  <p className="text-slate-600 leading-relaxed text-lg">{product.description}</p>
                </div>
              )}

              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>100% Genuine Product</span>
                </div>
                <div className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>Available at our physical store</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <WhatsAppButton 
                  productName={product.name}
                  productPrice={product.price}
                  className="flex-1 text-lg py-4"
                />
                
                <a href="tel:+919893419301" className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200">
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Similar Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {similarProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
