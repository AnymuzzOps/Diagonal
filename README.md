# Carta gastronómica

Plantilla de sushi, rolls, handrolls, ceviches, promociones y bebidas con React, Vite y Tailwind CSS. La carta conserva sus categorías y el carrito permite ajustar cantidades, eliminar productos y revisar subtotales y total.

## Desarrollo

```bash
npm ci
npm run dev
npm run build
npm run preview
```

El catálogo se edita en `src/main.jsx`. Las imágenes ilustrativas generadas para el catálogo se sirven desde `public/menu/` y se cargan de forma diferida.

## Pedidos por WhatsApp

Configura `VITE_WHATSAPP_NUMBER` en `.env.local` o en el entorno de compilación. Usa un número autorizado con código de país, entre 8 y 15 dígitos y un signo `+` opcional. Este número es público en el sitio compilado. Sin un número configurado con el formato esperado, el carrito permanece operativo y la acción de envío queda desactivada.

## GitHub Pages

La configuración de Vite usa la ruta `/Diagonal/`. El flujo de GitHub Actions compila y publica `dist/` desde `main`; en la configuración de Pages se selecciona **GitHub Actions** como fuente. Para habilitar WhatsApp en ese entorno, define la variable de repositorio `VITE_WHATSAPP_NUMBER`.
