export default {
  routes: [
    {
      method: "GET",
      path: "/categorias/:id/productos",
      handler: "categoria.getProductosByCategoria",
      config: {
        auth: false, // cámbialo a true si quieres requerir login
      },
    },
  ],
};
