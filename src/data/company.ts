/** Datos de contacto y sedes de muestra. Un solo sitio: al adaptar la web, se cambian aquí. */
export const company = {
  name: "TuCarretillero",
  phone: "600 000 000",
  phoneHref: "tel:+34600000000",
  hours: "Lunes a viernes, de 9:00 a 19:00",
};

export const sites = [
  { name: "Fuenlabrada", address: "Calle Ejemplo, 12, Fuenlabrada (Madrid)" },
  { name: "Getafe", address: "Avenida de Ejemplo, 3, Getafe (Madrid)" },
  { name: "Torrejón", address: "Calle Ejemplo, 45, Torrejón de Ardoz (Madrid)" },
  { name: "Toledo", address: "Camino de Ejemplo, 8, Toledo" },
] as const;

export type Site = (typeof sites)[number]["name"];

export const whatsapp = (text: string) => `https://wa.me/34600000000?text=${encodeURIComponent(text)}`;
