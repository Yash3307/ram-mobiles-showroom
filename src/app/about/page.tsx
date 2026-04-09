import { ShieldCheck, Target, Heart } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">About Ram Mobiles</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Since 2011, we have been the local digital electronics showroom for premium smartphones, accessories, and home appliances.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden bg-slate-200 shadow-sm border border-slate-200">
            <Image src="https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1000&auto=format&fit=crop" fill className="object-cover" alt="Ram Mobiles Storefront" />
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Our Journey</h2>
            <p className="text-slate-600 leading-relaxed">
              What started as a small mobile repair shop 15 years ago has grown into a trusted full-service showroom. We believe in providing our local community with exactly what they want: competitive online pricing combined with the trust and touch-and-feel experience of a physical store.
            </p>
            <p className="text-slate-600 leading-relaxed">
              At Ram Mobiles, we do not just sell boxes; we sell experiences. Our expert team ensures you walk out with the perfect device configured exactly to your needs.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
            <div className="w-16 h-16 mx-auto bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
              <ShieldCheck className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">100% Genuine</h3>
            <p className="text-slate-500">Every product we sell is verified and comes with an official brand warranty.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
            <div className="w-16 h-16 mx-auto bg-brand-50 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-brand-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Best Prices</h3>
            <p className="text-slate-500">We match online and offline prices to ensure you always get the best deal available.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
            <div className="w-16 h-16 mx-auto bg-rose-50 rounded-2xl flex items-center justify-center mb-6">
              <Heart className="w-8 h-8 text-rose-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Customer First</h3>
            <p className="text-slate-500">Post-purchase support, data migration, and honest advice. We care for you.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
// starting code review