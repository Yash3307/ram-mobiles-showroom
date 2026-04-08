import { MapPin, Phone, MessageCircle, Clock, Mail } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Contact Us</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Have a question about a product? Want to check availability? Our team is ready to help you both online and in-store.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-5 hover:shadow-md transition-shadow">
              <div className="bg-brand-50 p-4 rounded-2xl shrink-0">
                <MapPin className="w-6 h-6 text-brand-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Visit Our Store</h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Bazar Chowk, Bhanpuri, Near Kasiram Sharma School, Rawabhata,<br />
                  Raipur-Chhattisgarh-493221, India
                </p>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 font-medium hover:text-brand-700">
                  Get Directions &rarr;
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-5 hover:shadow-md transition-shadow">
              <div className="bg-green-50 p-4 rounded-2xl shrink-0">
                <Phone className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Call Us</h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  +91 98934 19301
                </p>
                <div className="flex gap-4">
                  <a href="tel:+919893419301" className="inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors">
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                  <a href="https://wa.me/919893419301" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#20bd5a] transition-colors">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-5 hover:shadow-md transition-shadow">
              <div className="bg-orange-50 p-4 rounded-2xl shrink-0">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Store Timing</h3>
                <ul className="text-slate-600 space-y-2">
                  <li className="flex justify-between"><span>Monday - Saturday:</span> <span className="font-medium text-slate-900">10:00 AM - 9:00 PM</span></li>
                  <li className="flex justify-between"><span>Sunday:</span> <span className="font-medium text-slate-900">11:00 AM - 5:00 PM</span></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Map Preview */}
          <div className="bg-slate-200 rounded-3xl border border-slate-200 shadow-sm overflow-hidden min-h-[400px] relative">
            <div className="absolute inset-0 flex items-center justify-center flex-col text-slate-500 gap-4">
              <MapPin className="w-12 h-12 text-slate-400" />
              <p className="font-medium px-8 text-center">Interactive Google Map goes here in production.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
