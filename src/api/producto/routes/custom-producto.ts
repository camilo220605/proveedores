export default {
  routes: [
    {
      method: "GET",
      path: "/productos/:nombre/categorias",
      handler: "producto.getCategoriasByProducto",
      config: {
        auth: false, // ponlo en true si quieres protegerlo
      },
    },
    {
      method: "GET",
      path: "/productos/multi-categorias",
      handler: "producto.getProductosMultiCategorias",
      config: {
        auth: false,
      },
    },
  ],
};
