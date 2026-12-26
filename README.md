# TuCarretillero

Web de ejemplo de 404studios para centros de formación que dan cursos en varias sedes. No es la web de ninguna empresa: los cursos, los precios, las sedes y los datos de contacto son de muestra.

**Demo:** https://tucarretillero.vercel.app · **Ficha:** https://www.404studios.es/casos-de-exito/tu-carretillero

## Qué enseña

- La web es una estantería: en la portada, una carretilla sube el precio a su balda (sola, o con la palanca), y en el catálogo cada larguero lleva el nombre y el precio de un curso.
- Catálogo en dos pestañas, «Cursos» y «Equipos y packs», con filtros por sede y por modalidad. Los filtros van en la dirección, así que se puede enlazar una sede: `/cursos?sede=Getafe`.
- Ficha de cada curso con precio, duración, qué incluye y qué certificado da.
- El día del curso, hora a hora: cada parte suma una caja al palé.
- Sedes con su dirección, sus cursos y un botón para pedir información.
- Contacto por WhatsApp o teléfono con el mensaje ya escrito según el curso o la sede.

## Stack

Vite, React 18, TypeScript estricto, Tailwind CSS y React Router. Sin servidor.

## Cómo ejecutarlo

```bash
npm install
npm run dev      # desarrollo
npm run build    # tipos + build en dist/
npm test         # filtros del catálogo
npm run lint
```

## Adaptarla a un cliente

1. `src/lib/demo.ts`: `IS_DEMO = false`. Desaparece el aviso y los enlaces de contacto funcionan.
2. `src/data/`: contacto, sedes y cursos. La foto de cada curso va en `public/images/cursos/<slug>.webp`. Si cambia el precio de la portada, está en `src/components/home/Hero.tsx`.
3. `index.html`: quitar `noindex` y poner el dominio en `og:image`. Cambiar `public/favicon.svg`.
4. Cambiar los textos de `src/components/home/` y `src/data/home.ts` y el de `src/pages/Notice.tsx` por el aviso legal y la política de privacidad del cliente.

## Letras

Alfa Slab One para titulares y precios, Geist para el texto. Las dos son libres (SIL OFL) y su licencia está en `public/fonts/`.
