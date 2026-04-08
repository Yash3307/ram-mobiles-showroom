'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { ArrowLeft, UploadCloud, X, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  useEffect(() => {
    supabase.from('categories').select('*').then(({ data }) => {
      if (data) setCategories(data);
    });
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...newFiles]);
      
      const newUrls = newFiles.map(file => URL.createObjectURL(file));
      setPreviewUrls((prev) => [...prev, ...newUrls]);
    }
  };

  const removeImage = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      
      // 1. Create Product
      const { data: product, error: productError } = await (supabase as any).from('products').insert({
        name: formData.get('name') as string,
        description: formData.get('description') as string,
        price: Number(formData.get('price')),
        condition: formData.get('condition') as string,
        stock_status: formData.get('stock_status') as string,
        category_id: formData.get('category_id') as string,
        is_featured: formData.get('is_featured') === 'on',
        is_visible: formData.get('is_visible') === 'on',
      }).select().single();

      if (productError) throw productError;

      // 2. Upload Images and Create Image Records
      if (product && files.length > 0) {
        for (const file of files) {
          const fileExt = file.name.split('.').pop();
          const fileName = `${product.id}-${Math.random().toString(36).substring(2)}.${fileExt}`;
          
          const { error: uploadError } = await supabase.storage
            .from('product-images')
            .upload(fileName, file);

          if (!uploadError) {
            const { data: publicUrlData } = supabase.storage
              .from('product-images')
              .getPublicUrl(fileName);
              
            await (supabase as any).from('product_images').insert({
              product_id: product.id,
              image_url: publicUrlData.publicUrl
            });
          } else {
             console.error("Upload error:", uploadError);
          }
        }
      }

      router.push('/admin/products');
      router.refresh();
      
    } catch (error) {
      console.error(error);
      alert('Error saving product');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto pb-24">
      <div className="mb-8">
        <Link href="/admin/products" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Add New Product</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-slate-700">Product Name *</label>
            <input name="name" required className="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all" placeholder="e.g. iPhone 14 Pro" />
          </div>

          <div className="space-y-2 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-slate-700">Price (₹) *</label>
            <input name="price" type="number" required min="0" className="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all" placeholder="e.g. 75000" />
          </div>

          <div className="space-y-2 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-slate-700">Category *</label>
            <select name="category_id" required className="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white">
              <option value="">Select a category</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-slate-700">Condition</label>
            <select name="condition" className="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white">
              <option value="New">New</option>
              <option value="Like New">Like New</option>
              <option value="Good">Good</option>
              <option value="Refurbished">Refurbished</option>
            </select>
          </div>

          <div className="space-y-2 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-slate-700">Stock Status</label>
            <select name="stock_status" className="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white">
              <option value="In Stock">In Stock</option>
              <option value="Limited">Limited</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>

          <div className="col-span-full space-y-2">
            <label className="text-sm font-medium text-slate-700">Description</label>
            <textarea name="description" rows={4} className="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all resize-y" placeholder="Describe the product..." />
          </div>

          <div className="col-span-full">
            <label className="text-sm font-medium text-slate-700 mb-2 block">Product Images</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
              {previewUrls.map((url, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt={`Preview ${i}`} className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removeImage(i)} className="absolute top-2 right-2 p-1.5 bg-white/80 hover:bg-white text-rose-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <label className="relative aspect-square rounded-xl border-2 border-dashed border-slate-300 hover:border-brand-500 hover:bg-brand-50 flex flex-col items-center justify-center cursor-pointer transition-colors text-slate-500 hover:text-brand-600">
                <UploadCloud className="w-8 h-8 mb-2" />
                <span className="text-sm font-medium">Upload</span>
                <input type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            </div>
          </div>

          <div className="col-span-full flex gap-8 py-4 border-t border-slate-100">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" name="is_visible" defaultChecked className="w-5 h-5 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
              <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">Visible on storefront</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" name="is_featured" className="w-5 h-5 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
              <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">Mark as Featured</span>
            </label>
          </div>

        </div>

        <div className="flex justify-end gap-4 pt-4 border-t border-slate-100">
          <Link href="/admin/products" className="px-6 py-2.5 rounded-lg font-medium text-slate-600 hover:bg-slate-100 transition-colors">
            Cancel
          </Link>
          <button type="submit" disabled={loading} className="px-6 py-2.5 rounded-lg font-medium text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-50 flex items-center gap-2 transition-colors">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? 'Saving...' : 'Save Product'}
          </button>
        </div>

      </form>
    </div>
  );
}
