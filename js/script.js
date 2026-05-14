// =========================
// CARGAR CARRITO
// =========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =========================
// BASE DE DATOS DE PRODUCTOS
// =========================
const productosInfo = {
  "5kg": ["Ideal para producción", "img/cristabor5kg.png"],
  "10kg": ["Pureza industrial", "img/cristabor10kg.png"],
  "15kg": ["Uso industrial masivo", "img/cristabor15kg.png"],
  "25kg": ["Uso industrial masivo", "img/cristabor25kg.png"],
  "50kg": ["Ideal para producción", "img/cristabor50kg.png"],
  "60kg": ["Pureza industrial", "img/cristabor60kg.png"],
  "75kg": ["Uso industrial masivo", "img/cristabor75kg.png"],
  "85kg": ["Uso industrial masivo", "img/cristabor85kg.png"],
  "90kg": ["Ideal para producción", "img/cristabor90kg.png"],
  "100kg": ["Pureza industrial", "img/cristabor100kg.png"]
};

// =========================
// AGREGAR PRODUCTO
// =========================
function agregarCarrito(nombre, precio) {

  const info = productosInfo[nombre];

  if (!info) {
    alert("Error: producto no encontrado");
    return;
  }

  const productoExistente = cart.find(p => p.nombre === nombre);

  if (productoExistente) {
    productoExistente.cantidad++;
  } else {
    cart.push({
      id: Date.now(),
      nombre: "Ácido Bórico " + nombre,
      precio: precio,
      descripcion: info[0],
      imagen: info[1],
      cantidad: 1
    });
  }

  guardarCarrito();
  alert("Producto agregado al carrito 🛒");
}

// =========================
// GUARDAR
// =========================
function guardarCarrito() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// =========================
// MOSTRAR CARRITO
// =========================
function renderCart() {
  const container = document.getElementById("cart-container");
  const totalElement = document.getElementById("total");

  if (!container) return;

  container.innerHTML = "";
  let total = 0;

  cart.forEach(producto => {
    total += producto.precio * producto.cantidad;

    container.innerHTML += `
      <div class="cart-item">

        <img src="${producto.imagen}" class="img-carrito">

        <div>
          <h4>${producto.nombre}</h4>
          <p>${producto.descripcion}</p>
        </div>

        <div>
          <button onclick="cambiarCantidad(${producto.id}, -1)">-</button>
          <span>${producto.cantidad}</span>
          <button onclick="cambiarCantidad(${producto.id}, 1)">+</button>
        </div>

        <h4>$${producto.precio * producto.cantidad}</h4>

        <button onclick="eliminar(${producto.id})">❌</button>

      </div>
    `;
  });

  totalElement.textContent = total;
}

// =========================
// CAMBIAR CANTIDAD
// =========================
function cambiarCantidad(id, cambio) {
  const producto = cart.find(p => p.id === id);
  if (!producto) return;

  producto.cantidad += cambio;

  if (producto.cantidad <= 0) {
    eliminar(id);
    return;
  }

  guardarCarrito();
  renderCart();
}

// =========================
// ELIMINAR
// =========================
function eliminar(id) {
  cart = cart.filter(p => p.id !== id);
  guardarCarrito();
  renderCart();
}

// =========================
// INICIALIZAR
// =========================
document.addEventListener("DOMContentLoaded", renderCart);