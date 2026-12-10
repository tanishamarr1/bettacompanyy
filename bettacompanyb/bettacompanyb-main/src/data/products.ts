export type Product = { brand: string; name: string; price: number; was: number; type: "Desechable" | "Líquido"; image: string; soldOut: boolean };
// Precios en RD$ (propuesta: USD a ~RD$62, redondeado a 50). Ajusta a tus precios reales.
// Imágenes en /public/products (WebP 720px), una por producto.
export const PRODUCTS: Product[] = [
  {"brand": "Nota 75", "name": "Desechable 20K puff El Señor de los Cielos", "price": 1250, "was": 1550, "type": "Desechable", "image": "products/nota_75_20k_el_se_or_de_los_cielos.webp", "soldOut": false},
  {"brand": "Nota 75", "name": "Desechable 20K puff Bubaloo Xtremo Ice", "price": 1250, "was": 1550, "type": "Desechable", "image": "products/nota_75_20k_bubaloo_xtremo_ice.webp", "soldOut": false},
  {"brand": "Nota 75", "name": "Desechable 20K puff Cool Grape Ice", "price": 1250, "was": 1550, "type": "Desechable", "image": "products/nota_75_20k_cool_grape_ice.webp", "soldOut": false},
  {"brand": "Nota 75", "name": "Desechable 20K puff Cool Mint", "price": 1250, "was": 1550, "type": "Desechable", "image": "products/nota_75_20k_cool_mint.webp", "soldOut": false},
  {"brand": "Betta Ice", "name": "Papito 80mg 30ml", "price": 550, "was": 950, "type": "Líquido", "image": "products/betta_ice_papito_80mg_30ml.webp", "soldOut": false},
  {"brand": "Betta Ice", "name": "La Popy 80mg 30ml", "price": 550, "was": 950, "type": "Líquido", "image": "products/betta_ice_la_popy_80mg_30ml.webp", "soldOut": false},
  {"brand": "Betta Ice", "name": "Uva Frío 80mg 30ml", "price": 550, "was": 950, "type": "Líquido", "image": "products/betta_ice_uva_fr_o_80mg_30ml.webp", "soldOut": false},
  {"brand": "Nota 75", "name": "La 42 80mg 30ml", "price": 550, "was": 950, "type": "Líquido", "image": "products/nota_75_la_42_80mg_30ml.webp", "soldOut": false},
  {"brand": "Nota 75", "name": "Singapur 80mg 30ml", "price": 550, "was": 950, "type": "Líquido", "image": "products/nota_75_singapur_80mg_30ml.webp", "soldOut": false},
  {"brand": "Nota 75", "name": "Pablo Escobar 80mg 30ml", "price": 550, "was": 950, "type": "Líquido", "image": "products/nota_75_pablo_escobar_80mg_30ml.webp", "soldOut": false},
  {"brand": "Brutal", "name": "Mango Chinola 3mg 120ml", "price": 750, "was": 1000, "type": "Líquido", "image": "products/brutal_mango_chinola_3mg_120ml.webp", "soldOut": false},
  {"brand": "Brutal", "name": "Apple & Pear 3mg 120ml", "price": 750, "was": 1000, "type": "Líquido", "image": "products/brutal_apple_pear_3mg_120ml.webp", "soldOut": false},
  {"brand": "Brutal", "name": "Sour Strawberry Bubblegum 3mg 120ml", "price": 750, "was": 1000, "type": "Líquido", "image": "products/brutal_sour_strawberry_bubblegum_3mg_120ml.webp", "soldOut": true}
].map((p) => ({ ...p, image: import.meta.env.BASE_URL + p.image })) as Product[];
export const key = (p: Product) => p.brand + " " + p.name;
