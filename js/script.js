// ==================================================
// OLVERN - script.js
// ==================================================


// ==================================================
// REPRODUCIR VIDEO
// ==================================================

// Selecciona todas las tarjetas que contienen un video.
const videoCards = document.querySelectorAll('[data-video-card]');

// Detecta si el dispositivo dispone de ratón/trackpad y puede usar hover.
const hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');

/**
Actualiza el texto, el icono y los atributos accesibles del botón.
@param {HTMLElement} card - Tarjeta que contiene el video.
@param {boolean} isPlaying - Indica si el video se está reproduciendo.
 */
function updateVideoButton(card, isPlaying) {
  const toggleButton = card.querySelector('[data-video-toggle]');
  const toggleText = card.querySelector('[data-toggle-text]');
  const toggleIcon = card.querySelector('[data-toggle-icon]');

  if (!toggleButton || !toggleText || !toggleIcon) return;

  toggleButton.setAttribute('aria-pressed', String(isPlaying));
  toggleButton.setAttribute(
    'aria-label',
    isPlaying ? 'Pausar video' : 'Reproducir video'
  );

  toggleText.textContent = isPlaying ? 'Pausar video' : 'Reproducir video';
  toggleIcon.textContent = isPlaying ? 'Ⅱ' : '▶';
}

/**
Reproduce el video de una tarjeta.
play() devuelve una promesa; se captura el error por si el navegador
bloquea la reproducción automática.
@param {HTMLElement} card - Tarjeta del video.
 */
async function playCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;

  try {
    // El video está silenciado para permitir la reproducción automática.
    video.muted = true;
    await video.play();
    card.classList.add('is-playing');
    updateVideoButton(card, true);
  } catch (error) {
    // Si el navegador no permite reproducirlo, se conserva el estado visual.
    console.warn('No se pudo iniciar el video:', error);
    updateVideoButton(card, false);
  }
}

/**
Pausa el video y lo devuelve al primer fotograma.
@param {HTMLElement} card - Tarjeta del video.
 */
function pauseCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;

  video.pause();

  // Volver al inicio permite que el video arranque desde el principio
  // cada vez que el usuario vuelva a pasar el cursor por encima.
  try {
    video.currentTime = 0;
  } catch (error) {
    // Algunos navegadores pueden no permitir cambiar currentTime antes
    // de que los metadatos del video estén disponibles.
  }

  card.classList.remove('is-playing');
  updateVideoButton(card, false);
}

// Configuración individual de cada tarjeta de video.
videoCards.forEach((card) => {
  const video = card.querySelector('[data-hover-video]');
  const toggleButton = card.querySelector('[data-video-toggle]');

  if (!video) return;

  // Estado inicial del botón.
  updateVideoButton(card, false);

  // En computadoras: comenzar al entrar con el cursor.
  card.addEventListener('pointerenter', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      playCardVideo(card);
    }
  });

  // En computadoras: pausar al salir de la tarjeta.
  card.addEventListener('pointerleave', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      pauseCardVideo(card);
    }
  });

  // En celular/tablet: el botón permite iniciar y pausar el video con un toque.
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      if (video.paused) {
        playCardVideo(card);
      } else {
        video.pause();
        card.classList.remove('is-playing');
        updateVideoButton(card, false);
      }
    });
  }

  // Si el video termina por alguna razón, sincroniza el control.
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !hoverAvailable.matches) {
      card.classList.remove('is-playing');
      updateVideoButton(card, false);
    }
  });
});


// ==================================================
// CATÁLOGO DE RELOJES OLVERN
// ==================================================

