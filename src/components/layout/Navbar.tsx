import Link from 'next/link';
import { ShoppingBag, Menu } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-brand-600 text-white p-2 rounded-lg group-hover:bg-brand-700 transition-colors">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">Ram Mobiles</span>
        </Link>
        
        <nav className="hidden md:flex gap-8">
          <Link href="/" className="text-sm font-medium text-slate-700 hover:text-brand-600 transition-colors">Home</Link>
          <Link href="/products" className="text-sm font-medium text-slate-700 hover:text-brand-600 transition-colors">Products</Link>
          <Link href="/about" className="text-sm font-medium text-slate-700 hover:text-brand-600 transition-colors">About Us</Link>
          <Link href="/contact" className="text-sm font-medium text-slate-700 hover:text-brand-600 transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/contact" className="hidden md:inline-flex items-center justify-center h-10 px-6 font-medium text-white bg-slate-900 rounded-full hover:bg-slate-800 transition-colors">
            Visit Store
          </Link>
          <button className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
