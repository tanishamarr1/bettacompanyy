import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, Plus, Minus, X, SearchX, ArrowUpDown } from "lucide-react";
import { PRODUCTS, key, type Product } from "../data/products";
import { cn, money, wa } from "../lib/utils";

export type Cart = Record<string, number>;
const TABS = ["Todo", "Desechable", "Líquido"] as const;
const BRANDS = ["Nota 75", "Betta Ice", "Brutal"];
const SORTS = { rel: "Relevancia", asc: "Menor precio", desc: "Mayor precio" } as const;
const BTN = "flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold";
const specs = (p: Product) => { const mg = p.name.match(/(\d+)mg/), ml = p.name.match(/(\d+)ml/), pf = p.name.match(/(\d+K) puff/);
  return [p.type, mg && `Nicotina ${mg[1]}mg`, ml && `${ml[1]} ml`, pf && `${pf[1]} puffs`].filter(Boolean) as string[]; };

/** Bloquea scroll, cierra con Escape, enfoca el botón de cierre y devuelve el foco al cerrar. */
function useModal(close: () => void) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null; ref.current?.focus();
    const f = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", f); document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", f); document.body.style.overflow = ""; prev?.focus?.(); };
  }, [close]);
  return ref;
}

function Card({ p, add, onQuick }: { p: Product; add: (p: Product) => void; onQuick: (p: Product) => void }) {
  return (
    <motion.article layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} whileHover={{ y: -4 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 transition-colors hover:border-accent/50">
      <button onClick={() => onQuick(p)} aria-label={`Ver detalles de ${p.name}`} className="relative aspect-square overflow-hidden bg-black text-left">
        <img src={p.image} alt={`${p.brand} ${p.name}`} width={400} height={400} loading="lazy" decoding="async" className="h-full w-full object-contain transition duration-500 group-hover:scale-105" />
        {p.soldOut && <span className="absolute left-3 top-3 rounded-full bg-black/80 px-3 py-1 text-xs ring-1 ring-white/15">Agotado</span>}
      </button>
      <div className="flex min-w-0 flex-1 flex-col gap-1 p-3 sm:p-4">
        <p className="text-xs text-accent">{p.brand}</p>
        <h3 className="line-clamp-2 min-h-12 font-semibold leading-6">{p.name}</h3>
        <div className="mt-auto grid grid-cols-[minmax(0,1fr)] gap-3 pt-3">
          <div className="flex flex-wrap items-baseline gap-x-2"><b className="text-xl">{money(p.price)}</b><s className="text-xs text-neutral-500">{money(p.was)}</s></div>
          {p.soldOut
            ? <a href={wa(`Hola, avísame cuando llegue: ${key(p)}`)} target="_blank" rel="noopener noreferrer" className={cn(BTN, "border border-white/25")}>Avísame</a>
            : <motion.button whileTap={{ scale: .96 }} onClick={() => add(p)} className={cn(BTN, "bg-accent text-black")}><Plus size={16} />Agregar</motion.button>}
        </div>
      </div>
    </motion.article>);
}

function Collections({ pick }: { pick: (b: string) => void }) {
  return (
    <div className="mb-10 grid grid-cols-3 gap-3" aria-label="Explorar por marca">{BRANDS.map((b) => {
      const imgs = PRODUCTS.filter((p) => p.brand === b).slice(0, 3);
      return (
        <motion.button key={b} whileHover="h" onClick={() => pick(b)} className="group grid gap-3 rounded-2xl border border-white/10 bg-neutral-950 p-3 text-left transition hover:border-accent/50 md:p-4">
          <div className="relative mx-auto h-24 w-full md:h-36">{imgs.map((p, i) => (
            <motion.img key={p.name} src={p.image} alt="" loading="lazy" width={120} height={120} variants={{ h: { rotate: (i - 1) * 14, x: (i - 1) * 14 } }}
              style={{ rotate: (i - 1) * 7, zIndex: i }} className="absolute left-1/2 top-0 h-24 w-24 -translate-x-1/2 rounded-xl object-cover shadow-xl ring-1 ring-white/10 md:h-36 md:w-36" />))}</div>
          <span className="text-sm font-semibold md:text-base">{b}<small className="block text-xs font-normal text-neutral-500">{PRODUCTS.filter((p) => p.brand === b).length} productos</small></span>
        </motion.button>);})}</div>);
}

export function Catalog({ add, onQuick, brand, setBrand }: { add: (p: Product) => void; onQuick: (p: Product) => void; brand: string; setBrand: (b: string) => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Todo"); const [q, setQ] = useState(""); const [sort, setSort] = useState<keyof typeof SORTS>("rel"); const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 350); return () => clearTimeout(t); }, []);
  const list = useMemo(() => {
    const l = PRODUCTS.filter((p) => (tab === "Todo" || p.type === tab) && (brand === "Todas" || p.brand === brand) && key(p).toLowerCase().includes(q.trim().toLowerCase()));
    return sort === "rel" ? l : [...l].sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));
  }, [tab, brand, q, sort]);
  const chip = (on: boolean) => cn("shrink-0 rounded-full border px-5 py-2.5 text-sm transition", on ? "border-white bg-white text-black" : "border-white/15 text-neutral-400 hover:border-white/40");
  const scroller = "-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none]";
  return (
    <section id="catalogo" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="mb-6 text-3xl font-bold">Catálogo</h2>
      <Collections pick={(b) => { setBrand(b); document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" }); }} />
      <div id="productos" className="mb-8 grid scroll-mt-24 gap-3">
        <div className="flex gap-2">
          <label className="relative flex-1"><span className="sr-only">Buscar sabor o marca</span><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar" className="min-h-11 w-full rounded-full border border-white/15 bg-neutral-950 py-2.5 pl-10 pr-4" /></label>
          <label className="relative"><span className="sr-only">Ordenar</span><ArrowUpDown size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
            <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof SORTS)} className="min-h-11 appearance-none rounded-full border border-white/15 bg-neutral-950 py-2.5 pl-9 pr-4 text-sm">
              {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        </div>
        <div className={scroller} role="group" aria-label="Filtrar por tipo">{TABS.map((t) => <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)} className={chip(tab === t)}>{t}</button>)}</div>
        <div className={scroller} role="group" aria-label="Filtrar por marca">{["Todas", ...BRANDS].map((b) => <button key={b} aria-pressed={brand === b} onClick={() => setBrand(b)} className={chip(brand === b)}>{b}</button>)}</div>
      </div>
      {loading ? <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4" aria-busy="true">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-80 animate-pulse rounded-2xl bg-neutral-900" />)}</div>
        : list.length === 0 ? <div className="grid place-items-center gap-3 py-16 text-neutral-400"><SearchX /><p>No encontramos ese producto. Escríbenos y lo consultamos.</p></div>
        : <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"><AnimatePresence mode="popLayout">{list.map((p) => <Card key={key(p)} p={p} add={add} onQuick={onQuick} />)}</AnimatePresence></motion.div>}
    </section>);
}

