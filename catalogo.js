// Catálogo de Tienda Acme: lee datos/productos.json (TKT-0005). La lista se arma en TKT-0006.
async function cargarCatalogo() {
  const r = await fetch("datos/productos.json");
  if (!r.ok) throw new Error("No se pudo leer el catálogo");
  return r.json();
}
window.cargarCatalogo = cargarCatalogo;
