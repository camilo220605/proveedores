export default {
  routes: [
    {
      method: "GET",
      path: "/categorias/:nombre/productos",
      handler: "categoria.getProductosByCategoria",
      config: {
        auth: false,
      },
    },
  ],
};
