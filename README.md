# Nori & Lima

Proyecto de portafolio de diseño web para una marca gastronómica ficticia. Incluye una carta por categorías, un carrito accesible por teclado y una confirmación de pedido simulada. La demostración funciona en el navegador y no transmite pedidos ni procesa pagos.

## Desarrollo

```bash
npm ci
npm run dev
npm run build
npm run preview
```

La carta y los precios de demostración se editan en `src/menu.js`. Las imágenes de presentación están en `public/`.

El flujo de GitHub Actions compila el proyecto y publica `dist/` en GitHub Pages al actualizar la rama `main`. Para usarlo, selecciona **GitHub Actions** como fuente de publicación en la configuración de Pages.
