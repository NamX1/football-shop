// src/components/shop/ShopSystem.tsx
import { createContext, useContext, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

// --- 1. Tipe Data & Interface ---
export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface ShopContextType {
  items: CartItem[];
  isOpen: boolean;
  toggleCart: () => void;
  addToCart: (product: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  cartTotal: number;
  cartCount: number;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

// --- 2. Component Sidebar UI (Internal) ---
function CartDrawer() {
  const { isOpen, toggleCart, items, removeFromCart, updateQuantity, cartTotal } = useShop();

  const formatRupiah = (num: number) => 
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(num);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={toggleCart} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-9998"
          />
          <motion.div
            initial={{ x: "100%" }} animate={{ x: "0%" }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-112.5 bg-zinc-950 border-l border-zinc-800 z-9999 shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-950">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-emerald-500" />
                <h2 className="text-xl font-bold text-white">Your Cart</h2>
                <span className="bg-zinc-800 text-zinc-400 text-xs px-2 py-1 rounded-full">{items.length} items</span>
              </div>
              <button onClick={toggleCart} className="p-2 hover:bg-zinc-900 rounded-full transition-colors cursor-pointer">
                <X className="text-zinc-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-500 gap-4">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p>Keranjang kosong.</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div layout key={item.id} className="flex gap-4 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
                    <div className="w-20 h-24 bg-zinc-800 rounded-lg flex items-center justify-center shrink-0 text-[10px] text-zinc-600">IMG</div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-zinc-200">{item.name}</h3>
                        <p className="text-emerald-400 text-sm font-mono font-medium">{formatRupiah(item.price)}</p>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-3 bg-zinc-950 rounded-lg border border-zinc-800 p-1">
                          <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white cursor-pointer"><Minus className="w-3 h-3" /></button>
                          <span className="text-sm font-mono w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white cursor-pointer"><Plus className="w-3 h-3" /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-zinc-500 hover:text-red-400 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-zinc-800 bg-zinc-950">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="text-xl font-bold text-white font-mono">{formatRupiah(cartTotal)}</span>
                </div>
                <button className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-all active:scale-95 cursor-pointer">Checkout Now</button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// --- 3. Provider Utama (Logic) ---
export function ShopProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const toggleCart = () => setIsOpen((prev) => !prev);

  const addToCart = (product: Omit<CartItem, "quantity">) => {
    setItems((curr) => {
      const existing = curr.find((i) => i.id === product.id);
      if (existing) return curr.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      setIsOpen(true);
      return [...curr, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => setItems((curr) => curr.filter((i) => i.id !== id));
  
  const updateQuantity = (id: number, delta: number) => {
    setItems((curr) => curr.map((i) => {
      if (i.id === id) {
        const newQ = i.quantity + delta;
        return newQ > 0 ? { ...i, quantity: newQ } : i;
      }
      return i;
    }));
  };

  const cartTotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <ShopContext.Provider value={{ items, isOpen, toggleCart, addToCart, removeFromCart, updateQuantity, cartTotal, cartCount }}>
      {children}
      {/* Drawer otomatis dirender di sini, jadi lu gak perlu pasang manual di App.tsx */}
      <CartDrawer /> 
    </ShopContext.Provider>
  );
}

// --- 4. Custom Hook ---
export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used within a ShopProvider");
  return context;
}