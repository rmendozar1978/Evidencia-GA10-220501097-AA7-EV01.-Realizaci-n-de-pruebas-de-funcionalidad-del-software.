/* Lógica de búsqueda y filtro por categoría en catalogo.html */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", async function () {
    const grid = document.getElementById("catalog-grid");
    const searchInput = document.getElementById("busqueda");
    const statusEl = document.getElementById("catalog-status");
    const chipButtons = document.querySelectorAll("[data-category]");

    if (!grid) return;

    let allProducts = [];
    let selectedCategory = "Todos";

    function renderList() {
      const query = window.LibreriaLuz.normalizeText(searchInput ? searchInput.value : "");
      const filtered = allProducts.filter((product) => {
        const matchesCat =
          selectedCategory === "Todos" || product.categoria === selectedCategory;
        const searchable = window.LibreriaLuz.normalizeText(
          [product.titulo, product.autor, product.codigo, product.categoria, product.descripcion].join(
            " "
          )
        );
        const matchesText = !query || searchable.includes(query);
        return matchesCat && matchesText;
      });

      grid.innerHTML = "";
      if (filtered.length === 0) {
        if (statusEl) {
          statusEl.textContent = "No se encontraron productos que coincidan con la búsqueda.";
        }
        const emptyMsg = document.createElement("p");
        emptyMsg.className = "alert alert-info";
        emptyMsg.textContent =
          "Sin coincidencias. Pruebe otro término o seleccione la categoría Todos.";
        grid.appendChild(emptyMsg);
        return;
      }

      if (statusEl) {
        statusEl.textContent =
          "Mostrando " + filtered.length + " de " + allProducts.length + " productos de demostración.";
      }

      filtered.forEach((product) => {
        grid.appendChild(window.LibreriaLuz.createProductCard(product));
      });
    }

    chipButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        selectedCategory = btn.getAttribute("data-category") || "Todos";
        chipButtons.forEach((other) => {
          const isCurrent = other === btn;
          other.classList.toggle("is-active", isCurrent);
          other.setAttribute("aria-pressed", String(isCurrent));
        });
        renderList();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", renderList);
    }

    try {
      allProducts = await window.LibreriaLuz.fetchProductos();
      renderList();
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = "Error al cargar el catálogo.";
      }
      grid.innerHTML =
        '<div class="alert alert-error" role="alert">No se pudo cargar data/productos.json. Para pruebas locales utilice un servidor HTTP (python -m http.server 8000 o Live Server).</div>';
    }
  });
})();
