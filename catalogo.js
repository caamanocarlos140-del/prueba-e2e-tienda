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

// TKT-0007: buscador por nombre y filtro por categoría
const buscar = document.getElementById("buscar");
const categoria = document.getElementById("categoria");
const sinTildes = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function filtrar(productos) {
  const q = sinTildes(buscar.value.trim());
  const c = categoria.value;
  return productos.filter((p) => (!c || p.categoria === c) && (!q || sinTildes(p.nombre).includes(q)));
}

cargarCatalogo().then((d) => {
  window.catalogo = d;
  for (const c of d.categorias) categoria.append(new Option(c, c));
  const repintar = () => pintar(filtrar(d.productos));
  buscar.addEventListener("input", repintar);
  categoria.addEventListener("change", repintar);
  repintar();
})
  .catch(() => { lista.innerHTML = '<li class="vacio">No se pudo cargar el catálogo.</li>'; });
