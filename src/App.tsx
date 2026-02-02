import { ShoppingBag, Calendar, Ticket, ArrowRight, Menu, X, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import StadiumSeatSelector from "./components/stadium/StadiumSeatSelector";
import Cursor from "./components/layout/Cursor";
import Toast from "./components/ui/Toast";
import { ShopProvider, useShop } from "./components/shop/ShopSystem"; 
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- DATA FEATURED CAROUSEL ---
const FEATURED_DROPS = [
  {
    id: 1,
    name: "LFC adidas Mens 25/26 Home Jersey",
    tag: "Home",
    image: "https://store.liverpoolfc.com/media/catalog/product/cache/6e0c7b53c0ed72fe014b8d12b60d479c/j/v/jv6423_3_apparel_on_model_standard_view_white.jpg"
  },
  {
    id: 2,
    name: "LFC adidas Mens 25/26 Authentic Home Jersey",
    tag: "Home",
    image: "https://store.liverpoolfc.com/media/catalog/product/cache/1a0cb1341925e7af2209243f094808d7/j/y/jy4237_00119_1.jpg"
  },
  {
    id: 3,
    name: "LFC adidas Mens 25/26 Authentic Home Long Sleeve Jersey",
    tag: "Home",
    image: "https://store.liverpoolfc.com/media/catalog/product/cache/6e0c7b53c0ed72fe014b8d12b60d479c/j/v/jv6445_4_apparel_on_model_standard_view_white.jpg"
  }
];

function MainContent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const { toggleCart, addToCart, cartCount } = useShop();

  // --- STATE CAROUSEL ---
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play Carousel (Ganti tiap 5 detik)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % FEATURED_DROPS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % FEATURED_DROPS.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + FEATURED_DROPS.length) % FEATURED_DROPS.length);

  // Data Produk Toko
  const products = [
    { id: 1, name: FEATURED_DROPS[0].name, price: 1299000, image: FEATURED_DROPS[0].image },
    { id: 2, name: FEATURED_DROPS[1].name, price: 1350000, image: FEATURED_DROPS[1].image },
    { id: 3, name: FEATURED_DROPS[2].name, price: 1100000, image: FEATURED_DROPS[2].image },
  ];

  const handleSetReminder = (matchName: string) => {
    setNotification(`Reminder set for ${matchName}`);
  };

  const handleAddToCart = (product: any) => {
    addToCart(product);
    setNotification(`Successfully added ${product.name} to cart`);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-emerald-500 selection:text-black cursor-none"> 
      
      <Cursor />
      <Toast message={notification} onClose={() => setNotification(null)} />

      {/* NAVBAR */}
      <nav className="fixed w-full z-50 top-0 border-b border-zinc-800 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="text-2xl font-bold tracking-tighter hover:text-emerald-400 transition-colors cursor-pointer">
            PITCH<span className="text-emerald-500">.</span>IO
          </a>
          
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
            <a href="#jerseys" className="hover:text-white transition-colors relative group cursor-pointer">Shop</a>
            <a href="#tickets" className="hover:text-white transition-colors relative group cursor-pointer">Tickets</a>
            <a href="#schedule" className="hover:text-white transition-colors relative group cursor-pointer">Schedule</a>
          </div>

          <div className="hidden md:flex gap-4">
             <button 
                onClick={toggleCart}
                className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-bold hover:bg-zinc-200 transition-transform hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
             >
                <ShoppingBag className="w-3.5 h-3.5" />
                Cart ({cartCount})
             </button>
          </div>
          <button className="md:hidden cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* KIRI: Teks */}
          <div className="flex-1 z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-3 py-1 mb-6 border border-zinc-800 rounded-full bg-zinc-900/50"
            >
              <span className="text-xs font-medium text-emerald-400">Season 2026/27 Drops</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
            >
              The Champions <br />
              <span className="text-zinc-500">Collection.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-zinc-400 max-w-xl text-lg mb-8 leading-relaxed"
            >
              Official store for premium kits. Featuring the legendary collection of European Giants. Authentic quality, delivered worldwide.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col md:flex-row gap-4 justify-center md:justify-start"
            >
              <button onClick={() => window.location.href='#jerseys'} className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-emerald-400 transition-all hover:scale-105 active:scale-95 cursor-pointer">
                Shop Now
              </button>
              <button className="px-8 py-4 border border-zinc-800 text-white font-bold rounded-full hover:bg-zinc-900 transition-all hover:scale-105 active:scale-95 cursor-pointer">
                View Gallery
              </button>
            </motion.div>
          </div>
          
          {/* KANAN: CAROUSEL IMAGE */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8 }}
             className="flex-1 w-full flex justify-center relative"
          >
             {/* Background Glow */}
             <div className="w-64 h-80 bg-linear-to-tr from-emerald-500 to-black rounded-3xl opacity-20 blur-3xl absolute top-10 animate-pulse pointer-events-none"></div>
             
             {/* Carousel Container */}
             <div className="relative z-10 w-full max-w-md aspect-square bg-zinc-900 rounded-3xl border border-zinc-800 group overflow-hidden shadow-2xl">
                
                {/* Images with Transition */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 w-full h-full"
                  >
                     <img 
                      src={FEATURED_DROPS[currentSlide].image} 
                      alt="Featured Kit" 
                      className="w-full h-full object-cover opacity-90 transition-transform duration-700"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent"></div>
                  </motion.div>
                </AnimatePresence>

                {/* Text Content (Overlay di atas gambar) */}
                <div className="absolute bottom-6 left-6 z-20">
                   <AnimatePresence mode="wait">
                     <motion.div
                       key={currentSlide}
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0, y: -10 }}
                     >
                       <p className="text-emerald-400 font-bold text-sm mb-1">{FEATURED_DROPS[currentSlide].tag}</p>
                       <h3 className="text-white text-2xl font-bold">{FEATURED_DROPS[currentSlide].name}</h3>
                     </motion.div>
                   </AnimatePresence>
                </div>

                {/* Carousel Controls (Muncul pas hover) */}
                <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 pointer-events-none">
                   {/* Tombol Kiri */}
                   <button 
                      onClick={prevSlide}
                      className="p-2 rounded-full bg-black/50 backdrop-blur text-white hover:bg-emerald-500 hover:text-black transition-all pointer-events-auto cursor-pointer"
                   >
                      <ChevronLeft className="w-6 h-6" />
                   </button>
                   {/* Tombol Kanan */}
                   <button 
                      onClick={nextSlide}
                      className="p-2 rounded-full bg-black/50 backdrop-blur text-white hover:bg-emerald-500 hover:text-black transition-all pointer-events-auto cursor-pointer"
                   >
                      <ChevronRight className="w-6 h-6" />
                   </button>
                </div>

                {/* Dots Indicators */}
                <div className="absolute bottom-6 right-6 flex gap-2 z-30">
                  {FEATURED_DROPS.map((_, idx) => (
                    <div 
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-6 bg-emerald-500' : 'w-1.5 bg-zinc-600'}`}
                    />
                  ))}
                </div>

             </div>
          </motion.div>
        </div>
      </section>

      {/* Ticket Section */}
      <section id="tickets" className="py-24 border-t border-zinc-900 bg-zinc-950/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <Ticket className="w-6 h-6 text-emerald-500" />
            <h2 className="text-3xl font-bold">Matchday Tickets</h2>
          </div>
          <div className="cursor-pointer">
            <StadiumSeatSelector />
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section id="jerseys" className="py-24 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-500/10 rounded-xl">
                <ShoppingBag className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Official Kits</h2>
                <p className="text-zinc-500 text-sm">Authentic & Replica</p>
              </div>
            </div>
            <a href="#" className="hidden md:flex text-sm text-zinc-400 items-center gap-2 hover:text-white transition cursor-pointer">View all <ArrowRight className="w-4 h-4"/></a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((item) => (
              <motion.div 
                key={item.id} 
                className="group cursor-pointer"
                whileHover={{ y: -10 }} 
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="aspect-4/5 bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden relative mb-4 transition-all group-hover:border-emerald-500/50 group-hover:shadow-[0_0_30px_-10px_rgba(16,185,129,0.3)]">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-3 py-1 rounded-full border border-white/10 z-10">
                    <span className="text-xs font-bold text-white">READY STOCK</span>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation(); 
                      handleAddToCart(item);
                    }}
                    className="absolute bottom-4 right-4 bg-white text-black w-12 h-12 rounded-full flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-emerald-400 z-20 cursor-pointer shadow-lg"
                  >
                    <Plus className="w-6 h-6" />
                  </button>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">{item.name}</h3>
                  <p className="text-zinc-500 text-sm mb-2">Official Merchandise</p>
                  <span className="text-white font-mono font-medium">Rp {item.price.toLocaleString("id-ID")}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="py-24 border-t border-zinc-900 mb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 bg-emerald-500/10 rounded-xl">
              <Calendar className="w-6 h-6 text-emerald-500" />
            </div>
            <h2 className="text-3xl font-bold">Upcoming Fixtures</h2>
          </div>
          <div className="space-y-4">
            {[
              { home: "Liverpool", away: "Man City", date: "24 FEB", time: "20:00" },
              { home: "Arsenal", away: "Chelsea", date: "02 MAR", time: "22:30" },
              { home: "Madrid", away: "Barca", date: "10 MAR", time: "03:00" },
            ].map((match, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.01, backgroundColor: "rgba(24, 24, 27, 0.8)" }}
                className="group flex flex-col md:flex-row items-center justify-between p-6 bg-zinc-900/20 rounded-2xl border border-zinc-800 transition-colors cursor-default"
              >
                <div className="flex items-center gap-8 w-full md:w-auto">
                  <div className="text-center w-16 shrink-0">
                    <div className="text-xs text-emerald-500 font-bold uppercase tracking-wider">{match.date.split(" ")[1]}</div>
                    <div className="text-3xl font-bold text-white">{match.date.split(" ")[0]}</div>
                  </div>
                  <div className="hidden md:block w-px h-12 bg-zinc-800"></div>
                  <div className="flex items-center justify-between md:justify-start gap-8 flex-1">
                    <span className="text-xl font-bold w-24 text-right">{match.home}</span>
                    <div className="px-4 py-1 bg-zinc-950 rounded border border-zinc-800 text-xs font-mono text-zinc-400 group-hover:border-emerald-500/50 transition-colors">
                      {match.time}
                    </div>
                    <span className="text-xl font-bold w-24 text-left text-zinc-400">{match.away}</span>
                  </div>
                </div>
                <button 
                  onClick={() => handleSetReminder(`${match.home} vs ${match.away}`)}
                  className="w-full md:w-auto mt-4 md:mt-0 px-6 py-2.5 text-sm font-bold border border-zinc-700 rounded-lg hover:bg-white hover:text-black transition-colors group-hover:border-white active:scale-95 cursor-pointer"
                >
                  Set Reminder
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-900 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-zinc-600 text-sm">
          <p>&copy; 2026 Pitch.io Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white cursor-pointer">Privacy</a>
            <a href="#" className="hover:text-white cursor-pointer">Terms</a>
            <a href="#" className="hover:text-white cursor-pointer">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <ShopProvider>
      <MainContent />
    </ShopProvider>
  );
}