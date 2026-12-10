import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { LOGO, cn } from "../lib/utils";

const COLS = [0, 1, 2, 3].map((c) => PRODUCTS.filter((_, i) => i % 4 === c).map((p) => p.image.replace("products/", "hero/")));
const MOVE = [["up", 70], ["down", 85], ["up", 95], ["down", 78]] as const;
const E = [0.2, 0.8, 0.2, 1] as const;

function Letters({ t, cls, d }: { t: string; cls: string; d: number }) {
  return (<span aria-hidden="true" className="block overflow-hidden pb-[.06em]">{[...t].map((c, i) => (
    <motion.span key={i} className={cn("inline-block", cls)} initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: .75, delay: d + i * .05, ease: E }}>{c}</motion.span>))}</span>);
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const wallY = useTransform(scrollYProgress, [0, 1], [0, 140]); const fg = useTransform(scrollYProgress, [0, .7], [1, 0]); const fgY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const spot = (e: React.PointerEvent<HTMLElement>) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); };
  return (
    <section id="inicio" ref={ref} onPointerMove={spot} className="relative isolate min-h-[100svh] overflow-hidden bg-black">
      {/* Muro de pósters inclinado, en movimiento continuo */}
      <motion.div aria-hidden="true" style={{ y: wallY }} className="absolute inset-0 -z-20 [perspective:1400px]">
        <div className="absolute left-1/2 top-1/2 h-[170%] w-[150%] -translate-x-1/2 -translate-y-1/2 md:w-[115%]">
          <div className="flex h-full gap-3 opacity-60 [transform:rotateX(18deg)_rotateZ(-9deg)]">
            {COLS.map((imgs, c) => (
              <div key={c} className={cn("min-w-0 flex-1 overflow-hidden", c === 3 && "hidden md:block")}>
                <div style={{ animation: `wall-${MOVE[c][0]} ${MOVE[c][1]}s linear infinite` }}>
                  {[...imgs, ...imgs, ...imgs, ...imgs].map((s, i) => <img key={i} src={s} alt="" width={320} height={320} decoding="async" className="mb-3 aspect-square w-full rounded-2xl object-cover" />)}
                </div></div>))}
          </div></div>
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.93)_0%,rgba(0,0,0,.72)_50%,rgba(0,0,0,.3)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(520px_circle_at_var(--mx,50%)_var(--my,35%),rgba(57,255,106,.16),transparent_65%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black to-transparent" />

      <motion.div style={{ opacity: fg, y: fgY }} className="mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center gap-4 px-5 pb-10 pt-24 text-center">
        <motion.div initial={{ opacity: 0, scale: .6, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .9, ease: E }} className="relative h-28 w-28 md:h-36 md:w-36 [@media(min-height:900px)]:md:h-48 [@media(min-height:900px)]:md:w-48">
          <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute -inset-7 h-[calc(100%+3.5rem)] w-[calc(100%+3.5rem)] animate-spin [animation-duration:26s]">
            <defs><path id="ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" /></defs>
            <text className="fill-accent text-[12px] font-bold"><textPath href="#ring" textLength="540" lengthAdjust="spacing">BETTA COMPANY • SOLO ADULTOS • BETTA COMPANY • SOLO ADULTOS •</textPath></text>
          </svg>
          <img src={LOGO} alt="Logo de Betta Company" width={192} height={192} fetchPriority="high" className="h-full w-full rounded-full shadow-[0_0_70px_-8px_rgba(57,255,106,.55)] ring-1 ring-white/15" />
        </motion.div>
        <h1 className="leading-[.88] tracking-tighter"><span className="sr-only">Betta Company</span>
          <Letters t="BETTA" d={1.1} cls="text-[clamp(3.4rem,min(17vw,19vh),11rem)] font-black text-white" />
          <Letters t="COMPANY" d={1.4} cls="text-[clamp(2.7rem,min(13.5vw,14.5vh),9rem)] font-black text-transparent [-webkit-text-stroke:2px_var(--color-accent)]" /></h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: .7 }} className="max-w-md text-base text-neutral-300 md:text-lg">Una marca con identidad propia. Líquidos y desechables para adultos, con atención directa por WhatsApp.</motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.05, duration: .7 }} className="flex flex-wrap justify-center gap-3">
          <a href="#catalogo" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-black transition hover:brightness-110">Ver catálogo <ArrowRight size={16} /></a>
          <a href="#nosotros" className="inline-flex min-h-12 items-center rounded-full border border-white/25 bg-black/40 px-7 py-3 backdrop-blur transition hover:border-accent">Conocer la empresa</a></motion.div>
        <motion.dl initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: .7 }} className="mt-2 grid w-full max-w-lg grid-cols-3 gap-2 text-center">
          {[[String(PRODUCTS.length), "productos"], ["4", "marcas"], ["18+", "solo adultos"]].map(([n, l]) => (
            <div key={l} className="rounded-2xl border border-white/10 bg-black/50 px-2 py-3 backdrop-blur"><dt className="text-xs text-neutral-400">{l}</dt><dd className="text-2xl font-extrabold text-accent">{n}</dd></div>))}</motion.dl>
        <p className="text-xs text-neutral-500">Productos con nicotina. Venta exclusiva a mayores de 18 años.</p>
      </motion.div>
    </section>);
}
