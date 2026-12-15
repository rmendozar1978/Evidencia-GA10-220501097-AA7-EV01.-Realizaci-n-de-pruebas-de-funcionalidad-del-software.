/* Módulo compartido de Librería Luz: carrito, navegación y carga de catálogo */
(function () {
  "use strict";

  const STORAGE_KEY = "libreria_luz_carrito_v1";
  const WHATSAPP_NUMERO = "[PENDIENTE: número de WhatsApp]";

  let storageAvailable = true;
  let memoryCart = [];

  function checkStorage() {
    try {
      const testKey = "__ll_test__";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return true;
    } catch (err) {
      return false;
    }
  }

  storageAvailable = checkStorage();

  function readCart() {
    if (!storageAvailable) {
      return memoryCart.slice();
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      storageAvailable = false;
      return memoryCart.slice();
    }
  }

  function writeCart(items) {
    memoryCart = items.slice();
    if (!storageAvailable) {
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      storageAvailable = false;
    }
  }

  function formatCOP(valor) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(valor);
  }

  function normalizeText(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  const CartStore = {
    isStorageAvailable: function () {
      return storageAvailable;
    },
    getItems: function () {
      return readCart();
    },
    addItem: function (product, quantity) {
      const qty = Math.max(1, parseInt(quantity, 10) || 1);
      const items = readCart();
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        existing.cantidad += qty;
      } else {
        items.push({
          id: product.id,
          titulo: product.titulo,
          precio: product.precio,
          cantidad: qty
        });
      }
      writeCart(items);
      renderCartUI();
    },
    updateQuantity: function (id, delta) {
      const items = readCart()
        .map((item) => {
          if (item.id === id) {
            return { ...item, cantidad: item.cantidad + delta };
          }
          return item;
        })
        .filter((item) => item.cantidad > 0);
      writeCart(items);
      renderCartUI();
    },
    removeItem: function (id) {
      const items = readCart().filter((item) => item.id !== id);
      writeCart(items);
      renderCartUI();
    },
    clear: function () {
      writeCart([]);
      renderCartUI();
    },
    getTotalCount: function () {
      return readCart().reduce((acc, item) => acc + item.cantidad, 0);
    },
    getTotalPrice: function () {
      return readCart().reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    }
  };

  async function fetchProductos() {
    const response = await fetch("data/productos.json");
    if (!response.ok) {
      throw new Error("No se pudo cargar el catálogo (" + response.status + ")");
    }
    const data = await response.json();
    return Array.isArray(data.productos) ? data.productos : [];
  }

  function createProductCard(product) {
    const article = document.createElement("article");
    article.className = "card";

    const media = document.createElement("div");
    media.className = "card-media";
    const img = document.createElement("img");
    img.src = product.imagen;
    img.alt = product.alt || product.titulo;
    img.loading = "lazy";
    media.appendChild(img);

    const cat = document.createElement("span");
    cat.className = "card-category";
    cat.textContent = product.categoria;

    const title = document.createElement("h3");
    title.className = "card-title";
    const link = document.createElement("a");
    link.href = "producto.html?id=" + encodeURIComponent(product.id);
    link.textContent = product.titulo;
    title.appendChild(link);

    const meta = document.createElement("p");
    meta.className = "card-meta";
    meta.textContent = product.autor + " · " + product.codigo;

    const price = document.createElement("p");
    price.className = "card-price";
    price.textContent = formatCOP(product.precio);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const detailLink = document.createElement("a");
    detailLink.className = "btn btn-secondary btn-small";
    detailLink.href = "producto.html?id=" + encodeURIComponent(product.id);
    detailLink.textContent = "Ver detalle";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary btn-small";
    if (product.disponible) {
      addBtn.textContent = "Agregar";
      addBtn.addEventListener("click", function () {
        CartStore.addItem(product, 1);
        openCart();
      });
    } else {
      addBtn.textContent = "Sin inventario";
      addBtn.disabled = true;
    }

    actions.appendChild(detailLink);
    actions.appendChild(addBtn);

    article.appendChild(media);
    article.appendChild(cat);
    article.appendChild(title);
    article.appendChild(meta);
    article.appendChild(price);
    article.appendChild(actions);

    return article;
  }

  function renderCartUI() {
    const badges = document.querySelectorAll("[data-cart-count]");
    const totalCount = CartStore.getTotalCount();
    badges.forEach((badge) => {
      badge.textContent = String(totalCount);
    });

    const listEl = document.getElementById("cart-items");
    const emptyEl = document.getElementById("cart-empty");
    const totalEl = document.getElementById("cart-total");
    const warningEl = document.getElementById("cart-storage-warning");
    const clearBtn = document.getElementById("cart-clear-btn");

    if (!listEl) return;

    if (warningEl) {
      warningEl.hidden = storageAvailable;
    }

    const items = CartStore.getItems();
    listEl.innerHTML = "";

    if (items.length === 0) {
      if (emptyEl) emptyEl.hidden = false;
      if (clearBtn) clearBtn.disabled = true;
    } else {
      if (emptyEl) emptyEl.hidden = true;
      if (clearBtn) clearBtn.disabled = false;

      items.forEach((item) => {
        const li = document.createElement("li");
        li.className = "cart-item";

        const titleRow = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = item.titulo;
        titleRow.appendChild(strong);

        const priceLine = document.createElement("div");
        priceLine.className = "card-meta";
        priceLine.textContent =
          formatCOP(item.precio) + " c/u · Subtotal: " + formatCOP(item.precio * item.cantidad);

        const controls = document.createElement("div");
        controls.className = "cart-item-controls";

        const qtyGroup = document.createElement("div");
        qtyGroup.className = "cart-qty-btns";

        const decBtn = document.createElement("button");
        decBtn.type = "button";
        decBtn.className = "btn btn-secondary btn-small";
        decBtn.setAttribute("aria-label", "Disminuir cantidad de " + item.titulo);
        decBtn.textContent = "-";
        decBtn.addEventListener("click", function () {
          CartStore.updateQuantity(item.id, -1);
        });

        const qtyText = document.createElement("span");
        qtyText.textContent = String(item.cantidad);
        qtyText.setAttribute("aria-label", "Cantidad actual");

        const incBtn = document.createElement("button");
        incBtn.type = "button";
        incBtn.className = "btn btn-secondary btn-small";
        incBtn.setAttribute("aria-label", "Aumentar cantidad de " + item.titulo);
        incBtn.textContent = "+";
        incBtn.addEventListener("click", function () {
          CartStore.updateQuantity(item.id, 1);
        });

        qtyGroup.appendChild(decBtn);
        qtyGroup.appendChild(qtyText);
        qtyGroup.appendChild(incBtn);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn btn-secondary btn-small";
        removeBtn.textContent = "Quitar";
        removeBtn.addEventListener("click", function () {
          CartStore.removeItem(item.id);
        });

        controls.appendChild(qtyGroup);
        controls.appendChild(removeBtn);

        li.appendChild(titleRow);
        li.appendChild(priceLine);
        li.appendChild(controls);
        listEl.appendChild(li);
      });
    }

    if (totalEl) {
      totalEl.textContent = formatCOP(CartStore.getTotalPrice());
    }
  }

  function openCart() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    if (!drawer || !backdrop) return;
    drawer.hidden = false;
    backdrop.hidden = false;
    const closeBtn = document.getElementById("cart-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeCart() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    if (!drawer || !backdrop) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    const openBtn = document.getElementById("cart-open-btn");
    if (openBtn) openBtn.focus();
  }

  function initNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        nav.classList.toggle("is-open", !expanded);
      });
    }

    const openBtn = document.getElementById("cart-open-btn");
    const closeBtn = document.getElementById("cart-close-btn");
    const backdrop = document.getElementById("cart-backdrop");
    const clearBtn = document.getElementById("cart-clear-btn");

    if (openBtn) openBtn.addEventListener("click", openCart);
    if (closeBtn) closeBtn.addEventListener("click", closeCart);
    if (backdrop) backdrop.addEventListener("click", closeCart);
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        CartStore.clear();
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        const drawer = document.getElementById("cart-drawer");
        if (drawer && !drawer.hidden) {
          closeCart();
        }
      }
    });
  }

  async function initFeaturedHome() {
    const container = document.getElementById("featured-products");
    if (!container) return;

    try {
      const productos = await fetchProductos();
      const destacados = productos.filter((p) => p.destacado).slice(0, 6);
      container.innerHTML = "";
      destacados.forEach((product) => {
        container.appendChild(createProductCard(product));
      });
    } catch (err) {
      container.innerHTML =
        '<div class="alert alert-error" role="alert">No fue posible cargar los productos de demostración. Si abrió el archivo directamente con file://, ejecute un servidor local (por ejemplo, python -m http.server 8000).</div>';
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNavigation();
    renderCartUI();
    initFeaturedHome();
  });

  window.LibreriaLuz = {
    WHATSAPP_NUMERO: WHATSAPP_NUMERO,
    CartStore: CartStore,
    fetchProductos: fetchProductos,
    createProductCard: createProductCard,
    formatCOP: formatCOP,
    normalizeText: normalizeText,
    openCart: openCart
  };
})();
