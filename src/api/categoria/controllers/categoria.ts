import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::categoria.categoria', ({ strapi }) => ({
  async getProductosByCategoria(ctx) {
    try {
      const { nombre } = ctx.params;

      // Buscar la categoría por nombre
      const categoria = await strapi.db.query("api::categoria.categoria").findOne({
        where: { nombre },
        populate: ["productos", "productos.proveedor"],
      });

      if (!categoria) {
        return ctx.notFound("Categoría no encontrada");
      }

      ctx.body = categoria.productos;
    } catch (err) {
      ctx.throw(500, err);
    }
  },
}));
