/* ============================================================
   EDITA TU TIENDA AQUÍ. No necesitas modificar app.js.
   Los precios, nombres y descripciones son ejemplos.
   Las ilustraciones SVG se pueden sustituir por tus fotos PNG.
   ============================================================ */
window.STORE = {
  name: 'Pendiente',
  tagline: 'Relojes & piezas de oro',
  // Un solo número para toda la tienda. Código de país + número,
  // únicamente dígitos. Ejemplo de formato para México: 52XXXXXXXXXX.
  // Vacío = muestra «Contacto próximamente», sin enviar mensajes.
  phone: '',
  currency: 'MXN',
  locale: 'es-MX',
  pricesAreExamples: true,
};

// Sustituye las fichas de muestra por piezas reales con foto, precio y descripción.
window.PRODUCTS = [
  { id: 'muestra-santos', name: 'Cartier Santos', category: 'relojes', model: 'Santos', preview: true, image: 'assets/stock-referencia-santos.jpg' },
  { id: 'muestra-tank', name: 'Cartier Tank', category: 'relojes', model: 'Tank', preview: true, image: 'assets/stock-referencia-tank.jpg' },
  { id: 'muestra-100', name: 'Cartier 100', category: 'relojes', model: '100', preview: true, image: 'assets/stock-referencia-100.jpg' },
  {
    id: 'centenario-01', name: 'Centenario · 50 pesos', price: 85000,
    category: 'centenarios', model: 'Centenario', color: 'Dorado', strap: '',
    image: 'assets/centenario.svg', illustration: true,
    description: 'Moneda mexicana de 50 pesos, conocida como Centenario, con 37.5 gramos de oro puro. Descripción de ejemplo: añade el año, la condición y los detalles de la pieza que ofreces.',
  },
];

// Galería informativa. Estas piezas quedan fuera del catálogo y de WhatsApp.
window.CUSTOMIZED_WATCHES = [
  { name: 'Santos 01 · Verde', image: 'assets/santos-cuero-verde.png' },
  { name: 'Santos 02 · Azul', image: 'assets/santos-cuero-azul.png' },
  { name: 'Santos 03 · Naranja', image: 'assets/santos-cuero-naranja.png' },
  { name: 'Santos 04 · Azul / Plata', image: 'assets/santos-acero-cara-azul.png' },
  { name: 'Santos 05 · Negro', image: 'assets/santos-cuero-negro.png' },
  { name: 'Santos 06 · Verde / Plata', image: 'assets/santos-acero-cara-verde.png' },
  { name: 'Santos 07 · Rosa', image: 'assets/santos-cuero-rosa.png' },
  { name: 'Santos 08 · Negro / Plata', image: 'assets/santos-acero-cara-negra.png' },
  { name: 'Santos 09 · Total negro', image: 'assets/santos-acero-negro.png' },
];
