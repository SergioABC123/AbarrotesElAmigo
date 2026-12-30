/* Comportamiento del catálogo. Datos y contacto: edita data.js. */
(() => {
  'use strict';
  const store = window.STORE;
  const products = window.PRODUCTS;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const fields = { search: $('#search'), color: $('#color'), strap: $('#strap'), model: $('#model'), size: $('#size'), sort: $('#sort') };
  const stock = products.filter(product => product.category === 'relojes');
  const saleStock = stock.filter(product => !product.preview);
  let currentFeatured;
  const state = { category: 'relojes' };
  const grid = $('#product-grid');
  const normalize = (text) => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const money = (price) => new Intl.NumberFormat(store.locale, { style: 'currency', currency: store.currency, maximumFractionDigits: 0 }).format(price);
  const hasPrice = (product) => Number.isFinite(product.price);
  // No se introduce HTML procedente de nombres o descripciones editables.
  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }
  function priceNode(price) {
    const fragment = document.createDocumentFragment();
    fragment.append(document.createTextNode(money(price)), node('small', '', store.currency));
    return fragment;
  }
  function imageFallback(image) {
    image.addEventListener('error', () => {
      image.classList.remove('coin-reference-image');
      image.src = 'assets/image-placeholder.svg';
      image.alt = 'Imagen no disponible de esta pieza';
    }, { once: true });
  }
  function imageAlt(product) {
    if (product.imageAlt) return product.imageAlt;
    if (product.preview) return `Imagen genérica de referencia para ${product.name}`;
    return `${product.illustration ? 'Ilustración provisional' : 'Fotografía'} de ${product.name}`;
  }
  function imageCaption(product) {
    if (!product.image) return '';
    if (product.preview || product.referenceImage) return 'IMAGEN DE REFERENCIA';
    return product.illustration ? 'VISTA ILUSTRATIVA' : '';
  }
  function setImageCredit(element, credit) {
    element.replaceChildren();
    element.hidden = !credit;
    if (!credit) return;
    const author = node('a', '', credit.author);
    author.href = credit.source;
    const license = node('a', '', credit.license);
    license.href = credit.licenseUrl;
    element.append('Foto de referencia: ', author, ' · ', license, ' · ', credit.changes);
  }
  function phone() { return String(store.phone || '').replace(/\D/g, ''); }
  function whatsappLink(product) {
    const message = product ? `Hola, me interesa ${product.name} (referencia ${product.id}). ¿Me puedes dar más información?` : `Hola, me gustaría conocer más sobre la colección de ${store.name}.`;
    return `https://wa.me/${phone()}?text=${encodeURIComponent(message)}`;
  }
  function contactAction(product) {
    if (!phone()) {
      const button = node('button', 'button button-primary', 'Contacto próximamente');
      button.type = 'button';
      button.disabled = true;
      return button;
    }
    const link = node('a', 'button button-primary', product ? 'Consultar esta pieza' : 'Escribir por WhatsApp');
    link.href = whatsappLink(product);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(node('span', '', '↗'));
    return link;
  }
  function showDialog(dialog) {
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('dialog-open');
  }
  function detail(product) {
    const image = $('#detail-image');
    image.hidden = !product.image;
    image.classList.toggle('coin-reference-image', Boolean(product.coinPair));
    if (product.image) {
      image.src = product.image;
      image.alt = imageAlt(product);
    } else {
      image.removeAttribute('src');
      image.alt = '';
    }
    $('#detail-title').textContent = product.name;
    $('#detail-category').textContent = `${product.category === 'relojes' ? 'Stock' : 'Piezas de oro'} / ${product.model}`;
    $('#detail-price').replaceChildren(hasPrice(product) ? priceNode(product.price) : '');
    $('#detail-description').textContent = product.description || '';
    $('#detail-example').textContent = product.preview ? 'Ficha de muestra · Precio y datos de ejemplo' : 'Precio de ejemplo';
    $('#detail-example').hidden = !product.preview && (!store.pricesAreExamples || !hasPrice(product));
    const caption = imageCaption(product);
    $('#detail-image-caption').textContent = caption;
    $('#detail-image-caption').hidden = !caption;
    setImageCredit($('#detail-image-credit'), product.imageCredit);
    const specs = product.category === 'relojes'
      ? [['Modelo', product.model], ['Tamaño', product.size], ['Referencia', product.reference], ['Color', product.color], ['Correa', product.strap], ['Configuración', 'Original de fábrica']]
      : [['Pieza', 'Centenario mexicano'], ['Valor nominal', '50 pesos'], ['Oro puro', '37.5 gramos']];
    $('#detail-specs').replaceChildren(...specs.filter(([, value]) => value).map(([label, value]) => {
      const row = node('div');
      row.append(node('dt', '', label), node('dd', '', value));
      return row;
    }));
    $('#detail-contact').replaceChildren(...(product.preview ? [] : [contactAction(product)]));
    $('#detail-footnote').textContent = product.preview ? '' : 'Consulta las características y la disponibilidad de esta pieza antes de comprar.';
    showDialog($('#product-dialog'));
  }
  function productImage(product) {
    const img = node('img');
    img.src = product.image;
    img.alt = imageAlt(product);
    if (product.coinPair) img.classList.add('coin-reference-image');
    img.width = 500;
    img.height = 650;
    img.loading = 'lazy';
    img.decoding = 'async';
    imageFallback(img);
    return img;
  }
  function card(product) {
    const article = node('article', 'product-card');
    if (product.category === 'relojes') article.classList.add('stock-product-card');
    const button = node('button', 'product-button');
    button.type = 'button';
    const label = hasPrice(product)
      ? `${product.preview || store.pricesAreExamples ? 'Precio de ejemplo, ' : ''}${money(product.price)} ${store.currency}`
      : product.preview ? 'Ficha de muestra' : 'Precio a consultar';
    button.setAttribute('aria-label', `Ver ${product.name}, ${label}`);
    const picture = node('div', 'product-picture');
    picture.append(node('span', 'product-category', product.model));
    picture.append(product.image ? productImage(product) : node('span', 'stock-photo-pending', 'Foto pendiente'));
    const caption = imageCaption(product);
    if (caption) picture.append(node('span', 'image-caption', caption));
    const arrow = node('span', 'product-open-icon', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    picture.append(arrow);
    const info = node('div', 'product-info');
    const meta = product.category === 'relojes'
      ? [product.size, product.strap, product.color].filter(Boolean).join(' / ').toUpperCase() || 'CONFIGURACIÓN ORIGINAL'
      : 'MÉXICO / ORO';
    info.append(node('p', 'product-meta', meta), node('h3', 'product-title', product.name));
    const price = node('p', 'product-price');
    price.append(hasPrice(product) ? priceNode(product.price) : label);
    if (hasPrice(product) && (store.pricesAreExamples || product.preview)) {
      price.append(node('small', '', '· Ejemplo'));
    }
    info.append(price);
    button.append(picture, info);
    button.addEventListener('click', () => detail(product));
    article.append(button);
    return article;
  }
  function fillSelect(field, values, selected, compare = (a, b) => a.localeCompare(b, store.locale)) {
    // Conserva la primera opción («Todos…»).
    [...field.options].slice(1).forEach(option => option.remove());
    [...new Set(values.filter(Boolean))].sort(compare).forEach(value => field.add(new Option(value, value)));
    if ([...field.options].some(option => option.value === selected)) field.value = selected;
    else field.value = '';
  }
  function updateFilterOptions() {
    const group = products.filter(p => state.category === 'todos' || p.category === state.category);
    fillSelect(fields.color, group.map(p => p.color), fields.color.value);
    fillSelect(fields.strap, group.map(p => p.strap), fields.strap.value);
    fillSelect(fields.model, group.map(p => p.model), fields.model.value);
    const sizeOrder = ['Mini', 'Chico', 'Mediano', 'Grande', 'XL'];
    const sizeRank = (size) => sizeOrder.includes(size) ? sizeOrder.indexOf(size) : sizeOrder.length;
    fillSelect(fields.size, group.map(p => p.size), fields.size.value, (a, b) => sizeRank(a) - sizeRank(b) || a.localeCompare(b, store.locale));
    fields.strap.disabled = state.category === 'centenarios';
    fields.size.disabled = state.category === 'centenarios';
  }
  function render() {
    const query = normalize(fields.search.value);
    const filtered = products.filter(p =>
      (state.category === 'todos' || p.category === state.category) &&
      (!query || normalize([p.name, p.model, p.size, p.reference, p.color, p.strap, p.category, p.description].filter(Boolean).join(' ')).includes(query)) &&
      (!fields.color.value || p.color === fields.color.value) &&
      (!fields.strap.value || p.strap === fields.strap.value) &&
      (!fields.model.value || p.model === fields.model.value) &&
      (!fields.size.value || p.size === fields.size.value)
    );
    if (fields.sort.value !== 'featured') {
      const direction = fields.sort.value === 'price-asc' ? 1 : -1;
      const sortPrice = (product) => hasPrice(product) ? direction * product.price : Infinity;
      filtered.sort((a, b) => sortPrice(a) - sortPrice(b) || 0);
    }
    grid.replaceChildren(...filtered.map(card));
    $('#empty-state').hidden = filtered.length > 0;
    grid.hidden = filtered.length === 0;
    const samples = filtered.filter(product => product.preview).length;
    const count = filtered.length - samples;
    const pieces = `${count} ${count === 1 ? 'pieza encontrada' : 'piezas encontradas'}`;
    const previews = `${samples} ${samples === 1 ? 'ficha de muestra' : 'fichas de muestra'}`;
    $('#result-count').textContent = samples ? (count ? `${pieces} · ${previews}` : previews) : pieces;
    $('#reset-filters').hidden = !Object.values(fields).some(field => field.id === 'sort' ? field.value !== 'featured' : !!field.value);
  }
  function reset() {
    Object.values(fields).forEach(field => { field.value = field.id === 'sort' ? 'featured' : ''; });
    render();
  }
  function category(value) {
    state.category = value;
    const title = { relojes: 'Relojes en stock', centenarios: 'Centenarios de oro', todos: 'Stock y centenarios' };
    $('#catalog-title').replaceChildren(title[value], node('span', 'accent-dot', '.'));
    $('.catalog .section-description').hidden = value !== 'relojes';
    $$('.tab').forEach(tab => {
      const active = tab.dataset.category === value;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    // Al cambiar de categoría, la búsqueda y los filtros vuelven al inicio.
    reset();
    updateFilterOptions();
    render();
  }
  $('#filters').addEventListener('submit', event => event.preventDefault());
  Object.values(fields).forEach(field => field.addEventListener(field.id === 'search' ? 'input' : 'change', render));
  $$('.tab').forEach(tab => tab.addEventListener('click', () => category(tab.dataset.category)));
  $('#reset-filters').addEventListener('click', reset);
  $('#empty-reset').addEventListener('click', () => { category('todos'); fields.search.focus(); });
  $('#view-coins').addEventListener('click', () => { category('centenarios'); $('#coleccion').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); });

  const themeToggle = $('#theme-toggle');
  function applyTheme(theme, save = false) {
    document.documentElement.dataset.theme = theme;
    const dark = theme === 'dark';
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeToggle.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
    $('meta[name="theme-color"]').content = dark ? '#0b0b0c' : '#f8f7f3';
    renderHero(theme);
    if (save) { try { localStorage.setItem('pendiente-theme', theme); } catch (_) { /* También funciona sin almacenamiento. */ } }
  }
  themeToggle.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true));

  $$('dialog').forEach(dialog => {
    dialog.addEventListener('close', () => { if (!$('dialog[open]')) document.body.classList.remove('dialog-open'); });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });
  $$('[data-close]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.close).close()));
  $$('.contact-trigger').forEach(button => button.addEventListener('click', () => {
    const content = $('#contact-content');
    content.replaceChildren();
    if (phone()) {
      content.append(node('p', '', 'Cuéntanos qué pieza te interesa. Te ayudamos a conocer sus detalles y disponibilidad.'));
      const tel = node('a', 'contact-phone', `+${phone()}`);
      tel.href = `tel:+${phone()}`;
      content.append(tel, contactAction());
    } else {
      content.append(node('p', '', 'Nuestros canales de atención estarán disponibles próximamente. Mientras tanto, explora la colección y encuentra tu próxima pieza.'));
      const close = node('button', 'button button-primary', 'Seguir explorando');
      close.type = 'button';
      close.addEventListener('click', () => { $('#contact-dialog').close(); $('#coleccion').scrollIntoView(); });
      content.append(close);
    }
    showDialog($('#contact-dialog'));
  }));

  $$('[data-store-name]').forEach(element => element.replaceChildren(document.createTextNode(store.name), node('span', 'brand-dot', '.')));
  $$('[data-store-name-plain]').forEach(element => { element.textContent = store.name; });
  $$('[data-store-tagline]').forEach(element => { element.textContent = store.tagline; });
  document.title = `${store.name} · ${store.tagline}`;
  $$('.brand').forEach(element => { if (element.hasAttribute('aria-label')) element.setAttribute('aria-label', `${store.name}, inicio`); });
  $('#year').textContent = new Date().getFullYear();
  $('#example-note').hidden = !store.pricesAreExamples;
  $('#watch-count').textContent = String(saleStock.length).padStart(2, '0');
  $('#coin-count').textContent = String(products.filter(p => p.category === 'centenarios').length).padStart(2, '0');
  function renderHero(theme) {
    const featured = saleStock.find(product => product.featuredTheme === theme && product.image)
      || saleStock.find(product => product.featured && product.image)
      || saleStock.find(product => product.image);
    currentFeatured = featured;
    $('#stock-families').hidden = Boolean(featured) || !stock.length;
    $('#hero-image').hidden = !featured;
    $('#hero-product').hidden = !featured;
    $('#hero-edition').hidden = !featured;
    $('.hero-side-note').hidden = !featured;
    $('.hero-index').hidden = !featured;
    if (!featured) {
      $('.hero-arch .image-caption').hidden = true;
      return;
    }
    $('#hero-image').src = featured.image;
    $('#hero-image').alt = imageAlt(featured);
    $('.hero-arch .image-caption').hidden = !featured.illustration;
    $('#hero-edition').textContent = `LA COLECCIÓN / ${featured.model.toUpperCase()}`;
    $('#hero-product-name').textContent = featured.name;
    const position = String(saleStock.indexOf(featured) + 1).padStart(2, '0');
    $('.hero-index').textContent = `${position} / ${String(saleStock.length).padStart(2, '0')}`;
  }
  $('#hero-product').addEventListener('click', () => {
    if (currentFeatured) detail(currentFeatured);
  });
  const models = new Set(stock.map(product => product.model).filter(Boolean));
  for (const model of models) {
    const link = node('a', 'stock-family-link', model);
    link.href = '#coleccion';
    const arrow = node('span', '', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(arrow);
    link.addEventListener('click', () => {
      category('relojes');
      fields.model.value = model;
      render();
    });
    $('#stock-family-list').append(link);
  }
  $('#custom-grid').replaceChildren(...window.CUSTOMIZED_WATCHES.map(watch => {
    const figure = node('figure', 'custom-piece');
    const picture = node('div', 'product-picture');
    if (watch.model) picture.append(node('span', 'product-category', watch.model));
    picture.append(productImage(watch));
    figure.append(picture, node('figcaption', 'product-title', watch.name));
    return figure;
  }));
  const coin = products.find(p => p.category === 'centenarios');
  if (coin) {
    const image = $('.gold-visual img');
    image.src = coin.image;
    image.alt = imageAlt(coin);
    image.classList.toggle('coin-reference-image', Boolean(coin.coinPair));
    const caption = imageCaption(coin);
    $('.gold-visual .image-caption').textContent = caption;
    $('.gold-visual .image-caption').hidden = !caption;
    setImageCredit($('#gold-credit'), coin.imageCredit);
    imageFallback(image);
  }
  imageFallback($('#hero-image'));
  imageFallback($('#detail-image'));
  applyTheme(document.documentElement.dataset.theme);
  updateFilterOptions();
  render();
})();
