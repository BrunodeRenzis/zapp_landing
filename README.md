# Zapp · Landing

> Página de presentación de Zapp, el marketplace de servicios del hogar. Muestra cómo funciona la app para clientes y para profesionales, y lleva a registrarse o a descargarla. Se ve bien en el celular y en la computadora.

**Dirección:** `<completar>`

Los botones llevan a la **app** (`zapp-pwa`). En el README de la app está la guía completa para probar Zapp, con todas las cuentas de prueba.

---

## 🧭 Guía para probarla

### 1. Levantarla

Requiere **Node.js 18 o más nuevo**.

1. Para que los botones lleven a la app corriendo en local, creá un archivo **`.env.local`** en esta carpeta con esta línea:

   ```
   VITE_APP_URL=http://localhost:5173
   ```

   Sin ese archivo, la página anda igual, pero los botones bajan a la zona de descarga en vez de abrir la app.

2. Instalá y levantá:

   ```bash
   npm install
   npm run dev -- --port 5175
   ```

Se abre en **http://localhost:5175**. Se usa otro puerto porque el 5173 es el de la app y el 5174, el del backoffice.

### 2. Qué mirar

| Qué | Dónde | Qué pasa |
|---|---|---|
| Cambiar de público | Arriba: **Para clientes** / **Para profesionales** | Cambia el contenido de toda la página. La versión para profesionales tiene su propio link: `?para=profesionales`. |
| Publicar un trabajo | **Publicar trabajo** | Abre el registro de la app como cliente y, al terminar, la pantalla para publicar el trabajo. |
| Sumarse como profesional | **Crear mi perfil** | Abre el registro de la app como profesional. |
| Entrar con una cuenta | **Ingresar a la app** | Abre el inicio de sesión de la app. |
| Instalar la app | **Descargá el APK para Android** / botón de iPhone | Descarga la app Android, o abre en la app los pasos para instalarla en iPhone. |

---

## 🧩 Cómo está hecha

Vue 3 y Vite, con estilos propios (sin librerías) y los mismos colores y tipografías que la app. Todos los textos están en un solo archivo, `src/content.js`, para clientes y para profesionales.

---

## 🛠️ Notas para desarrollo

```bash
npm run build      # arma la página en dist/
npm run preview    # sirve lo armado en dist/
```

| Variable | Para qué |
|---|---|
| `VITE_APP_URL` | Dirección de la app. De ahí salen los links de los botones. |
| `VITE_SITE_URL` | Opcional. Dirección pública de la landing, para la vista previa al compartir el link. En Vercel se toma sola. |

**Dónde está cada cosa**

- `src/content.js`: todos los textos de la página.
- `src/config.js`: los links a la app y al APK.
- `src/components/`: una sección por archivo; en `pantallas/` están las pantallas de la app que se ven dentro del celular del inicio.
- `src/style.css`: colores, tipografías y estilos generales.
- `src/assets/imgs/`: imágenes e íconos (un SVG por ícono y color).
- `public/`: la imagen para compartir (`og-image.png`) y el APK de Android (`zapp.apk`).

**Actualizar el APK:** reemplazar `public/zapp.apk` por la versión nueva, con el mismo nombre, y publicar.

**Publicación:** Vercel la publica desde este repositorio y la arma con `npm run build`. En su configuración tiene que estar `VITE_APP_URL` con la dirección de la app.

**Créditos:** íconos basados en [Lucide](https://lucide.dev) (licencia ISC), los mismos que usa la app; logo de Apple del botón de descarga de [Font Awesome Free](https://fontawesome.com) 6.5.1 (licencia CC BY 4.0).

---

*Proyecto académico — Da Vinci. Marketplace Zapp (app, backoffice y landing). Bruno de Renzis - Axel Ian Cuz - Ricardo Farizano - Santiago Altamirano*