const productosolvern = [
    {
      id: 1,
      nombre: "OLVERN STERLING",
      categoria: "relojes-de-caballero",
      image: "img/sterling.jpg",
      etiqueta: "Caballero",
      descripcion: "Un símbolo de elegancia atemporal. Su esfera negra y acabado en acero plateado crean una combinación sofisticada, ideal para quienes aprecian la distinción en cada detalle.",
      precio: 2500
    },
    {
      id: 2,
      nombre: "OLVERN REGENT",
      categoria: "relojes-de-caballero",
      image: "img/regent.jpg",
      etiqueta: "Caballero",
      descripcion: "Diseñado para destacar. Su combinación de esfera negra, detalles en oro rosa y estética cronográfica representa poder, precisión y sofisticación contemporánea.",
      precio: 2800
    },
    {
      id: 3,
      nombre: "OLVERN AURELIUS",
      categoria: "relojes-de-caballero",
      image: "img/aurelius.jpg",
      etiqueta: "Caballero",
      descripcion: "Una expresión de maestría relojera. Su caja geométrica, correa de cuero negro y mecanismo visible combinan tradición artesanal con una presencia moderna y distinguida.",
      precio: 3000  
    },
    {
      id: 4,
      nombre: "OLVERN VANGUARD",
      categoria: "relojes-de-caballero",
      image: "img/vanguard.jpeg",
      etiqueta: "Caballero",
      descripcion: "Un reloj de carácter imponente, con caja octagonal de acero inoxidable, esfera negra texturizada y cronógrafo de tres subesferas. Diseñado para destacar con personalidad y sofisticación.",
      precio: 3200
    },
    {
      id: 5,
      nombre: "OLVERN NOCTIS",
      categoria: "relojes-de-caballero",
      image: "img/noctis.jpeg",
      etiqueta: "Caballero",
      descripcion: "Una pieza de elegancia atemporal que combina una esfera negra minimalista, indicador de fase lunar y correa de piel genuina de estilo cocodrilo. Ideal para quienes aprecian los detalles discretos.",
      precio: 2800
    },
    {
      id: 6,
      nombre: "OLVERN IMPERIAL",
      categoria: "relojes-de-caballero",
      image: "img/imperial.jpeg",
      etiqueta: "Caballero",
      descripcion: "Una expresión de distinción y refinamiento. Su caja rectangular, números romanos, pequeño segundero y correa de piel negra crean una estética clásica inspirada en la alta relojería.",
      precio: 3500
    },
    {
      id: 7,
      nombre: "OLVERN AURORA",
      categoria: "relojes-de-dama",
      image: "img/d1.jpeg",
      etiqueta: "Dama",
      descripcion: "Delicada y luminosa. Su esfera nacarada y su caja en acabado oro rosa realzan cada movimiento de la muñeca con un toque de feminidad atemporal.",
      precio: 2400
    },
    {
      id: 8,
      nombre: "OLVERN LUNA",
      categoria: "relojes-de-dama",
      image: "img/d2.jpeg",
      etiqueta: "Dama",
      descripcion: "Inspirada en el brillo de la noche. Esfera azul medianoche con indicador de fase lunar y correa de acero plateado para un look sofisticado.",
      precio: 2900
    },
    {
      id: 9,
      nombre: "OLVERN CELESTE",
      categoria: "relojes-de-dama",
      image: "img/d3.jpeg",
      etiqueta: "Dama",
      descripcion: "Elegancia minimalista en su máxima expresión. Caja ultradelgada, esfera blanca y correa de piel gris perla, ideal para el día a día.",
      precio: 2200
    },
    {
      id: 10,
      nombre: "OLVERN ELARA",
      categoria: "relojes-de-dama",
      image: "img/d4.jpeg",
      etiqueta: "Dama",
      descripcion: "Un brazalete tipo joya que combina cristales en el bisel con una esfera negra brillante. Perfecta para eventos especiales y noches memorables.",
      precio: 3300
    },
    {
      id: 11,
      nombre: "OLVERN SERENA",
      categoria: "relojes-de-dama",
      image: "img/d5.jpeg",
      etiqueta: "Dama",
      descripcion: "Diseño redondo y refinado con números romanos, esfera champagne y correa de cuero negro. Un clásico que nunca pasa de moda.",
      precio: 2600
    },
    {
      id: 12,
      nombre: "OLVERN ISABELLE",
      categoria: "relojes-de-dama",
      image: "img/d6.jpeg",
      etiqueta: "Dama",
      descripcion: "Una pieza con carácter. Caja cuadrada en acero, esfera gris grafito y malla milanesa ajustable que se adapta con comodidad a tu estilo.",
      precio: 3000
    },
    {
      id: 13,
      nombre: "OLVERN ECLIPSE",
      categoria: "disenos-exclusivos",
      image: "img/l1.jpeg",
      etiqueta: "Exclusivo",
      descripcion: "Edición limitada con esfera negra mate y detalles en dorado que simulan un eclipse. Cada pieza viene numerada y con certificado de autenticidad.",
      precio: 5500
    },
    {
      id: 14,
      nombre: "OLVERN ORION",
      categoria: "disenos-exclusivos",
      image: "img/l2.jpeg",
      etiqueta: "Exclusivo",
      descripcion: "Esfera esqueletizada que deja ver el mecanismo automático en movimiento. Caja de acero pulido y correa de piel con costuras plateadas.",
      precio: 6800
    },
    {
      id: 15,
      nombre: "OLVERN PHANTOM",
      categoria: "disenos-exclusivos",
      image: "img/l3.jpeg",
      etiqueta: "Exclusivo",
      descripcion: "Total black de acabado PVD con cristal de zafiro. Un diseño sigiloso y poderoso para quienes prefieren destacar sin decir una palabra.",
      precio: 4900
    },
    {
      id: 16,
      nombre: "OLVERN ATLAS",
      categoria: "disenos-exclusivos",
      image: "img/l4.jpeg",
      etiqueta: "Exclusivo",
      descripcion: "Un reloj de caja grande con doble huso horario y bisel de cerámica. Hecho a la medida para quienes viven entre ciudades y destinos.",
      precio: 7200
    },
    {
      id: 17,
      nombre: "OLVERN ZENITH",
      categoria: "disenos-exclusivos",
      image: "img/l5.jpeg",
      etiqueta: "Exclusivo",
      descripcion: "Diseño personalizable con grabado láser en la tapa trasera y esfera azul degradada. Una pieza única con tu nombre o iniciales.",
      precio: 6200
    },
    {
      id: 18,
      nombre: "OLVERN LEGACY",
      categoria: "disenos-exclusivos",
      image: "img/l6.jpeg",
      etiqueta: "Exclusivo",
      descripcion: "Nuestra pieza insignia. Caja de acero con detalles en oro, esfera con efecto sunburst y estuche de madera. Pensada para trascender generaciones.",
      precio: 8500
    }
  ];


