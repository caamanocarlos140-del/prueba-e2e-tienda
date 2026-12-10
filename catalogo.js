// Catálogo de Tienda Acme: lee datos/productos.json (TKT-0005) y arma la lista (TKT-0006).
const lista = document.getElementById("lista");
const soles = new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" });

async function cargarCatalogo() {
  const r = await fetch("datos/productos.json");
  if (!r.ok) throw new Error("No se pudo leer el catálogo");
  return r.json();
}

function tarjeta(p) {
  const li = document.createElement("li");
  li.className = "producto";
  li.innerHTML = `<img src="${p.foto}" alt="" width="120" height="120"><h2></h2><p class="cat"></p><p class="precio"></p>`;
  li.querySelector("h2").textContent = p.nombre;
  li.querySelector(".cat").textContent = p.categoria;
  li.querySelector(".precio").textContent = soles.format(p.precio);
  return li;
}

function pintar(productos) {
  lista.replaceChildren(...productos.map(tarjeta));
  if (!productos.length) lista.innerHTML = '<li class="vacio">No hay productos que mostrar.</li>';
}

cargarCatalogo().then((d) => { window.catalogo = d; pintar(d.productos); })
  .catch(() => { lista.innerHTML = '<li class="vacio">No se pudo cargar el catálogo.</li>'; });
