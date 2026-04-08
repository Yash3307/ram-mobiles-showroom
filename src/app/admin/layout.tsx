import { cookies } from 'next/headers';
import Link from 'next/link';
import { Package, Tag, LogOut, Home } from 'lucide-react';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const isAdmin = cookieStore.get('admin_session')?.value === 'active';

  if (!isAdmin) {
    // If not logged in, show the login screen
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-slate-900">
            Admin Login
          </h2>
          <p className="mt-2 text-center text-sm text-slate-600">
            Ram Mobiles Digital Showroom
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <form action={async (formData) => {
              'use server';
              const password = formData.get('password');
              if (password === 'ram123') {
                const cStore = await cookies();
                cStore.set('admin_session', 'active', { secure: true, httpOnly: true });
              }
              redirect('/admin');
            }} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <div className="mt-1">
                  <input
                    name="password"
                    type="password"
                    required
                    className="block w-full appearance-none rounded-md border border-slate-300 px-3 py-2 shadow-sm placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-brand-500 sm:text-sm"
                    placeholder="Enter admin password (ram123)"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md border border-transparent bg-brand-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
              >
                Sign in
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold text-white">Ram Mobiles</h1>
          <p className="text-sm text-slate-500">Admin Dashboard</p>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          <Link href="/admin/products" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800 text-white font-medium">
            <Package className="w-5 h-5" /> Products
          </Link>
          <Link href="/admin/offers" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
            <Tag className="w-5 h-5" /> Offers (Coming Soon)
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white text-sm transition-colors">
            <Home className="w-4 h-4" /> View Store
          </Link>
          <form action={async () => {
            'use server';
            const cStore = await cookies();
            cStore.delete('admin_session');
            redirect('/admin');
          }}>
            <button type="submit" className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 text-sm transition-colors">
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </form>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {children}
      </div>
    </div>
  );
}
