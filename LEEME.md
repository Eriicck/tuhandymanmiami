# Tu Handyman Miami: web en Astro

## Dónde se cambia cada cosa

| Quiero cambiar…                         | Archivo                    |
|-----------------------------------------|----------------------------|
| Teléfono, WhatsApp, zonas, horarios, Instagram | `src/data/negocio.ts` |
| Trabajos del portafolio (texto y fotos) | `src/data/proyectos.ts`    |
| Servicios                               | `src/data/servicios.ts`    |
| Fotos                                   | carpeta `src/assets/fotos` |
| Colores y tipografía                    | `src/styles/global.css`    |
| Dirección final de la web               | archivo `.env`             |

Para agregar un trabajo: copia una foto en `src/assets/fotos`, copia un bloque `{ ... }` en
`proyectos.ts` y cambia sus datos. La web arma sola su página y su categoría.

## 1. Verla en tu computadora

Se hace **una sola vez** por computadora: instalar [Node.js](https://nodejs.org) (versión LTS).

Abre una terminal **dentro de la carpeta del proyecto** (en VS Code: menú *Terminal → New Terminal*)
y corre:

```powershell
npm install
```

```powershell
npm run dev
```

Abre en el navegador la dirección que aparece (normalmente http://localhost:4321).
Para apagarla: `Ctrl + C` en esa terminal.

## 2. Publicarla en Netlify

1. Sube el proyecto a GitHub (con la rama `astro`).
2. Entra a [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project** → elige el repositorio.
3. En **Branch to deploy** elige `astro`. El resto ya lo lee del archivo `netlify.toml`.
4. En **Site configuration → Environment variables** agrega:
   `PUBLIC_SITE_URL` = la dirección final (ej. `https://tuhandymanmiami.com`).
5. **Deploy**. Cada vez que subas cambios a GitHub, Netlify la actualiza sola.

## 3. Conectar el dominio

1. En Netlify: **Domain management → Add a domain** → escribe tu dominio.
2. Netlify te muestra unos datos (registros DNS). Cópialos en la web donde compraste el dominio
   (GoDaddy, Namecheap, etc.), en la sección **DNS**.
3. Espera entre unos minutos y 24 h. Netlify activa el candado (https) solo.
4. Actualiza `PUBLIC_SITE_URL` en Netlify con el dominio nuevo y vuelve a publicar.
