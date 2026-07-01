let productos = ["Hamburguesa", "Papas", "Gaseosa"];


let pedido = {cliente: "Camila", ciudad: "Bogotá", productos: productos, estado: "En preparación"};


console.log(" PEDIDO ");
console.log(pedido);

console.log("Nombre del cliente:");
console.log(pedido.cliente);

console.log("Ciudad:");
console.log(pedido.ciudad);

console.log("Productos:");
console.log(pedido.productos);

console.log("Estado del pedido:");
console.log(pedido.estado);


pedido.estado = "En camino";

console.log(" ");
console.log("El estado del pedido cambió.");

console.log("Nuevo estado:");
console.log(pedido.estado);


let subtotal = 22000;
let domicilio = 3000;


const PROPINA = 0.10;


let total = subtotal + domicilio;


let propinaSugerida = subtotal * PROPINA;


console.log(" ");
console.log("=== RESUMEN DEL PAGO ===");

console.log("Subtotal: $" + subtotal);
console.log("Domicilio: $" + domicilio);
console.log("Total a pagar: $" + total);
console.log("Propina sugerida: $" + propinaSugerida);

console.log("Gracias por tu compra, " + pedido.cliente + "!");