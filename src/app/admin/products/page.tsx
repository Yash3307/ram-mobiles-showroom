import Image from 'next/image';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Plus, Edit2, CheckCircle2, XCircle } from 'lucide-react';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export default async function AdminProductsPage() {
  const { data: products } = await supabase
    .from('products')
    .select('*, product_images(image_url), categories(name)')
    .order('created_at', { ascending: false });

  async function toggleVisibility(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    const current = formData.get('current') === 'true';
    await (supabase as any).from('products').update({ is_visible: !current }).eq('id', id);
    revalidatePath('/admin/products');
    revalidatePath('/');
    revalidatePath('/products');
  }

  async function toggleFeatured(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    const current = formData.get('current') === 'true';
    await (supabase as any).from('products').update({ is_featured: !current }).eq('id', id);
    revalidatePath('/admin/products');
    revalidatePath('/');
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Products Inventory</h1>
          <p className="text-slate-500">Manage your catalog, stock status, and visibility.</p>
        </div>
        <Link href="/admin/products/new" className="inline-flex items-center gap-2 bg-brand-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-brand-700 transition-colors shadow-sm">
          <Plus className="w-5 h-5" /> New Product
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-sm font-semibold">
              <th className="py-4 px-6">Product</th>
              <th className="py-4 px-6">Price</th>
              <th className="py-4 px-6">Stock</th>
              <th className="py-4 px-6 text-center">Visible</th>
              <th className="py-4 px-6 text-center">Featured</th>
              {/* <th className="py-4 px-6">Actions</th> */}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(products || []).map((product: any) => (
              <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                      {product.product_images?.[0]?.image_url ? (
                        <Image src={product.product_images[0].image_url} fill className="object-cover" alt="" />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-slate-300 text-xs">No img</div>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{product.name}</p>
                      <p className="text-sm text-slate-500">{(product.categories as any)?.name}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6 font-medium text-slate-700">
                  ₹{product.price.toLocaleString('en-IN')}
                </td>
                <td className="py-4 px-6">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                    product.stock_status === 'In Stock' ? 'bg-green-100 text-green-700' :
                    product.stock_status === 'Limited' ? 'bg-orange-100 text-orange-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {product.stock_status}
                  </span>
                </td>
                <td className="py-4 px-6 text-center">
                  <form action={toggleVisibility}>
                    <input type="hidden" name="id" value={product.id} />
                    <input type="hidden" name="current" value={product.is_visible.toString()} />
                    <button type="submit" title="Toggle visibility" className="hover:opacity-80 transition-opacity">
                      {product.is_visible ? <CheckCircle2 className="w-6 h-6 mx-auto text-green-500" /> : <XCircle className="w-6 h-6 mx-auto text-slate-300" />}
                    </button>
                  </form>
                </td>
                <td className="py-4 px-6 text-center">
                  <form action={toggleFeatured}>
                    <input type="hidden" name="id" value={product.id} />
                    <input type="hidden" name="current" value={product.is_featured.toString()} />
                    <button type="submit" title="Toggle featured" className="hover:opacity-80 transition-opacity">
                      {product.is_featured ? <CheckCircle2 className="w-6 h-6 mx-auto text-brand-500" /> : <XCircle className="w-6 h-6 mx-auto text-slate-300" />}
                    </button>
                  </form>
                </td>
                {/* 
                <td className="py-4 px-6">
                  <Link href={`/admin/products/${product.id}/edit`} className="text-slate-400 hover:text-brand-600 transition-colors">
                    <Edit2 className="w-5 h-5" />
                  </Link>
                </td> 
                */}
              </tr>
            ))}
            {(!products || products.length === 0) && (
              <tr>
                <td colSpan={6} className="py-12 text-center text-slate-500">
                  No products found. Add your first product!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
