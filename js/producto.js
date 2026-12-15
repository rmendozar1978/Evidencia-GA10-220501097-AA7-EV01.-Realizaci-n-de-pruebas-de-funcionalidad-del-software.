/* Detalle dinámico de producto a partir del parámetro ?id= en producto.html */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", async function () {
    const container = document.getElementById("product-detail-container");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");

    function showNotFound(reason) {
      document.title = "Producto no encontrado | Librería Luz";
      container.innerHTML = "";
      const box = document.createElement("div");
      box.className = "prose-card";
      const h1 = document.createElement("h1");
      h1.textContent = "Producto no encontrado";
      const p = document.createElement("p");
      p.textContent = reason;
      const back = document.createElement("a");
      back.href = "catalogo.html";
      back.className = "btn btn-primary";
      back.textContent = "Volver al catálogo";
      box.appendChild(h1);
      box.appendChild(p);
      box.appendChild(back);
      container.appendChild(box);
    }

    if (!idParam || !idParam.trim()) {
      showNotFound("No se especificó un identificador de producto (?id=) en la dirección URL.");
      return;
    }

    try {
      const productos = await window.LibreriaLuz.fetchProductos();
      const product = productos.find((p) => p.id === idParam.trim());
      if (!product) {
        showNotFound(
          'El identificador "' + idParam + '" no corresponde a ningún producto del catálogo de demostración.'
        );
        return;
      }

      document.title = product.titulo + " | Librería Luz";
      container.innerHTML = "";

      const wrapper = document.createElement("article");
      wrapper.className = "product-detail";

      const media = document.createElement("div");
      media.className = "product-detail-media";
      const img = document.createElement("img");
      img.src = product.imagen;
      img.alt = product.alt || product.titulo;
      media.appendChild(img);

      const info = document.createElement("div");

      const badge = document.createElement("span");
      badge.className = "card-category";
      badge.textContent = product.categoria;

      const h1 = document.createElement("h1");
      h1.textContent = product.titulo;

      const author = document.createElement("p");
      author.className = "card-meta";
      author.textContent = "Autor / Marca (ficticio): " + product.autor + " · Código: " + product.codigo;

      const format = document.createElement("p");
      format.className = "card-meta";
      format.textContent = "Presentación: " + product.formato;

      const desc = document.createElement("p");
      desc.textContent = product.descripcion;

      const price = document.createElement("p");
      price.className = "card-price";
      price.textContent = window.LibreriaLuz.formatCOP(product.precio);

      const qtyRow = document.createElement("div");
      qtyRow.className = "qty-row";

      const qtyLabel = document.createElement("label");
      qtyLabel.setAttribute("for", "detalle-cantidad");
      qtyLabel.textContent = "Cantidad:";

      const qtyInput = document.createElement("input");
      qtyInput.id = "detalle-cantidad";
      qtyInput.type = "number";
      qtyInput.min = "1";
      qtyInput.max = "20";
      qtyInput.value = "1";

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn btn-primary";
      if (product.disponible) {
        addBtn.textContent = "Agregar al carrito";
        addBtn.addEventListener("click", function () {
          const qty = Math.max(1, Math.min(20, parseInt(qtyInput.value, 10) || 1));
          window.LibreriaLuz.CartStore.addItem(product, qty);
          window.LibreriaLuz.openCart();
        });
      } else {
        addBtn.textContent = "Producto sin inventario";
        addBtn.disabled = true;
        qtyInput.disabled = true;
      }

      const backLink = document.createElement("a");
      backLink.href = "catalogo.html";
      backLink.className = "btn btn-secondary";
      backLink.textContent = "Seguir explorando";

      qtyRow.appendChild(qtyLabel);
      qtyRow.appendChild(qtyInput);
      qtyRow.appendChild(addBtn);
      qtyRow.appendChild(backLink);

      const note = document.createElement("p");
      note.className = "alert alert-info";
      note.textContent =
        "Nota de demostración: este artículo, su autor y su valor en COP son ficticios.";

      info.appendChild(badge);
      info.appendChild(h1);
      info.appendChild(author);
      info.appendChild(format);
      info.appendChild(desc);
      info.appendChild(price);
      info.appendChild(qtyRow);
      info.appendChild(note);

      wrapper.appendChild(media);
      wrapper.appendChild(info);
      container.appendChild(wrapper);
    } catch (err) {
      showNotFound(
        "No se pudo consultar el archivo data/productos.json. Verifique que está ejecutando el sitio desde un servidor web o local."
      );
    }
  });
})();
