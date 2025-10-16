function enviarcorreo() {
  alert("Correo enviado exitosamente!!");
}

document.getElementById("botonaso1").addEventListener("click", cambiartema);

function cambiartema() {
  const contenedor = document.getElementById("contenedor");
  contenedor.classList.toggle("dark");
}
