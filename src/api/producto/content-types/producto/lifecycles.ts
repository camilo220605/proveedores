import { errors } from '@strapi/utils';
const { ValidationError } = errors;

export default {
  async beforeCreate(event) {
    const { data } = event.params;

    const sinProveedor = !data.proveedor;
    const sinCategoria =
      !data.categorias ||
      (
        (!data.categorias.connect || data.categorias.connect.length === 0) &&
        (!data.categorias.set || data.categorias.set.length === 0)
      );

    // Caso combinado
    if (sinProveedor && sinCategoria) {
      throw new ValidationError("Cada producto debe estar asociado a un proveedor y al menos a una categoría.");
    }

    // Caso individual
    if (sinProveedor) {
      throw new ValidationError("Cada producto debe estar asociado a un proveedor.");
    }

    if (sinCategoria) {
      throw new ValidationError("Cada producto debe estar asociado al menos a una categoría.");
    }

    // 🚨 Regla de negocio iii: cada producto solo puede tener un proveedor
    if (data.proveedor.connect && data.proveedor.connect.length > 1) {
      throw new ValidationError("Un producto solo puede tener un proveedor.");
    }
  },

  async beforeUpdate(event) {
    const { data } = event.params;

    const sinProveedor = data.proveedor === null || data.proveedor === undefined;
    const sinCategoria =
      data.hasOwnProperty("categorias") &&
      (
        (!data.categorias.connect || data.categorias.connect.length === 0) &&
        (!data.categorias.set || data.categorias.set.length === 0)
      );

    if (sinProveedor && sinCategoria) {
      throw new ValidationError("Un producto no puede quedar sin proveedor ni categorías.");
    }

    if (sinProveedor) {
      throw new ValidationError("Un producto no puede quedar sin proveedor.");
    }

    if (sinCategoria) {
      throw new ValidationError("Un producto no puede quedar sin categorías.");
    }

    // 🚨 Regla de negocio iii en update
    if (data.proveedor?.connect && data.proveedor.connect.length > 1) {
      throw new ValidationError("Un producto solo puede tener un proveedor.");
    }
  }
};
