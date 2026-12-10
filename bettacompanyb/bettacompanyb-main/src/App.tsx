import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { Loader, AgeGate } from "./components/Gate";
import { Faq, Footer, Marquee, Navbar } from "./components/Sections";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Catalog, CartDrawer, QuickView, type Cart } from "./components/Catalog";
import { Contact } from "./components/Forms";
import { PRODUCTS, key, type Product } from "./data/products";
import { money, wa } from "./lib/utils";

export default function App() {
  const [loading, setLoading] = useState(true); const [open, setOpen] = useState(false); const [quick, setQuick] = useState<Product | null>(null); const [brand, setBrand] = useState("Todas");
  const [cart, setCart] = useState<Cart>(() => { try { return JSON.parse(sessionStorage.getItem("cart") ?? "{}"); } catch { return {}; } });
  const [age, setAge] = useState(() => { try { return sessionStorage.getItem("age18") === "1"; } catch { return false; } });
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1300); return () => clearTimeout(t); }, []);
  useEffect(() => { try { sessionStorage.setItem("cart", JSON.stringify(cart)); } catch {} }, [cart]);
  const change = useCallback((p: Product, d: number) => setCart((c) => { const n = { ...c, [key(p)]: Math.max(0, (c[key(p)] ?? 0) + d) }; if (!n[key(p)]) delete n[key(p)]; return n; }), []);
  const closeCart = useCallback(() => setOpen(false), []); const closeQuick = useCallback(() => setQuick(null), []);
  const count = PRODUCTS.reduce((s, p) => s + (cart[key(p)] ?? 0), 0);
  const total = PRODUCTS.reduce((s, p) => s + p.price * (cart[key(p)] ?? 0), 0);
  return (<>
    <Loader show={loading} />
    {!loading && !age && <AgeGate ok={() => { try { sessionStorage.setItem("age18", "1"); } catch {} setAge(true); }} />}
    <Navbar count={count} openCart={() => setOpen(true)} />
    <main><Hero /><Marquee /><About /><Catalog add={(p) => change(p, 1)} onQuick={setQuick} brand={brand} setBrand={setBrand} /><Faq /><Contact /></main>
    <Footer />
    {count > 0 && <div className="h-24 md:hidden" aria-hidden="true" />}
    <a href={wa("Hola, tengo una consulta")} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="fixed bottom-4 right-4 z-20 hidden h-14 w-14 place-items-center rounded-full bg-accent text-black shadow-lg md:grid"><MessageCircle /></a>
    <AnimatePresence>{count > 0 && !open && !quick && (
      <motion.div initial={{ y: 90 }} animate={{ y: 0 }} exit={{ y: 90 }} className="fixed inset-x-3 bottom-3 z-30 md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <button onClick={() => setOpen(true)} className="flex min-h-14 w-full items-center justify-between rounded-full bg-accent px-6 font-bold text-black shadow-[0_8px_30px_rgba(57,255,106,.35)]">
          <span className="flex items-center gap-2"><ShoppingBag size={18} />Ver pedido ({count})</span><span>{money(total)}</span></button>
      </motion.div>)}</AnimatePresence>
    <AnimatePresence>{open && <CartDrawer cart={cart} close={closeCart} change={change} />}</AnimatePresence>
    <AnimatePresence>{quick && <QuickView p={quick} close={closeQuick} add={(p) => change(p, 1)} />}</AnimatePresence>
  </>);
}
