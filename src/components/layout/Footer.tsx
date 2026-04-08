import Link from 'next/link';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-12 lg:py-16 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white tracking-tight">Ram Mobiles</h3>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            Your trusted local digital showroom for premium smartphones, genuine accessories, and top-tier home appliances. Over 15 years of trusted service.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-3">
            <li><Link href="/" className="text-sm hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/products" className="text-sm hover:text-white transition-colors">Browse Products</Link></li>
            <li><Link href="/about" className="text-sm hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="text-sm hover:text-white transition-colors">Contact Store</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex gap-3 text-sm">
              <MapPin className="w-5 h-5 text-slate-500 shrink-0" />
              <span>Bazar Chowk, Bhanpuri, Near Kasiram Sharma School, Rawabhata,<br />Raipur-Chhattisgarh-493221</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Phone className="w-5 h-5 text-slate-500 shrink-0" />
              <span>+91 98934 19301</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" />
              <a href="https://wa.me/919893419301" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                WhatsApp Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-sm text-slate-500 text-center">
        © {new Date().getFullYear()} Ram Mobiles. All rights reserved.
      </div>
    </footer>
  );
}
