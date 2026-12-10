const URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const configured = Boolean(URL && KEY);
export async function sendRequest(row: Record<string, string | undefined>) {
  if (!URL || !KEY) throw new Error("El formulario aún no está configurado. Escríbenos por WhatsApp.");
  let last = 0; try { last = Number(localStorage.getItem("lastSend") ?? 0); } catch {}
  if (Date.now() - last < 60_000) throw new Error("Espera un minuto antes de enviar otra solicitud.");
  const r = await fetch(`${URL}/rest/v1/contact_requests`, {
    method: "POST", headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(row),
  });
  if (!r.ok) throw new Error((await r.text()).includes("rate_limited") ? "Demasiadas solicitudes con este correo. Intenta más tarde." : "No pudimos enviar tu solicitud. Intenta de nuevo.");
  try { localStorage.setItem("lastSend", String(Date.now())); } catch {}
}
