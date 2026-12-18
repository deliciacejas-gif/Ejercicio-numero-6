 
const productos = [
  { nombre: "shampoo",  precio: 800, cantidad: 5 },
  { nombre: "crema", precio: 50,  cantidad: 4 },
  { nombre: "jabon", precio: 300, cantidad: 3 },
];

const disponibles = productos.filter(p => p.cantidad > 0);
console.log("Estos son los productos en existencia", disponibles);

const nombreBuscado = prompt("Ingresa el nombre del producto a buscar:");
const buscado = productos.find(p => p.nombre === nombreBuscado);
console.log("El producto buscado es:",  buscado);

const productoVendido = prompt ("?Que producto deseas vender?");
const cantidadVendida = Number(prompt("?Cuantas unidades deseas vender?"));

const item = productos.find(p => p.nombre === productoVendido);

if (item && cantidadVendida <= item.cantidad) {
  item.cantidad = item.cantidad - cantidadVendida;
  const totalPagar = item.precio * cantidadVendida;
  console.log ("Venta realizada. Total a pagar: $" + totalPagar);
} else {
  console.log("Producto no encontrado")
}

const total = productos.reduce((acc, prod) => acc + prod.cantidad, 0);
console.log("Cantidad total de productos en stock de todos los productos es:", total);

const inversion = productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
console.log("Total en stock: $" + inversion);