// ==================================================
// ELEMENTOS DEL DOM Y VARIABLES
// ==================================================

// FILTRO PARA SELECCIONAR LOS PRODUCTOS. //
const gridProductos = document.getElementById("olvern-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");

const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-olvern");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");

let carrito = [];
let categoriaActual = "todos";

// Imagen que se usa si un producto todavía no tiene foto.
const IMAGEN_POR_DEFECTO = "img/logoolvern.png";

// Da formato al precio: 2500 -> $2,500 MXN
function formatoPrecio(numero) {
  return `$${numero.toLocaleString("es-MX")} MXN`;
}


// ==================================================
// 1. RENDERIZAR PRODUCTOS SEGÚN LA CATEGORÍA SELECCIONADA
// ==================================================
function renderizarProductos(categoria) {
  if (!gridProductos) return;

  const productosFiltrados =
    categoria === "todos"
      ? productosolvern
      : productosolvern.filter((item) => item.categoria === categoria);

  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }

  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || IMAGEN_POR_DEFECTO;

      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
              onerror="this.src='${IMAGEN_POR_DEFECTO}'"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">${formatoPrecio(producto.precio)}</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// ==================================================
// 2. EVENTOS PARA LOS BOTONES DE CATEGORÍAS
// ==================================================
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });

    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");

    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// ==================================================
// 3. FUNCIONES DEL CARRITO DE COMPRAS
// ==================================================
function abrirCarrito() {
  if (!cartDrawer || !cartBackdrop) return;

  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;

  if (cartTrigger) cartTrigger.setAttribute("aria-expanded", "true");

  // Evita que la página de fondo se mueva mientras el carrito está abierto
  document.body.style.overflow = "hidden";
}

function cerrarCarrito() {
  if (!cartDrawer || !cartBackdrop) return;

  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;

  if (cartTrigger) cartTrigger.setAttribute("aria-expanded", "false");

  document.body.style.overflow = "";
}

function agregarAlCarrito(idProducto) {
  const producto = productosolvern.find((item) => item.id === idProducto);
  if (!producto) return;

  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || IMAGEN_POR_DEFECTO,
      cantidad: 1
    });
  }

  actualizarCarritoUI();
  abrirCarrito();
}

function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }

  actualizarCarritoUI();
}

function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}

function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  cartCount.textContent = totalUnidades;
  cartTotal.textContent = formatoPrecio(totalPrecio);

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
          onerror="this.src='${IMAGEN_POR_DEFECTO}'"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>${formatoPrecio(item.precio)} c/u &middot; Subtotal: ${formatoPrecio(item.precio * item.cantidad)}</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// ==================================================
// 4. EVENTOS DE APERTURA, CIERRE, VACIADO Y COMPRA
// ==================================================
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);

if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}

if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }
    alert(`¡Gracias por tu pedido en OLVERN! Total a pagar: ${cartTotal.textContent}`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// ==================================================
// 5. MENÚ PARA DISPOSITIVOS MÓVILES
// ==================================================
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.getElementById("menu-principal");

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const abierto = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!abierto));
    menuToggle.classList.toggle("is-open", !abierto);
    mobileNav.hidden = abierto;
  });

  // Al elegir una opción del menú, se cierra
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.classList.remove("is-open");
    });
  });
}


// ==================================================
// 6. CERRAR CON LA TECLA ESCAPE
// ==================================================
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (cartDrawer && cartDrawer.classList.contains("is-open")) {
    cerrarCarrito();
  }

  if (mobileNav && !mobileNav.hidden) {
    mobileNav.hidden = true;
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.classList.remove("is-open");
    }
  }
});


// ==================================================
// 7. FORMULARIO DE PROMOCIONES (NEWSLETTER)
// ==================================================
const subscribeForm = document.getElementById("subscribeForm");
const formMessage = document.getElementById("formMessage");

if (subscribeForm) {
  subscribeForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!subscribeForm.checkValidity()) {
      subscribeForm.reportValidity();
      return;
    }

    if (formMessage) {
      formMessage.textContent = "¡Gracias por suscribirte a OLVERN!";
    }

    subscribeForm.reset();
  });
}


// ==================================================
// 8. AÑO AUTOMÁTICO DEL FOOTER
// ==================================================
const anio = document.getElementById("anio");
if (anio) {
  anio.textContent = new Date().getFullYear();
}


// ==================================================
// INICIALIZAR CATÁLOGO Y CARRITO AL CARGAR LA PÁGINA
// ==================================================
renderizarProductos(categoriaActual);
actualizarCarritoUI();