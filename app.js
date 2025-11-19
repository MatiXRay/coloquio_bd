const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());


//conexión con mongod
mongoose.connect('mongodb://localhost:27017/tienda_frutas')
    .then(() => console.log('Se conecto a mongodb'))
    .catch(e => console.error('ERROR, no se pudo conectar', e));


const ProductSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    precio: { type: Number, required: true },
    stock: { type: Number, required: true },
    actualizacion: { type: Date, default: Date.now }
});

const Producto = mongoose.model('Product', ProductSchema)

async function procesarProducto(dato) {
    const { id, nombre, precio, stock } = dato;

    //update, cuando id != 0
    if (id && id !== 0 && id !== '0') {
        const productoActualizado = await Producto.findByIdAndUpdate(
            id,
            { nombre, precio, stock, actualizacion: new Date() },
            { new: true }
        );
        return productoActualizado;


    } else {
        //insert, cuando id = 0
        const nuevoProducto = new Producto({ nombre, precio, stock });

        await nuevoProducto.save();
        return nuevoProducto;
    }
}


app.post('/api/producto', async (req, res) => {
    try {
        const resultado = await procesarProducto(req.body);

        res.status(200).json({ mensaje: 'se actualizo el producto', detalle: resultado })
    } catch (error) {
        res.status(500).json({ mensaje: 'ERROR', detalle: error, message })
    }
});

app.listen(3000, () => {
    console.log('http://localhost:3000');
});