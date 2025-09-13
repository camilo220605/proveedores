/**
 * producto controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::producto.producto', ({ strapi }) => ({

  // 📌 Crear producto con nombres de proveedor y categorías
  async create(ctx) {
    try {
      const { data } = ctx.request.body;

      const productData = { ...data };

      // Validar regla de negocio: solo un proveedor
      if (productData.proveedor) {
        const proveedoresNombres = Array.isArray(productData.proveedor)
          ? productData.proveedor
          : [productData.proveedor];

        if (proveedoresNombres.length > 1) {
          return ctx.badRequest("Un producto solo puede tener un proveedor.");
        }
      }

      // Buscar categoría por nombre
      if (productData.categorias && productData.categorias.length > 0) {
        const categoriaNombre = productData.categorias[0];

        const categorias = await strapi.entityService.findMany("api::categoria.categoria", {
          filters: { nombre: categoriaNombre }
        });

        if (categorias && categorias.length > 0) {
          productData.categorias = { connect: [categorias[0].id] };
        } else {
          return ctx.badRequest(`Categoría "${categoriaNombre}" no encontrada`);
        }
      }

      // Buscar proveedor por nombre
      if (productData.proveedor) {
        const proveedorNombre = Array.isArray(productData.proveedor)
          ? productData.proveedor[0]
          : productData.proveedor;

        const proveedores = await strapi.entityService.findMany("api::proveedor.proveedor", {
          filters: { nombre: proveedorNombre }
        });

        if (proveedores && proveedores.length > 0) {
          productData.proveedor = { connect: [proveedores[0].id] };
        } else {
          return ctx.badRequest(`Proveedor "${proveedorNombre}" no encontrado`);
        }
      }

      // Crear producto
      const producto = await strapi.entityService.create("api::producto.producto", {
        data: productData,
        populate: ["categorias", "proveedor"]
      });

      return ctx.send({ data: producto });

    } catch (err) {
      ctx.throw(500, err);
    }
  },

  // 📌 Obtener categorías por NOMBRE del producto
  async getCategoriasByProducto(ctx) {
    try {
      const { nombre } = ctx.params;

      const productos: any[] = await strapi.entityService.findMany("api::producto.producto", {
        filters: { nombre: { $eq: nombre } },
        populate: ["categorias"],
      });

      if (!productos || productos.length === 0) {
        return ctx.notFound(`Producto con nombre "${nombre}" no encontrado`);
      }

      ctx.body = productos[0].categorias || [];
    } catch (err) {
      ctx.throw(500, err);
    }
  },

  // 📌 Productos con múltiples categorías
  async getProductosMultiCategorias(ctx) {
    try {
      const productos: any[] = await strapi.entityService.findMany("api::producto.producto", {
        populate: ["categorias", "proveedor"],
      });

      const filtrados = productos.filter(
        (p: any) => p.categorias && p.categorias.length > 1
      );

      ctx.body = filtrados;
    } catch (err) {
      ctx.throw(500, err);
    }
  },

}));
