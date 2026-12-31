/* ============================================================
   EDITA TU TIENDA AQUÍ. No necesitas modificar app.js.
   Los precios, nombres y descripciones son ejemplos.
   Las ilustraciones SVG se pueden sustituir por tus fotos PNG.
   ============================================================ */
window.STORE = {
  name: 'puto el que lo lea ',
  tagline: 'Relojes & piezas de oro',
  // Un solo número para toda la tienda. Código de país + número,
  // únicamente dígitos. Ejemplo de formato para México: 52XXXXXXXXXX.
  // Vacío = muestra «Contacto próximamente», sin enviar mensajes.
  phone: '',
  currency: 'MXN',
  locale: 'es-MX',
  pricesAreExamples: true,
};

// Fotos de stock. Los precios aún son ejemplos; edítalos cuando tengas los importes definitivos.
window.PRODUCTS = [
  {
    id: 'santos-grande-blanco', name: 'Santos de Cartier · Grande blanco', price: 129000,
    category: 'relojes', model: 'Santos de Cartier', size: 'Grande', color: 'Blanco', strap: 'Brazalete',
    image: 'assets/stock-santos-grande-blanco.png', featuredTheme: 'light',
    description: 'Carátula blanca con números romanos y brazalete de acabado plateado.',
  },
  {
    id: 'santos-grande-negro', name: 'Santos de Cartier · Grande negro', price: 132000,
    category: 'relojes', model: 'Santos de Cartier', size: 'Grande', color: 'Negro', strap: 'Brazalete',
    image: 'assets/stock-santos-grande-negro.png', featuredTheme: 'dark',
    description: 'Carátula negra y brazalete de acabado plateado.',
  },
  {
    id: 'santos-grande-azul', name: 'Santos de Cartier · Grande azul', price: 131500,
    category: 'relojes', model: 'Santos de Cartier', size: 'Grande', color: 'Azul', strap: 'Brazalete',
    image: 'assets/stock-santos-grande-azul.png', description: 'Carátula azul y brazalete de acabado plateado.',
  },
  {
    id: 'santos-grande-verde', name: 'Santos de Cartier · Grande verde', price: 133500,
    category: 'relojes', model: 'Santos de Cartier', size: 'Grande', color: 'Verde', strap: 'Brazalete',
    image: 'assets/stock-santos-grande-verde.png', description: 'Carátula verde y brazalete de acabado plateado.',
  },
  {
    id: 'santos-mediano-blanco', name: 'Santos de Cartier · Mediano blanco', price: 117500,
    category: 'relojes', model: 'Santos de Cartier', size: 'Mediano', color: 'Blanco', strap: 'Brazalete',
    image: 'assets/stock-santos-mediano-blanco.png', description: 'Carátula blanca y brazalete de acabado plateado.',
  },
  {
    id: 'santos-mediano-azul', name: 'Santos de Cartier · Mediano azul', price: 119000,
    category: 'relojes', model: 'Santos de Cartier', size: 'Mediano', color: 'Azul', strap: 'Brazalete',
    image: 'assets/stock-santos-mediano-azul.png', description: 'Carátula azul y brazalete de acabado plateado.',
  },
  {
    id: 'santos-mediano-verde', name: 'Santos de Cartier · Mediano verde', price: 120500,
    category: 'relojes', model: 'Santos de Cartier', size: 'Mediano', color: 'Verde', strap: 'Brazalete',
    image: 'assets/stock-santos-mediano-verde.png', description: 'Carátula verde y brazalete de acabado plateado.',
  },
  {
    id: 'santos-chico', name: 'Santos de Cartier · Chico', price: 105000,
    category: 'relojes', model: 'Santos de Cartier', size: 'Chico', color: 'Blanco', strap: 'Brazalete',
    image: 'assets/stock-santos-chico.png', description: 'Carátula clara con números romanos y brazalete de acabado plateado.',
  },
  {
    id: 'panthere-mini', name: 'Panthère de Cartier · Mini', price: 91500,
    category: 'relojes', model: 'Panthère de Cartier', size: 'Mini', color: 'Blanco', strap: 'Brazalete',
    image: 'assets/stock-panthere-mini.png', description: 'Caja de tamaño mini con carátula clara y brazalete de eslabones.',
  },
  {
    id: 'panthere-chico', name: 'Panthère de Cartier · Chico', price: 104500,
    category: 'relojes', model: 'Panthère de Cartier', size: 'Chico', color: 'Blanco', strap: 'Brazalete',
    image: 'assets/stock-panthere-chico.png', description: 'Carátula clara y brazalete de eslabones de acabado plateado.',
  },
  {
    id: 'panthere-grande', name: 'Panthère de Cartier · Grande', price: 120000,
    category: 'relojes', model: 'Panthère de Cartier', size: 'Grande', color: 'Blanco', strap: 'Brazalete',
    image: 'assets/stock-panthere-grande.png', description: 'Caja de tamaño grande, carátula clara y brazalete de eslabones.',
  },
  {
    id: 'tank-must-chico-piel', name: 'Tank Must de Cartier · Chico / Piel', price: 74000,
    category: 'relojes', model: 'Tank Must de Cartier', size: 'Chico', color: 'Blanco', strap: 'Piel',
    image: 'assets/stock-tank-must-chico-piel.png', description: 'Carátula clara con números romanos y correa negra.',
  },
  {
    id: 'tank-must-chico-brazalete', name: 'Tank Must de Cartier · Chico / Brazalete', price: 81500,
    category: 'relojes', model: 'Tank Must de Cartier', size: 'Chico', color: 'Blanco', strap: 'Brazalete',
    image: 'assets/stock-tank-must-chico-brazalete.png', description: 'Caja rectangular, carátula clara y brazalete de eslabones.',
  },
  {
    id: 'tank-must-grande-piel', name: 'Tank Must de Cartier · Grande / Piel', price: 83000,
    category: 'relojes', model: 'Tank Must de Cartier', size: 'Grande', color: 'Blanco', strap: 'Piel',
    image: 'assets/stock-tank-must-grande-piel.png', description: 'Carátula clara con números romanos y correa negra.',
  },
  {
    id: 'tank-must-grande-brazalete', name: 'Tank Must de Cartier · Grande / Brazalete', price: 89500,
    category: 'relojes', model: 'Tank Must de Cartier', size: 'Grande', color: 'Blanco', strap: 'Brazalete',
    image: 'assets/stock-tank-must-grande-brazalete.png', description: 'Caja rectangular, carátula clara y brazalete de acabado plateado.',
  },
  {
    id: 'tank-must-xl', name: 'Tank Must de Cartier · XL', price: 109000,
    category: 'relojes', model: 'Tank Must de Cartier', size: 'XL', color: 'Blanco', strap: 'Piel',
    image: 'assets/stock-tank-must-xl.png', description: 'Caja rectangular en tamaño XL, carátula clara y correa negra.',
  },
  {
    id: 'tank-must-solarbeat-grande', name: 'Tank Must SolarBeat · Grande', price: 97000,
    category: 'relojes', model: 'Tank Must SolarBeat', size: 'Grande', color: 'Blanco', strap: 'Brazalete',
    image: 'assets/stock-tank-must-solarbeat-grande.png', description: 'Carátula clara con números romanos y brazalete de acabado plateado.',
  },
  {
    id: 'centenario-01', name: 'Centenario · 50 pesos', price: 85000,
    category: 'centenarios', model: 'Centenario', color: 'Dorado', strap: '',
    image: 'assets/centenario-1947-referencia.webp', referenceImage: true, coinPair: true,
    imageAlt: 'Centenario de 1947 de referencia, con la Victoria Alada y el águila',
    imageCredit: {
      author: 'sirqitous (Eric Golub)', source: 'https://meltvalue.com/mx/precio-del-centenario',
      license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/deed.es',
      changes: 'Recorte y fondo ocultado',
    },
    description: 'Moneda mexicana de 50 pesos, conocida como Centenario, con 37.5 gramos de oro puro. Descripción de ejemplo: añade el año, la condición y los detalles de la pieza que ofreces.',
  },
];

