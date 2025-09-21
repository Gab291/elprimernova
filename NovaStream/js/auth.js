// Manejo de usuarios (múltiples)
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
let usuarioActual = JSON.parse(localStorage.getItem("usuarioActual")) || null;
let compraPendiente = false;

// helpers modal
function abrirModal(id){ document.getElementById(id).classList.remove("oculto"); document.getElementById(id).setAttribute("aria-hidden","false"); }
function cerrarModal(id){ document.getElementById(id).classList.add("oculto"); document.getElementById(id).setAttribute("aria-hidden","true"); }

const authBtn = document.getElementById("auth-btn");
const toggleRegister = document.getElementById("toggle-register");
const authTitle = document.getElementById("auth-title");
const authMsg = document.getElementById("auth-msg");
let modoRegistro = false;

toggleRegister.addEventListener("click",(e)=>{
  e.preventDefault();
  modoRegistro = !modoRegistro;
  authTitle.innerText = modoRegistro ? "Regístrate" : "Inicia Sesión";
  authBtn.innerText = modoRegistro ? "Registrarse" : "Entrar";
  authMsg.innerText = "";
});

// cargar usuarios desde storage
usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
usuarioActual = JSON.parse(localStorage.getItem("usuarioActual")) || null;

authBtn.addEventListener("click", ()=>{
  const email = document.getElementById("auth-email").value.trim();
  const pass = document.getElementById("auth-pass").value.trim();
  if(!email || !pass){ authMsg.innerText = "⚠️ Completa todos los campos."; authMsg.style.color="#e60023"; return; }

  if(modoRegistro){
    if(usuarios.some(u=>u.email===email)){ authMsg.innerText="❌ Este correo ya está registrado."; authMsg.style.color="#e60023"; return; }
    const nuevo = { email, pass, creado: new Date().toLocaleString() };
    usuarios.push(nuevo);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    usuarioActual = nuevo;
    localStorage.setItem("usuarioActual", JSON.stringify(usuarioActual));
    localStorage.setItem("ultima-sesion", new Date().toLocaleString());
    authMsg.innerText = "✅ Registro exitoso. ¡Bienvenido!"; authMsg.style.color="green";
    setTimeout(()=>{ cerrarModal("auth-modal"); if(compraPendiente){ compraPendiente=false; procesarCompra(); } },1200);
  } else {
    const encontrado = usuarios.find(u=> u.email===email && u.pass===pass);
    if(encontrado){
      usuarioActual = encontrado;
      localStorage.setItem("usuarioActual", JSON.stringify(usuarioActual));
      localStorage.setItem("ultima-sesion", new Date().toLocaleString());
      authMsg.innerText = "✅ Sesión iniciada"; authMsg.style.color="green";
      setTimeout(()=>{ cerrarModal("auth-modal"); if(compraPendiente){ compraPendiente=false; procesarCompra(); } },1000);
    } else {
      authMsg.innerText = "❌ Usuario o contraseña incorrectos."; authMsg.style.color="#e60023";
    }
  }
});
