import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ShoppingBag, ArrowRight, MessageCircle } from "lucide-react";
import * as Acc from "@radix-ui/react-accordion";
import { LOGO, cn, wa } from "../lib/utils";

const NAV = [["Inicio", "#inicio"], ["Nosotros", "#nosotros"], ["Catálogo", "#catalogo"], ["Comercial", "#comercial"], ["Contacto", "#contacto"]];

export function Navbar({ count, openCart }: { count: number; openCart: () => void }) {
  const [sc, setSc] = useState(false); const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSc(scrollY > 20); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <header className={cn("sticky top-0 z-30 border-b transition-colors", sc ? "border-white/10 bg-black/80 backdrop-blur-xl" : "border-transparent bg-transparent")}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" aria-label="Betta Company, inicio"><img src={LOGO} alt="Betta Company" width={44} height={44} className="rounded-full" /></a>
        <nav className="hidden gap-7 text-sm text-neutral-300 md:flex" aria-label="Principal">{NAV.map(([n, h]) => <a key={h} href={h} className="transition hover:text-accent">{n}</a>)}</nav>
        <div className="flex items-center gap-2">
          <a href={wa("Hola, tengo una consulta")} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 md:hidden"><MessageCircle size={18} /></a>
          <button onClick={openCart} className="flex items-center gap-2 rounded-full bg-accent min-h-10 px-4 py-2 text-sm font-bold text-black"><ShoppingBag size={16} />Pedido ({count})</button>
          <button className="rounded-full border border-white/15 p-2 md:hidden" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      <AnimatePresence>{open && (
        <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-black md:hidden" aria-label="Móvil">
          {NAV.map(([n, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block px-5 py-4 text-lg">{n}</a>)}
        </motion.nav>)}</AnimatePresence>
    </header>);
}

const INFO = ["Atención directa por WhatsApp", "Venta solo a mayores de 18 años", "Consultas para comercios y mayoristas", "Nota 75 · Betta Ice · Brutal · Betta POD", "Confirma stock y entrega por WhatsApp"];
export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-white/10 bg-neutral-950 py-3" aria-label="Información de la empresa">
      <div className="flex w-max gap-12 whitespace-nowrap text-sm text-neutral-300 motion-safe:animate-marquee">
        {[...INFO, ...INFO].map((t, i) => <span key={i} aria-hidden={i >= INFO.length} className="flex items-center gap-12">{t}<span className="text-accent">●</span></span>)}
      </div>
    </div>);
}

const TODO = (t: string) => <span className="rounded border border-dashed border-amber-400/50 px-1.5 text-amber-300">[Completar: {t}]</span>;
const FAQ = [["¿Cómo hago un pedido?", "Agrega productos al carrito y toca “Enviar pedido”. Se abre WhatsApp con tu lista lista para confirmar disponibilidad y entrega."],
  ["¿Cómo se paga y cuánto tarda la entrega?", "Lo confirmamos por WhatsApp según tu zona."], ["¿Qué significan 80mg y 3mg?", "Es la concentración de nicotina del líquido: 80mg es alta y 3mg es baja."], ["¿Quién puede comprar?", "Solo mayores de 18 años."]];
export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20"><h2 className="mb-6 text-3xl font-bold">Preguntas frecuentes</h2>
      <Acc.Root type="single" collapsible className="divide-y divide-white/10 rounded-2xl border border-white/10">
        {FAQ.map(([q, a]) => (
          <Acc.Item key={q} value={q}><Acc.Header><Acc.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium">{q}<span className="text-accent transition group-data-[state=open]:rotate-45">+</span></Acc.Trigger></Acc.Header>
            <Acc.Content className="acc overflow-hidden"><p className="px-5 pb-4 text-neutral-400">{a}</p></Acc.Content></Acc.Item>))}
      </Acc.Root></section>);
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div className="grid content-start gap-3">
          <img src={LOGO} alt="Betta Company" width={56} height={56} className="rounded-full" loading="lazy" />
          <p className="text-sm text-neutral-400">Líquidos y desechables para adultos. Productos con nicotina.</p>
        </div>
        <div className="grid content-start gap-2 text-sm">
          <b>Navegación</b>
          {NAV.map(([n, h]) => (
            <a key={h} href={h} className="text-neutral-400 hover:text-accent">{n}</a>
          ))}
        </div>
        <div className="grid content-start gap-2 text-sm">
          <b>Contacto</b>
          <a className="inline-flex items-center gap-2 text-neutral-400 hover:text-accent" href={wa("Hola")} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={14} />WhatsApp
          </a>
          <a className="text-neutral-400 hover:text-accent" href="https://www.instagram.com/bettacompanyb/" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a className="text-neutral-400 hover:text-accent" href="https://www.tiktok.com/@bettacompany" target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
          <a className="text-neutral-400 hover:text-accent" href="mailto:contacto@bettacompany.com">
            contacto@bettacompany.com
          </a>
          <a className="text-neutral-400 hover:text-accent" href="tel:+18090000000">
            +1 (809) 000-0000
          </a>
          <span className="text-neutral-400">Santo Domingo, República Dominicana</span>
          <div className="mt-1 flex gap-3 text-xs text-neutral-500">
            <a href="#privacidad" className="hover:text-accent">Política de privacidad</a>
            <span>•</span>
            <a href="#terminos" className="hover:text-accent">Términos y condiciones</a>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-neutral-500">
        Venta solo a mayores de 18 años. © {new Date().getFullYear()} Betta Company®. Todos los derechos reservados.
         by Tanisha Maria. 
      </p>
       
    </footer>
  );
}
