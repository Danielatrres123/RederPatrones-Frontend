const apiUrl = "http://localhost:8080/api/products";  // ajusta según tu backend

// Mostrar productos
async function fetchProductos() {
  try {
    const response = await fetch(`${apiUrl}/list`);
    const data = await response.json();
    renderProductos(data);
  } catch (err) {
    console.error("Error al cargar productos:", err);
  }
}

function renderProductos(productos) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";
  productos.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>$${p.price.toLocaleString()}</p>
      <p>Categoría: ${p.category}</p>
    `;
    container.appendChild(div);
  });
}

// Agregar producto
document.getElementById("product-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const price = parseFloat(document.getElementById("price").value);
  const category = document.getElementById("category").value;

  const nuevo = { name, price, category };
  try {
    const response = await fetch(`${apiUrl}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevo)
    });
    const result = await response.json();
    console.log("Producto agregado", result);
    fetchProductos();  // recargar la lista
  } catch (err) {
    console.error("Error al agregar producto:", err);
  }
});

// Al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  fetchProductos();
});
