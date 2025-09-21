let usuarioActual = JSON.parse(localStorage.getItem("usuarioActual"));
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

if(!usuarioActual){ alert("⚠️ No has iniciado sesión."); window.location.href="index.html"; }
else {
  document.getElementById("perfil-email").innerText = usuarioActual.email;
  document.getElementById("perfil-email-data").innerText = usuarioActual.email;
  document.getElementById("perfil-ultimo").innerText = localStorage.getItem("ultima-sesion") || "No disponible";
  document.getElementById("perfil-creado").innerText = usuarioActual.creado || "No disponible";
}

document.getElementById("update-pass").addEventListener("click", ()=>{
  const nueva = document.getElementById("new-pass").value.trim();
  if(!nueva){ alert("Ingresa una nueva contraseña."); return; }
  usuarios = usuarios.map(u=> { if(u.email===usuarioActual.email){ u.pass=nueva; usuarioActual.pass=nueva; } return u; });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  localStorage.setItem("usuarioActual", JSON.stringify(usuarioActual));
  document.getElementById("new-pass").value="";
  alert("✅ Contraseña actualizada.");
});

document.getElementById("delete-account").addEventListener("click", ()=>{
  if(confirm("¿Eliminar tu cuenta? Esta acción no se puede revertir.")){
    usuarios = usuarios.filter(u=> u.email !== usuarioActual.email);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    localStorage.removeItem("usuarioActual");
    alert("Cuenta eliminada.");
    window.location.href="index.html";
  }
});

document.getElementById("logout").addEventListener("click", ()=>{
  localStorage.removeItem("usuarioActual");
  alert("Sesión cerrada.");
  window.location.href="index.html";
});
