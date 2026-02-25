'use client';
import { motion } from 'framer-motion';
import { ShoppingCart, Bell, User, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@bukks/ui';

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [healthTip, setHealthTip] = useState<any>(null);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, tipRes] = await Promise.all([
          api.get('/products'),
          api.get('/health/tip')
        ]);
        setProducts(prodRes.data);
        setHealthTip(tipRes.data);
      } catch (err) {
        console.error('Error fetching data', err);
      }
    };
    fetchData();
  }, []);

  return (
    <main className="min-h-screen bg-background text-white p-4 md:p-8">
      {/* Header */}
      <nav className="flex justify-between items-center mb-12">
        <h1 className="text-2xl font-bold text-primary font-heading tracking-tighter">BUKKS</h1>
        <div className="flex gap-4 items-center">
          <div className="relative">
            <Bell className="w-6 h-6 text-gray-400" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-background"></span>
          </div>
          <div className="flex items-center gap-3">
             <div className="text-right hidden sm:block">
               <p className="text-sm font-bold">{user?.name || 'Guest User'}</p>
               <p className="text-xs text-gray-500 font-medium">₦{user?.walletBalance?.toLocaleString() || '0'}</p>
             </div>
             <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center">
               <User className="w-6 h-6 text-primary" />
             </div>
          </div>
        </div>
      </nav>

      {/* Daily Health Tip Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-primary/10 border border-primary/30 rounded-2xl p-6 mb-8 relative overflow-hidden"
      >
        <div className="relative z-10">
          <span className="text-accent text-sm font-bold tracking-wider uppercase">Daily Tip</span>
          <h2 className="text-xl font-heading mt-1 max-w-2xl">
            {healthTip?.tip || 'Stay Hydrated! Proper hydration improves focus during lectures.'}
          </h2>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -mr-16 -mt-16 rounded-full"></div>
      </motion.div>

      {/* Recommended Section */}
      <section className="mb-12">
        <div className="flex justify-between items-end mb-6">
          <h3 className="text-2xl font-heading font-bold">Recommended Meals</h3>
          <button className="text-primary text-sm font-medium">View All</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.length > 0 ? products.map((product: any) => (
            <motion.div
              key={product.id}
              whileHover={{ scale: 1.02 }}
              className="bg-[#16161E] border border-white/5 rounded-2xl overflow-hidden group"
            >
              <div className="h-48 bg-gray-800 relative">
                {product.images?.[0] ? (
                   <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                   <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                     <ShoppingCart className="w-12 h-12 text-gray-700" />
                   </div>
                )}
                <div className="absolute top-3 left-3 bg-background/80 backdrop-blur-md px-3 py-1 rounded-full text-xs flex items-center gap-2">
                  <span className="w-2 h-2 bg-status-online rounded-full animate-pulse"></span>
                  Vendor Online
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-bold">{product.name}</h4>
                  <span className="text-accent font-bold">₦{product.price.toLocaleString()}</span>
                </div>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
                <Button className="w-full py-4 rounded-xl flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
              </div>
            </motion.div>
          )) : (
            [1, 2, 3].map(i => (
              <div key={i} className="h-80 bg-[#16161E] border border-white/5 rounded-2xl animate-pulse"></div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
