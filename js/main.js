/*
 **********************************
 * Proyecto: La Boconna (Entrega 1)
 * Autor: [Gangi Santiago]
 **********************************
 */

// Definición de Datos 
const menu = [
    { id: 1, nombre: "Hamburguesa Clásica", categoria: "Hamburguesas", precio: 1500 },
    { id: 2, nombre: "Hamburguesa Doble", categoria: "Hamburguesas", precio: 2200 },
    { id: 3, nombre: "Papas Fritas Chicas", categoria: "Acompañamientos", precio: 800 },
    { id: 4, nombre: "Papas Fritas Grandes", categoria: "Acompañamientos", precio: 1100 },
    { id: 5, nombre: "Gaseosa 500ml", categoria: "Bebidas", precio: 600 },
    { id: 6, nombre: "Agua 500ml", categoria: "Bebidas", precio: 500 }
];

const carrito = [];

// Estilos para la consola
const style = {
    banner: "color: #FF0054; font-size: 28px; font-weight: bold; background: #4A004A; padding: 12px 20px; border-radius: 10px; font-family: 'Bebas Neue', sans-serif; text-shadow: 0 0 10px rgba(255,0,84,0.7);",
    header: "color: #8E2DE2; font-size: 18px; font-weight: bold; border-bottom: 2px solid #8E2DE2; padding-bottom: 5px; margin-top: 15px;",
    total: "color: white; background: #FF0054; font-size: 22px; font-weight: bold; padding: 5px 10px; border-radius: 5px;",
    itemAdd: "color: #4CAF50; font-size: 14px; font-weight: bold;",
    warning: "color: #FFC107; font-size: 14px; font-weight: bold;",
    cancel: "color: #F44336; font-size: 14px; font-weight: bold;",
    default: "color: #E0E0E0; font-size: 14px;"
};

// Definicion de funciones

// Función 1: Genera el texto del menú.

function generarTextoMenu() {
    let textoMenu = "--- MENÚ LA BOCONNA ---\n\n";
    menu.forEach(producto => {
        textoMenu += `${producto.id}. ${producto.nombre} - $${producto.precio}\n`;
    });
    textoMenu += "\nPor favor, ingrese el ID del producto que desea agregar:";
    return textoMenu;
}

// Función 2: Agrega al carrito.

function agregarAlCarrito(textoMenu) {
    let idUsuario;

    do {
        idUsuario = prompt(textoMenu);

        if (idUsuario === null) {
            console.log(`%c[Usuario Canceló] %cEl usuario cerró el prompt de compra.`, style.cancel, style.default);
            return false; 
        }

        const productoEncontrado = menu.find(item => item.id == parseInt(idUsuario));

        if (productoEncontrado) {
            carrito.push(productoEncontrado);
            alert(`${productoEncontrado.nombre} se ha agregado al carrito.`); 
            
            console.log(`%c[Item Agregado] %c${productoEncontrado.nombre} - $${productoEncontrado.precio}`, 
                style.itemAdd, 
                style.default); 
            return true;
        } else {
            alert("Error: ID no válido. Por favor, ingrese un número del menú."); 
            
            console.warn(`%c[Intento Fallido] %cID ingresado: ${idUsuario}`, 
                style.warning, 
                style.default);
        }
        
    } while (true);
}

// Función 3: Calcula el total.

function calcularYMostrarTotal() {
    console.clear(); 
    console.log("%cLa Boconna - Resumen del Pedido", style.banner);

    if (carrito.length === 0) {
        alert("El carrito está vacío. No se agregaron productos."); 
        console.log("\n%cEl carrito está vacío. No se generó ningún pedido.", style.default);
        return;
    }

    let total = 0;
    let resumen = "--- Resumen de tu Pedido ---\n\n"; 

    for (const item of carrito) {
        total += item.precio;
        resumen += `- ${item.nombre}: $${item.precio}\n`;
    }
    resumen += "\n--------------------\n";
    resumen += `TOTAL A PAGAR: $${total}`;

    // Muestra el resumen
    alert(resumen);

    // Resumen en consola
    console.log("\n"); 
    console.log("%cProductos en tu pedido:", style.header);
    
    const carritoParaTabla = carrito.map(item => ({
        Producto: item.nombre,
        Categoría: item.categoria,
        Precio: `$${item.precio}`
    }));
    console.table(carritoParaTabla);

    console.log("\n");
    console.log("%cTotal del Pedido:", style.header);
    console.log(`%c $${total} `, style.total);
    console.log("\n\n%cGracias por usar el simulador.", "color: #8E2DE2; font-style: italic;");
}

// Función Principal: Iniciar Simulador

function iniciarSimulador() {
    console.clear(); 
    
    alert("¡Bienvenido al simulador de pedidos de La Boconna!");

    alert("Para una experiencia visual completa (con estilos y detalles), \npor favor abre la consola de desarrollador (presiona F12).");
    
    // Mensaje de bienvenida en consola.
    console.log("%c¡Bienvenido al Simulador de Pedidos de La Boconna!", style.banner);
    console.log("%c(Toda la actividad del pedido se registrará aquí)", style.default);
    console.log("\n");

    const textoDelMenu = generarTextoMenu();
    let seguirComprando = true;

    while (seguirComprando) {
        const resultado = agregarAlCarrito(textoDelMenu);

        if (resultado === false) {
            seguirComprando = false;
        } else {
            //
            seguirComprando = confirm("¿Desea agregar otro producto al carrito?");
            if (!seguirComprando) {
                console.log("%c[Compra Finalizada] %cEl usuario terminó de agregar productos.", 
                    "color: #8E2DE2; font-weight: bold;", 
                    style.default);
            }
        }
    }

    calcularYMostrarTotal();

    // Despedida.
    alert("Gracias por utilizar el simulador de La Boconna."); 
}

// Ejecución del Simulador.
iniciarSimulador();