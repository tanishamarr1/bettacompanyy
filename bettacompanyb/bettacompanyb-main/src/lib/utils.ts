export const cn = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
export const money = (n: number) => "RD$" + n.toLocaleString("en-US");
export const WHATSAPP = import.meta.env.VITE_WHATSAPP ?? "18090000000";
export const wa = (t: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
export const LOGO = import.meta.env.BASE_URL + "logo.png";
