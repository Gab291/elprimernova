let usuarioActual = JSON.parse(localStorage.getItem("usuarioActual"));
let historial = JSON.parse(localStorage.getItem("historialCompras")) || [];

const lista = document.getElementById("historial-lista");

if (!usuarioActual) {
  lista.innerHTML = "<p>⚠️ Debes iniciar sesión para ver tu historial.</p>";
} else {
  let comprasUsuario = historial.filter(c => c.usuario === usuarioActual.email);

  if (comprasUsuario.length === 0) {
    lista.innerHTML = "<p>No tienes compras registradas aún.</p>";
  } else {
   comprasUsuario.forEach((compra, i) => {
  const div = document.createElement("div");
  div.classList.add("historial-item");
  div.innerHTML = `
    <h3>Compra #${i + 1} - ${compra.fecha}</h3>
    <ul>
      ${compra.items.map(p => `<li>${p.titulo} x${p.cantidad} - $${p.precio}</li>`).join("")}
    </ul>
    <p><strong>Subtotal:</strong> $${compra.subtotal}</p>
    <p><strong>IVA:</strong> $${compra.iva}</p>
    <p><strong>Total:</strong> $${compra.total}</p>
    <p><strong>Método de pago:</strong> ${compra.metodoPago}</p>
    <hr>
  `;
  lista.appendChild(div);
});
  }
}
