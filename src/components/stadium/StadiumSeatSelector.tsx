import { motion } from "framer-motion";
import { useState } from "react";

// --- PERBAIKAN IMPORT ---
// Ini akan mundur satu folder (ke components) lalu masuk ke shop/ShopSystem
import { useShop } from "../shop/ShopSystem"; 

const SECTORS = [
  { 
    id: "north", 
    cartId: 101, 
    name: "North Stand", 
    price: "Rp 150.000", 
    priceValue: 150000, 
    desc: "Behind Goal, Fanatical Atmosphere" 
  },
  { 
    id: "south", 
    cartId: 102,
    name: "South Stand", 
    price: "Rp 150.000", 
    priceValue: 150000,
    desc: "Behind Goal, Family Friendly" 
  },
  { 
    id: "east", 
    cartId: 103,
    name: "VIP East", 
    price: "Rp 500.000", 
    priceValue: 500000,
    desc: "Longside, Premium View" 
  },
  { 
    id: "west", 
    cartId: 104,
    name: "VVIP West", 
    price: "Rp 1.200.000", 
    priceValue: 1200000,
    desc: "Main Stand, Hospitality Included" 
  },
];

export default function StadiumSeatSelector() {
  const [selected, setSelected] = useState<string | null>(null);
  
  // Kalau ShopProvider tidak terpasang dengan benar di App.tsx, ini akan bikin error/blank
  const shop = useShop(); 
  const { addToCart } = shop;

  const activeSector = SECTORS.find(s => s.id === selected);

  const handleBuyTicket = () => {
    if (!activeSector) return;

    addToCart({
      id: activeSector.cartId,
      name: `TICKET - ${activeSector.name}`,
      price: activeSector.priceValue,
      image: "https://images.unsplash.com/photo-1522778119026-d647f0565c71?q=80&w=200&auto=format&fit=crop", // Gambar tiket placeholder
    });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-12 items-center justify-center p-8 bg-zinc-900/30 rounded-3xl border border-zinc-800/50 backdrop-blur-sm">
      
      {/* Visual Stadium */}
      <div className="relative w-85 h-105 bg-zinc-900 rounded-4xl border-4 border-zinc-800 shadow-2xl flex items-center justify-center overflow-hidden">
        {/* Pitch */}
        <div className="absolute w-48 h-72 bg-emerald-900/20 border border-emerald-500/20 rounded-lg flex flex-col justify-center items-center z-0 pointer-events-none">
          <div className="w-full h-px bg-emerald-500/20"></div>
          <div className="w-20 h-20 rounded-full border border-emerald-500/20 absolute"></div>
          <div className="absolute top-0 w-24 h-12 border-b border-x border-emerald-500/20"></div>
          <div className="absolute bottom-0 w-24 h-12 border-t border-x border-emerald-500/20"></div>
        </div>

        {/* Buttons */}
        <motion.button whileHover={{ scale: 1.02 }} onClick={() => setSelected("north")} className={`absolute top-4 w-48 h-20 rounded-xl border transition-all duration-300 z-10 cursor-pointer ${selected === 'north' ? 'bg-emerald-500/30 border-emerald-400' : 'bg-zinc-800/80 border-zinc-700 hover:bg-zinc-700/80'}`}><span className="text-xs font-bold uppercase tracking-widest text-zinc-400">North</span></motion.button>
        <motion.button whileHover={{ scale: 1.02 }} onClick={() => setSelected("south")} className={`absolute bottom-4 w-48 h-20 rounded-xl border transition-all duration-300 z-10 cursor-pointer ${selected === 'south' ? 'bg-emerald-500/30 border-emerald-400' : 'bg-zinc-800/80 border-zinc-700 hover:bg-zinc-700/80'}`}><span className="text-xs font-bold uppercase tracking-widest text-zinc-400">South</span></motion.button>
        <motion.button whileHover={{ scale: 1.02 }} onClick={() => setSelected("west")} className={`absolute left-3 w-14 h-64 rounded-xl border transition-all duration-300 z-10 flex items-center justify-center cursor-pointer ${selected === 'west' ? 'bg-purple-500/30 border-purple-400' : 'bg-zinc-800/80 border-zinc-700 hover:bg-zinc-700/80'}`}><span className="-rotate-90 text-xs font-bold uppercase tracking-widest text-zinc-400 whitespace-nowrap">VVIP West</span></motion.button>
        <motion.button whileHover={{ scale: 1.02 }} onClick={() => setSelected("east")} className={`absolute right-3 w-14 h-64 rounded-xl border transition-all duration-300 z-10 flex items-center justify-center cursor-pointer ${selected === 'east' ? 'bg-blue-500/30 border-blue-400' : 'bg-zinc-800/80 border-zinc-700 hover:bg-zinc-700/80'}`}><span className="rotate-90 text-xs font-bold uppercase tracking-widest text-zinc-400 whitespace-nowrap">VIP East</span></motion.button>
      </div>

      {/* Info Panel */}
      <div className="w-full lg:w-80 space-y-6">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Select Zone</h3>
          <p className="text-zinc-500 text-sm">Klik area di stadium map untuk melihat ketersediaan kursi.</p>
        </div>
        
        <div className="h-45">
          {selected ? (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} key={selected} className="p-6 bg-zinc-950 border border-zinc-800 rounded-2xl shadow-xl">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-bold text-white">{activeSector?.name}</h4>
                  <p className="text-xs text-zinc-500 mt-1">{activeSector?.desc}</p>
                </div>
                <span className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-2 py-1 rounded border border-emerald-500/20">AVAIL</span>
              </div>
              <div className="h-px bg-zinc-800 my-4"></div>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-white">{activeSector?.price}</span>
                <button onClick={handleBuyTicket} className="px-4 py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-emerald-400 transition-colors cursor-pointer active:scale-95">
                  Buy Now
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-zinc-800 rounded-2xl text-zinc-600 bg-zinc-900/20">
              <span className="text-sm">Silakan pilih zona dulu</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}