export function QuickView({ p, close, add }: { p: Product; close: () => void; add: (p: Product) => void }) {
  const ref = useModal(close);
  return (
    <>
      <motion.div className="fixed inset-0 z-40 bg-black/75" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
      <motion.div role="dialog" aria-modal="true" aria-label={p.name} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }}
        className="fixed inset-x-0 bottom-0 z-50 mx-auto grid max-h-[92dvh] max-w-3xl overflow-auto rounded-t-3xl border border-white/10 bg-neutral-950 md:inset-y-0 md:my-auto md:h-fit md:grid-cols-2 md:rounded-3xl">
        <img src={p.image} alt={`${p.brand} ${p.name}`} width={720} height={720} className="aspect-square w-full object-cover md:rounded-l-3xl" />
        <div className="flex flex-col gap-3 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="flex items-start justify-between gap-3"><div><p className="text-xs text-accent">{p.brand}</p><h2 className="text-xl font-bold">{p.name}</h2></div>
            <button ref={ref} onClick={close} aria-label="Cerrar" className="rounded-full border border-white/15 p-2"><X size={18} /></button></div>
          <ul className="flex flex-wrap gap-2">{specs(p).map((s) => <li key={s} className="rounded-full border border-white/15 px-3 py-1 text-xs text-neutral-300">{s}</li>)}</ul>
          <p className="text-xs text-neutral-500">Stock y entrega sujetos a confirmación por WhatsApp. Producto con nicotina, solo mayores de 18 años.</p>
          <div className="mt-auto grid gap-3 pt-2"><div className="flex items-baseline gap-2"><b className="text-2xl">{money(p.price)}</b><s className="text-sm text-neutral-500">{money(p.was)}</s></div>
            {p.soldOut ? <a href={wa(`Hola, avísame cuando llegue: ${key(p)}`)} target="_blank" rel="noopener noreferrer" className={cn(BTN, "border border-white/25")}>Avísame cuando llegue</a>
              : <button onClick={() => { add(p); close(); }} className={cn(BTN, "bg-accent text-black")}><Plus size={16} />Agregar al pedido</button>}</div>
        </div>
      </motion.div></>);
}

