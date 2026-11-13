# Zapp · Landing

Página de presentación de Zapp, el marketplace de oficios: muestra cómo funciona la app para
clientes y para profesionales, y lleva a registrarse o a descargarla.

Hecha con Vue 3 y Vite. Los estilos son propios (sin librerías) y usan los mismos colores y
tipografías que la app.

## Cómo correrla

Requiere Node 18 o más nuevo.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # arma la página en dist/
npm run preview   # sirve lo armado en dist/
```

## Variables de entorno

Van en un archivo `.env.local` (no se sube al repo) o en la configuración del hosting.

| Variable | Para qué |
|---|---|
| `VITE_APP_URL` | Dirección de la app (PWA). "Publicar trabajo" lleva al registro como cliente (y al terminar, a publicar el trabajo), "Crear mi perfil" al registro como profesional, "Ingresar a la app" al inicio de sesión y el botón de iPhone a la pantalla "Instalá la aplicación" de la app (`/install`). Sin ella, esos botones bajan a la zona de descarga de la landing. |
| `VITE_SITE_URL` | Opcional. Dirección pública de la landing, para la vista previa al compartir el link (WhatsApp, redes). En Vercel no hace falta: se toma sola. |

## Dónde está cada cosa

- `src/content.js`: todos los textos de la página, para clientes y para profesionales (incluye los números y los rubros).
- `src/config.js`: los links a la app y al APK.
- `src/components/`: una sección por archivo (`NavBar`, `HeroSection`, `HowItWorksSection`…).
  En `pantallas/` están las pantallas de la app que se ven dentro del celular del inicio, con
  sus estilos en `pantalla-app.css`.
- `src/style.css`: colores, tipografías y estilos generales.
- `src/assets/imgs/`: imágenes que usa el código, ordenadas por uso (`logo/`, `fondos/`, `personas/`: las fotos del testimonio y de la pantalla del celular).
  El ícono de la pestaña es `logo/logo-zapp.svg`.
- `src/assets/imgs/iconos/`: los íconos, un archivo SVG por ícono y color (`plomeria-azul.svg`,
  `chat-blanco.svg`…). Se usan con el componente `AppIcon` (`<AppIcon name="chat" color="blanco" />`).
- `public/`: archivos que se publican con nombre fijo: la imagen para compartir (`og-image.png`, 1200 × 630) y el APK de Android.

## Clientes y profesionales

Arriba se elige "Para clientes" o "Para profesionales" y cambia el contenido de toda la página.
La versión para profesionales tiene su propio link: `?para=profesionales`.

## Actualizar el APK de Android

Reemplazar `public/zapp.apk` por la versión nueva, con el mismo nombre, y publicar. El botón
"Descargá el APK para Android" descarga ese archivo.

## Publicación

Vercel la publica desde este repositorio de GitHub y la arma con `npm run build`. En su
configuración tiene que estar `VITE_APP_URL` con la dirección de la app.

## Créditos

- Íconos: trazos basados en [Lucide](https://lucide.dev) (licencia ISC), los mismos que usa la app.
- Logo de Apple del botón de descarga: [Font Awesome Free](https://fontawesome.com) 6.5.1 (licencia CC BY 4.0).
