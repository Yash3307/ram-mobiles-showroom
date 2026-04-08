import Image from 'next/image';
import Link from 'next/link';
import { WhatsAppButton } from './WhatsAppButton';

export interface Product {
  id: string;
  name: string;
  price: number;
  condition?: string | null;
  stock_status: string;
  image_url?: string;
}

export function ProductCard({ product }: { product: Product }) {
  const isOutOfStock = product.stock_status === 'Out of Stock';

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
      <Link href={`/products/${product.id}`} className="relative aspect-square overflow-hidden bg-slate-50">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-slate-300">
            No image available
          </div>
        )}
        
        {/* Badges container */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.condition && (
            <span className="inline-block px-2.5 py-1 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-semibold rounded-md">
              {product.condition}
            </span>
          )}
          {product.stock_status === 'Limited' && (
            <span className="inline-block px-2.5 py-1 bg-orange-500/80 backdrop-blur-sm text-white text-xs font-semibold rounded-md">
              Limited Stock
            </span>
          )}
        </div>
        
        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="px-4 py-2 bg-slate-900 text-white font-bold rounded-lg transform -rotate-12">
              Out of Stock
            </span>
          </div>
        )}
      </Link>
      
      <div className="flex flex-col flex-1 p-5">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-lg text-slate-900 mb-1 line-clamp-1 group-hover:text-brand-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-xl font-bold text-slate-900 mt-auto pt-2">
          ₹{product.price.toLocaleString('en-IN')}
        </p>
        
        <div className="mt-4 pt-4 border-t border-slate-100">
          <WhatsAppButton 
            productName={product.name}
            productPrice={product.price}
            className="w-full text-sm py-2.5"
            label={isOutOfStock ? "Enquire Availability" : "Enquire Now"}
          />
        </div>
      </div>
    </div>
  );
}
