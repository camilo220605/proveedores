/**
 * proveedor router
 */

import { factories } from '@strapi/strapi';
export default {
  routes: [
    {
      method: 'GET',
      path: '/proveedores/:nombre/productos',
      handler: 'proveedor.getProductosByProveedor',
      config: {
        auth: false, // cámbialo a true si quieres que requiera token
      },
    },
    {
      method: 'GET',
      path: '/proveedores/:nombre/detalle',
      handler: 'proveedor.getDetalleProveedor',
      config: {
        auth: false,
      },
    },
    {
      method: 'POST',
      path: '/proveedores',
      handler: 'proveedor.create', // tu create con validaciones
      config: {
        auth: false,
      },
    },
  ],
};