// Galería informativa. Estas piezas quedan fuera del catálogo y de WhatsApp.
window.CUSTOMIZED_WATCHES = [
  { name: 'Santos 01 · Verde', model: 'Santos de Cartier', image: 'assets/santos-cuero-verde.png' },
  { name: 'Santos 02 · Azul', model: 'Santos de Cartier', image: 'assets/santos-cuero-azul.png' },
  { name: 'Santos 03 · Naranja', model: 'Santos de Cartier', image: 'assets/santos-cuero-naranja.png' },
  { name: 'Santos 04 · Azul / Plata', model: 'Santos de Cartier', image: 'assets/santos-acero-cara-azul.png' },
  { name: 'Santos 05 · Negro', model: 'Santos de Cartier', image: 'assets/santos-cuero-negro.png' },
  { name: 'Santos 06 · Verde / Plata', model: 'Santos de Cartier', image: 'assets/santos-acero-cara-verde.png' },
  { name: 'Santos 07 · Rosa', model: 'Santos de Cartier', image: 'assets/santos-cuero-rosa.png' },
  { name: 'Santos 08 · Negro / Plata', model: 'Santos de Cartier', image: 'assets/santos-acero-cara-negra.png' },
  { name: 'Santos 09 · Total negro', model: 'Santos de Cartier', image: 'assets/santos-acero-negro.png' },
];
