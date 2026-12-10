import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { commercialSchema, contactSchema, type CommercialData } from "../lib/schemas";
import { sendRequest } from "../lib/api";
import { cn } from "../lib/utils";

const input = "w-full rounded-xl border border-white/15 bg-neutral-950 px-4 py-3 aria-[invalid=true]:border-red-500";
function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="grid gap-1.5 text-sm">{label}{children}{error && <span role="alert" className="text-xs text-red-400">{error}</span>}</label>;
}

function RequestForm({ commercial }: { commercial: boolean }) {
  const started = useRef(Date.now());
  const [state, setState] = useState<"idle" | "ok" | "err">("idle"); const [msg, setMsg] = useState("");
  const f = useForm<CommercialData>({ resolver: zodResolver(commercial ? commercialSchema : contactSchema) as never, defaultValues: { website: "" } });
  const e = f.formState.errors;
  const submit = f.handleSubmit(async (d) => {
    setState("idle");
    if (Date.now() - started.current < 3000) { setMsg("Envío demasiado rápido. Intenta de nuevo."); return setState("err"); }
    try {
      await sendRequest({ kind: commercial ? "comercial" : "contacto", name: d.name, email: d.email, phone: d.phone || undefined, subject: d.subject, message: d.message,
        business: commercial ? d.business : undefined, city: commercial ? d.city : undefined, query_type: commercial ? d.queryType : undefined });
      setState("ok"); f.reset();
    } catch (x) { setMsg(x instanceof Error ? x.message : "Error inesperado."); setState("err"); }
  });
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <input {...f.register("website")} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      {commercial && <><Field label="Nombre del establecimiento" error={e.business?.message}><input className={input} aria-invalid={!!e.business} {...f.register("business")} /></Field>
        <Field label="Ciudad" error={e.city?.message}><input className={input} aria-invalid={!!e.city} {...f.register("city")} /></Field>
        <Field label="Tipo de consulta" error={e.queryType?.message}><select className={input} {...f.register("queryType")}><option value="">Selecciona</option><option>Compra al por mayor</option><option>Distribución</option><option>Otra consulta</option></select></Field></>}
      <Field label={commercial ? "Nombre del responsable" : "Nombre"} error={e.name?.message}><input className={input} autoComplete="name" aria-invalid={!!e.name} {...f.register("name")} /></Field>
      <Field label="Correo electrónico" error={e.email?.message}><input type="email" className={input} autoComplete="email" aria-invalid={!!e.email} {...f.register("email")} /></Field>
      <Field label={commercial ? "Teléfono" : "Teléfono (opcional)"} error={e.phone?.message}><input type="tel" className={input} autoComplete="tel" aria-invalid={!!e.phone} {...f.register("phone")} /></Field>
      <Field label="Asunto" error={e.subject?.message}><input className={input} aria-invalid={!!e.subject} {...f.register("subject")} /></Field>
      <Field label="Mensaje" error={e.message?.message}><textarea rows={4} className={input} aria-invalid={!!e.message} {...f.register("message")} /></Field>
      {commercial && <label className="flex items-start gap-3 text-sm text-neutral-300"><input type="checkbox" className="mt-1" {...f.register("licensed")} />Confirmo que represento a un establecimiento autorizado para comercializar estos productos.</label>}
      {commercial && e.licensed && <span role="alert" className="text-xs text-red-400">{e.licensed.message}</span>}
      <button disabled={f.formState.isSubmitting} className="flex items-center justify-center gap-2 rounded-full bg-accent py-3 font-bold text-black disabled:opacity-60">{f.formState.isSubmitting && <Loader2 className="animate-spin" size={16} />}Enviar solicitud</button>
      <div aria-live="polite">{state === "ok" && <p className="flex items-center gap-2 text-accent"><CheckCircle2 size={16} />Solicitud enviada. Te contactaremos pronto.</p>}
        {state === "err" && <p className="flex items-center gap-2 text-red-400"><AlertCircle size={16} />{msg}</p>}</div>
    </form>);
}

export function Contact() {
  const [tab, setTab] = useState<"contacto" | "comercial">("contacto");
  return (
    <section id="contacto" className="mx-auto max-w-2xl px-5 py-20"><div id="comercial" />
      <h2 className="mb-2 text-3xl font-bold">Contacto</h2>
      <p className="mb-6 text-neutral-400">Escríbenos una consulta o solicita contacto como comercio o mayorista. La atención comercial queda sujeta a los requisitos legales aplicables.</p>
      <div className="mb-6 flex gap-2" role="tablist">{(["contacto", "comercial"] as const).map((t) => (
        <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn("rounded-full border px-5 py-2 text-sm", tab === t ? "border-white bg-white text-black" : "border-white/15 text-neutral-400")}>{t === "contacto" ? "Consulta general" : "Comercios y mayoristas"}</button>))}</div>
      <RequestForm key={tab} commercial={tab === "comercial"} />
    </section>);
}
