module.exports = {
    routes: [
      {
        method: 'GET',
        path: '/proveedores/:id/productos',
        handler: 'proveedor.productosPorProveedor',
        config: {
          policies: [],
          auth: false,
        },
      },
      {
        method: 'GET',
        path: '/productos/:id/categorias',
        handler: 'proveedor.categoriasDeProducto',
        config: {
          policies: [],
          auth: false,
        },
      },
      {
        method: 'GET',
        path: '/categorias/:id/productos',
        handler: 'proveedor.productosPorCategoria',
        config: {
          policies: [],
          auth: false,
        },
      },
      {
        method: 'GET',
        path: '/productos-multicategoria',
        handler: 'proveedor.productosEnMultiplesCategorias',
        config: {
          policies: [],
          auth: false,
        },
      },
      {
        method: 'GET',
        path: '/proveedor-detalle/:id',
        handler: 'proveedor.proveedorConProductos',
        config: {
          policies: [],
          auth: false,
        },
      },
    ],
  };
  