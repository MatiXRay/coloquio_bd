const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '03534530mM',
    database: 'ejemplo_parcial'
});

async function guardarProducto(datos) {
    try {
        const idProducto = datos.id || 0;

        const [result] = await pool.execute(
            'CALL sp_cargar_producto(?,?,?,?)', [idProducto, datos.nombre, datos.precio, datos.stock]
        );

        console.log(`Se guardo: ${datos.nombre}`);
    }
    catch (error) {
        console.error('ERROR', error.message);
    }

}


async function registrarProducto() {
    // CASO 1: Insertar nuevo (No enviamos ID, o enviamos 0)
    await guardarProducto({
        nombre: 'Uva',
        precio: 2200.00,
        stock: 80
    });


    // CASO 2: Editar existente (Digamos que la Banana es ID 1)
    // Le cambiamos el precio y el stock
    console.log("Actualizar id:1");
    await guardarProducto({
        id: 1,
        nombre: 'Banana Cubana premium',
        precio: 1800.00,
        stock: 5
    });

    // Cerramos conexión al terminar
    await pool.end();
}
registrarProducto();