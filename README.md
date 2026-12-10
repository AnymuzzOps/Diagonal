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

Usa Node.js 22.12 o superior. El flujo `.github/workflows/deploy.yml` se ejecuta en `main` y admite ejecución manual. Toma la URL y la ruta base de GitHub Pages mediante `actions/configure-pages`, instala con `npm ci`, compila con `npm run build`, y publica `dist/`.

En el repositorio que vayas a publicar, selecciona **Settings → Pages → Build and deployment → Source → GitHub Actions** antes del primer despliegue. Si el primer flujo ya se ejecutó y falló, vuélvelo a ejecutar desde **Actions → Deploy to GitHub Pages → Run workflow**, seleccionando `main`. Para habilitar WhatsApp, configura la variable de repositorio `VITE_WHATSAPP_NUMBER` en **Settings → Secrets and variables → Actions → Variables**.

### Validar la compilación como sitio de proyecto

```bash
npm ci
PAGES_URL=https://benjaminacm.github.io/Sushi/ npm run build
npm run preview -- --base /Sushi/
```

Abre `http://localhost:4173/Sushi/`. Para desarrollo normal, `npm run dev` sirve el sitio en la raíz de localhost. La URL de Pages solo se necesita al compilar para ese alojamiento.

### Trasladar el proyecto a Sushi

Desde la raíz de una copia de esta versión, crea un ZIP con los archivos versionados. Incluye los archivos ocultos, el workflow y los recursos locales.

```bash
git archive --format=zip --output=../Sushi-fuente.zip HEAD
```

- **Si el repositorio de destino está vacío**, descomprime el ZIP en una carpeta nueva. Desde esa carpeta, ejecuta:

  ```bash
  git init -b main
  git add -A
  git commit -m "Importa la carta de sushi"
  git remote add origin https://github.com/benjaminacm/Sushi.git
  git push -u origin main
  ```

- **Si Sushi ya tiene historial**, trabaja desde un clon limpio y abre una rama de importación. Restaura el árbol exacto de la versión preparada para retirar también archivos y workflows versionados que hayan quedado del intento anterior. Revisa el diff antes de subir la rama.

  ```bash
  git clone https://github.com/benjaminacm/Sushi.git Sushi-importacion
  cd Sushi-importacion
  git switch -c importar-carta
  git fetch https://github.com/AnymuzzOps/Diagonal.git prepara-migracion-sushi
  git restore --source=FETCH_HEAD --staged --worktree -- .
  git diff --cached --stat
  git commit -m "Importa la carta preparada para GitHub Pages"
  git push -u origin importar-carta
  ```

  Abre un PR de `importar-carta` a `main` y fusiónalo tras la revisión. Si la rama principal del destino tiene otro nombre, ajusta la rama de destino y el filtro `on.push.branches` del workflow.

Una vez que el flujo **Deploy to GitHub Pages** termine correctamente en Sushi, abre `https://benjaminacm.github.io/Sushi/` y comprueba la carta y el carrito.