export function CartDrawer({ cart, close, change }: { cart: Cart; close: () => void; change: (p: Product, d: number) => void }) {
  const items = PRODUCTS.filter((p) => cart[key(p)]).map((p) => ({ p, q: cart[key(p)] }));
  const total = items.reduce((s, i) => s + i.p.price * i.q, 0); const ref = useModal(close);
  const [who, setWho] = useState(""); const [zone, setZone] = useState("");
  const msg = "Hola, quiero pedir:\n" + items.map((i) => `- ${i.q}x ${key(i.p)} (${money(i.p.price * i.q)})`).join("\n") + `\nTotal: ${money(total)}` + (who.trim() ? `\nNombre: ${who.trim()}` : "") + (zone.trim() ? `\nSector: ${zone.trim()}` : "");
  const f = "min-h-11 w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm";
  return (<>
    <motion.div className="fixed inset-0 z-40 bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
    <motion.aside role="dialog" aria-modal="true" aria-label="Tu pedido" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className="fixed bottom-0 right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col border-l border-white/10 bg-neutral-950">
      <div className="flex items-center justify-between p-5 pb-3"><h2 className="text-xl font-bold">Tu pedido</h2><button ref={ref} onClick={close} aria-label="Cerrar" className="rounded-full p-2 hover:bg-white/10"><X /></button></div>
      <div className="flex-1 overflow-y-auto px-5">
        {items.length === 0 ? <p className="text-neutral-400">Aún no has agregado productos.</p> : (
          <ul className="grid gap-4 pb-4">{items.map(({ p, q }) => (
            <li key={key(p)} className="grid grid-cols-[48px_1fr_auto] items-center gap-3">
              <img src={p.image} alt="" width={48} height={48} className="h-12 w-12 rounded-lg object-cover" />
              <span className="text-sm">{p.name}<small className="block text-neutral-500">{money(p.price * q)}</small></span>
              <span className="flex items-center gap-2"><button aria-label="Quitar uno" onClick={() => change(p, -1)} className="grid h-9 w-9 place-items-center rounded-full border border-white/15"><Minus size={14} /></button><b className="w-5 text-center">{q}</b><button aria-label="Agregar uno" onClick={() => change(p, 1)} className="grid h-9 w-9 place-items-center rounded-full border border-white/15"><Plus size={14} /></button></span></li>))}</ul>)}
      </div>
      {items.length > 0 && <div className="grid gap-3 border-t border-white/10 bg-neutral-950 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-2 gap-2"><input className={f} placeholder="Tu nombre" aria-label="Tu nombre" value={who} maxLength={60} onChange={(e) => setWho(e.target.value)} /><input className={f} placeholder="Sector / zona" aria-label="Sector o zona" value={zone} maxLength={80} onChange={(e) => setZone(e.target.value)} /></div>
        <div className="flex justify-between text-lg"><span>Total</span><b>{money(total)}</b></div>
        <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className={cn(BTN, "bg-accent py-3 text-black")}>Enviar pedido por WhatsApp</a></div>}
    </motion.aside></>);
}
