import axios from 'axios';

const API_URL = 'https://swifttask.tech/universidad/api/productos';

export const predecirDemanda = async (datosProducto: any) => {
    const response = await axios.post(`${API_URL}/predict`, datosProducto);
    return response.data;
};

export const obtenerProductos = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const agregarProducto = async (producto: any) => {
    const productoConvertido = {
        nombre: producto.nombre,
        precio: producto.precio,
        stockActual: producto.stock_actual,       
        ventas7d: producto.ventas_7d,              
        descuentoPct: producto.descuento_pct,     
        temporada: producto.temporada,
        diasSinReabastecer: producto.dias_sin_reabastecer, 
        ratingProducto: producto.rating_producto, 
        sku: producto.sku
    };
    
    const response = await axios.post(API_URL, productoConvertido);
    return response.data;
};
