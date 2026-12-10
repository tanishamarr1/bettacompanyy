import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LOGO } from "../lib/utils";

export function Loader({ show }: { show: boolean }) {
  return (<AnimatePresence>{show && (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: .5 }} className="fixed inset-0 z-50 grid place-content-center justify-items-center gap-6 bg-black">
      <motion.img src={LOGO} alt="Betta Company" width={140} height={140} className="rounded-full" initial={{ scale: .85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: .7 }} />
      <motion.span className="h-0.5 w-36 origin-left bg-accent" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1 }} />
    </motion.div>)}</AnimatePresence>);
}

const ageOf = (d: string) => { const b = new Date(d), n = new Date(); let a = n.getFullYear() - b.getFullYear(); if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--; return a; };

export function AgeGate({ ok }: { ok: () => void }) {
  const [d, setD] = useState(""); const [err, setErr] = useState("");
  useEffect(() => { document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = ""; }; }, []);
  const go = () => { if (!d || isNaN(+new Date(d))) return setErr("Ingresa tu fecha de nacimiento."); ageOf(d) >= 18 ? ok() : setErr("Este sitio es solo para mayores de 18 años."); };
  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black/95 p-6 backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="age-t">
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="grid w-full max-w-sm justify-items-center gap-4 text-center">
        <img src={LOGO} alt="" width={88} height={88} className="rounded-full" />
        <h2 id="age-t" className="text-2xl font-bold">Solo para mayores de 18 años</h2>
        <p className="text-sm text-neutral-400">Estos productos contienen nicotina. Ingresa tu fecha de nacimiento para continuar.</p>
        <label className="grid w-full gap-1 text-left text-sm">Fecha de nacimiento
          <input type="date" autoFocus value={d} onChange={(e) => { setD(e.target.value); setErr(""); }} className="rounded-xl border border-white/15 bg-neutral-950 px-4 py-3" aria-describedby="age-e" /></label>
        <p id="age-e" role="alert" className="min-h-5 text-sm text-red-400">{err}</p>
        <button onClick={go} className="w-full rounded-full bg-accent px-6 py-3 font-bold text-black">Entrar</button>
        <p className="text-xs text-neutral-500">Esta confirmación es un aviso de acceso y no verifica identidad.</p>
      </motion.div>
    </div>);
}
