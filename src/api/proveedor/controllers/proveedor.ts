import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::proveedor.proveedor', ({ strapi }) => ({

  // 🔹 Crear proveedor con validaciones
  async create(ctx) {
    const { email, telefono, productos, ...rest } = ctx.request.body.data;

    // 1. Validar unicidad de email o teléfono
    const existente = await strapi.db.query('api::proveedor.proveedor').findOne({
      where: {
        $or: [{ email }, { telefono }],
      },
    });

    if (existente) {
      return ctx.badRequest('Ya existe un proveedor con ese correo o teléfono');
    }

    // 2. Resolver productos por nombre → IDs
    let productosIds: number[] = [];
    if (productos && productos.length > 0) {
      const encontrados = await strapi.db.query('api::producto.producto').findMany({
        where: { nombre: { $in: productos } },
        select: ['id'],
      });

      productosIds = encontrados.map((p) => p.id);

      if (productosIds.length !== productos.length) {
        return ctx.badRequest('Uno o más productos no existen en la base de datos');
      }
    }

    // 3. Crear proveedor
    const nuevoProveedor = await strapi.entityService.create('api::proveedor.proveedor', {
      data: {
        ...rest,
        email,
        telefono,
        productos: productosIds.length > 0 ? productosIds : undefined,
      },
    });

    return ctx.created(nuevoProveedor);
  },

  // 🔹 Obtener productos de un proveedor por nombre
  async getProductosByProveedor(ctx) {
    try {
      const { nombre } = ctx.params;

      const proveedor = await strapi.db.query('api::proveedor.proveedor').findOne({
        where: { nombre },
      });

      if (!proveedor) {
        return ctx.notFound('Proveedor no encontrado');
      }

      const productos = await strapi.entityService.findMany('api::producto.producto', {
        filters: { proveedor: { id: proveedor.id } },
        populate: ['categorias', 'proveedor'],
      });

      ctx.body = productos;
    } catch (err) {
      ctx.throw(500, err);
    }
  },

  // 🔹 Obtener detalle de proveedor sin productos
  async getDetalleProveedor(ctx) {
    try {
      const { nombre } = ctx.params;

      const proveedor = await strapi.db.query('api::proveedor.proveedor').findOne({
        where: { nombre },
      });

      if (!proveedor) {
        return ctx.notFound('Proveedor no encontrado');
      }

      ctx.body = proveedor;
    } catch (err) {
      ctx.throw(500, err);
    }
  },

}));
