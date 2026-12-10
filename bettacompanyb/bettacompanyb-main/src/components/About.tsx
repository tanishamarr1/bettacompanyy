import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Compass, Target, Telescope } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { cn } from "../lib/utils";

const CHAPTERS = [
  ["01", "El origen", "BETTA COMPANY nace de una visión: construir una marca con identidad propia, una imagen diferenciada y una propuesta comercial enfocada en la calidad, la innovación y la evolución constante."],
  ["02", "Más que productos", "Desde sus inicios, la idea fue desarrollar una empresa que fuera más allá de ofrecer productos: crear una experiencia de marca reconocible, moderna y profesional, capaz de conectar con sus clientes a través de una atención cercana y una identidad visual auténtica."],
  ["03", "El camino", "Con el paso del tiempo, BETTA COMPANY ha apostado por fortalecer su presencia, ampliar su catálogo y desarrollar nuevos canales de comunicación, manteniendo siempre el compromiso con la organización, la transparencia y el servicio."],
  ["04", "Hoy", "Hoy, BETTA COMPANY representa una visión de crecimiento, evolución y diferenciación. Una marca que mira hacia el futuro, que busca innovar constantemente y que trabaja para construir relaciones comerciales basadas en la confianza."],
];
const VALUES = ["Identidad", "Profesionalismo", "Transparencia", "Responsabilidad", "Innovación", "Compromiso"];

function Word({ w, p, a, b }: { w: string; p: MotionValue<number>; a: number; b: number }) {
  const opacity = useTransform(p, [a, b], [0.16, 1]);
  return <motion.span style={{ opacity }} className="mr-[.28em] inline-block">{w}</motion.span>;
}
function Chapter({ n, label, text }: { n: string; label: string; text: string }) {
  const ref = useRef<HTMLDivElement>(null); const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const words = text.split(" ");
  return (
    <div ref={ref} className="relative py-8 md:py-14">
      <span aria-hidden="true" className="pointer-events-none absolute -top-2 right-0 select-none text-[8rem] font-black leading-none text-white/[.045] md:text-[12rem]">{n}</span>
      <p className="relative mb-3 text-sm font-semibold text-accent">{n} · {label}</p>
      <p className="relative text-[1.65rem] font-semibold leading-snug md:text-4xl">
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">{words.map((w, i) => still ? <span key={i} className="mr-[.28em] inline-block">{w}</span>
          : <Word key={i} w={w} p={scrollYProgress} a={(i / words.length) * 0.9} b={(i / words.length) * 0.9 + 0.1} />)}</span>
      </p>
    </div>);
}

function Glow({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .6 }}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`); }}
      className={cn("group relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 p-7 transition-colors hover:border-accent/40 md:p-9", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(340px_circle_at_var(--x,50%)_var(--y,0%),rgba(57,255,106,.14),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative">{children}</div>
    </motion.div>);
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null); const seen = useInView(ref, { once: true }); const [n, setN] = useState(0);
  useEffect(() => { if (!seen) return; const c = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: (x) => setN(Math.round(x)) }); return () => c.stop(); }, [seen, to]);
  return <span ref={ref}>{n}</span>;
}

export function About() {
  const story = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: story, offset: ["start 0.6", "end 0.6"] });
  const STATS: [React.ReactNode, string][] = [[<Count to={PRODUCTS.length} />, "productos en catálogo"], [<Count to={4} />, "marcas: Nota 75, Betta Ice, Brutal y Betta POD"], ["WhatsApp", "atención directa de pedidos y consultas"], ["18+", "venta exclusiva a mayores de edad"]];
  return (
    <section id="nosotros" className="relative overflow-x-clip">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div ref={story} className="grid gap-6 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.5fr)] md:gap-16">
          <div className="md:sticky md:top-28 md:self-start">
            <p className="mb-3 text-sm font-semibold text-accent">Betta Company</p>
            <h2 className="text-5xl font-black leading-[.95] tracking-tight md:text-7xl">Nuestra<br />historia</h2>
            <div aria-hidden="true" className="mt-8 hidden h-44 w-0.5 bg-white/10 md:block"><motion.div style={{ scaleY: scrollYProgress }} className="h-full origin-top bg-accent" /></div>
          </div>
          <div>{CHAPTERS.map(([n, l, t]) => <Chapter key={n} n={n} label={l} text={t} />)}</div>
        </div>

        <div className="mt-24 grid gap-4 md:grid-cols-3">
          <Glow className="md:col-span-2"><Compass className="mb-6 text-accent" size={30} /><h3 className="mb-3 text-sm font-semibold text-accent">Nuestra filosofía</h3>
            <p className="text-2xl font-semibold leading-snug md:text-4xl">Creemos que una marca se construye con identidad, consistencia y dedicación. Cada detalle importa: desde la presentación hasta la experiencia que ofrecemos.</p></Glow>
          <Glow><Target className="mb-6 text-accent" size={30} /><h3 className="mb-3 text-sm font-semibold text-accent">Nuestra misión</h3>
            <p className="text-lg leading-7 text-neutral-200">Desarrollar una experiencia comercial moderna y profesional, ofreciendo información clara, atención de calidad y una identidad que nos distinga.</p></Glow>
          <Glow><Telescope className="mb-6 text-accent" size={30} /><h3 className="mb-3 text-sm font-semibold text-accent">Nuestra visión</h3>
            <p className="text-lg leading-7 text-neutral-200">Consolidarnos como una marca reconocida por su identidad, profesionalismo y evolución constante.</p></Glow>
          <Glow className="md:col-span-2"><h3 className="mb-5 text-sm font-semibold text-accent">Nuestros valores</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">{VALUES.map((v, i) => (
              <li key={v} className="border-t border-white/10 pt-3"><span className="text-xs text-neutral-500">0{i + 1}</span><b className="block text-xl font-bold transition-colors hover:text-accent md:text-2xl">{v}</b></li>))}</ul></Glow>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">{STATS.map(([n, l], i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="rounded-3xl border border-white/10 bg-neutral-950 p-6">
            <dd className={cn("font-black text-accent", typeof n === "string" ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl")}>{n}</dd><dt className="mt-2 text-sm text-neutral-400">{l}</dt></motion.div>))}</dl>
      </div>
    </section>);
}
