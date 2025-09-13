'use strict';

module.exports = {
  // i. Listar todos los productos de un proveedor específico
  async productosPorProveedor(ctx) {
    const proveedorId = ctx.params.id;

    const productos = await strapi.entityService.findMany('api::producto.producto', {
      filters: {
        proveedor: proveedorId,
      },
      populate: ['proveedor', 'categorias'],
    });

    return productos;
  },

  // ii. Consultar las categorías en las que está clasificado un producto
  async categoriasDeProducto(ctx) {
    const productoId = ctx.params.id;

    const producto = await strapi.entityService.findOne('api::producto.producto', productoId, {
      populate: ['categorias'],
    });

    if (!producto) {
      return ctx.notFound('Producto no encontrado');
    }

    return producto.categorias;
  },

  // iii. Ver todos los productos que pertenecen a una categoría específica
  async productosPorCategoria(ctx) {
    const categoriaId = ctx.params.id;

    const productos = await strapi.entityService.findMany('api::producto.producto', {
      filters: {
        categorias: {
          id: categoriaId,
        },
      },
      populate: ['categorias', 'proveedor'],
    });

    return productos;
  },

  // iv. Listar los productos que pertenecen a múltiples categorías
  async productosEnMultiplesCategorias(ctx) {
    const productos = await strapi.entityService.findMany('api::producto.producto', {
      populate: ['categorias'],
    });

    const filtrados = productos.filter((producto) => producto.categorias.length > 1);

    return filtrados;
  },

  // v. Obtener información detallada de un proveedor junto con sus productos
  async proveedorConProductos(ctx) {
    const proveedorId = ctx.params.id;

    const proveedor = await strapi.entityService.findOne('api::proveedor.proveedor', proveedorId, {
      populate: ['productos', 'productos.categorias'],
    });

    if (!proveedor) {
      return ctx.notFound('Proveedor no encontrado');
    }

    return proveedor;
  },
};
