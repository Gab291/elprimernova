let carrito = JSON.parse(localStorage.getItem("productos-en-carrito")) || [];
let usuarioActual = JSON.parse(localStorage.getItem("usuario")) || null;
let compraPendiente = false;

function mostrarCarrito() {
  const lista = document.getElementById("carrito-lista");
  lista.innerHTML = "";

  let subtotal = 0;

  carrito.forEach((producto, index) => {
    subtotal += producto.precio * producto.cantidad;

    const div = document.createElement("div");
    div.classList.add("carrito-item");

    div.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.titulo}">
      <div class="carrito-item-info">
        <h4>${producto.titulo}</h4>
        <p>Cantidad: ${producto.cantidad}</p>
        <p>Precio: $${producto.precio}</p>
        <p><strong>Total: $${(producto.precio * producto.cantidad).toFixed(2)}</strong></p>
      </div>
      <button onclick="eliminar(${index})">Eliminar</button>
    `;

    lista.appendChild(div);
  });

  const iva = subtotal * 0.16;
  const total = subtotal + iva;

  document.getElementById("subtotal").innerText = `$${subtotal.toFixed(2)}`;
  document.getElementById("iva").innerText = `$${iva.toFixed(2)}`;
  document.getElementById("total").innerText = `$${total.toFixed(2)}`;
}

function eliminar(idx) {
  carrito.splice(idx, 1);
  localStorage.setItem("productos-en-carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

function procesarCompra() {
  const subtotal = carrito.reduce((acc, p) => acc + (p.precio * p.cantidad), 0);
  const iva = subtotal * 0.16;
  const total = subtotal + iva;

  alert(`✅ Compra realizada con éxito\n\nSubtotal: $${subtotal.toFixed(2)}\nIVA: $${iva.toFixed(2)}\nTotal: $${total.toFixed(2)}\n\nGracias por tu compra, ${usuarioActual.email}`);

  carrito = [];
  localStorage.removeItem("productos-en-carrito");
  mostrarCarrito();
}

// ✅ Esperamos al DOM y enganchamos el botón correctamente
document.addEventListener("DOMContentLoaded", () => {
  mostrarCarrito();

  const finalizarBtn = document.getElementById("finalizar");
  if (finalizarBtn) {
    finalizarBtn.addEventListener("click", () => {
      if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
      }

      if (!usuarioActual) {
        compraPendiente = true;
        abrirModal("auth-modal"); // 🔥 login obligatorio
        return;
      }

      procesarCompra();
    });
  }
});
