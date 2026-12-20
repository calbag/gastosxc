# GastosXC v11.0 — Guía de publicación e instalación

GastosXC es el mismo cuaderno de gastos (v10.5), ahora instalable como app (PWA). Agrega:

- Nombre e ícono propios.
- Funciona sin internet.
- Botón **Ajustes → Buscar actualización**: la app nunca se actualiza sola.

Los registros siguen viviendo solo en cada teléfono. En GitHub solo se publica el código.

## Archivos

```
gastosxc/
├─ index.html              ← la app (v10.5 + PWA)
├─ sw.js                   ← service worker (copia offline + actualización a demanda)
├─ manifest.webmanifest    ← nombre, colores e íconos de la app
├─ version.json            ← la versión publicada (lo lee "Buscar actualización")
└─ icons/
   ├─ icon-192.png
   ├─ icon-512.png
   ├─ maskable-512.png     ← ícono con fondo, para Android
   ├─ apple-touch-icon.png
   └─ favicon-32.png
```

`GUIA-GastosXC.md` (este archivo) no hace falta subirlo.

---

## Parte 1 — Preparar la PC con Windows 10 (una sola vez)

1. Descarga el **.zip** de GastosXC y descomprímelo en `C:\GastosXC\`: clic derecho → *Extraer todo…*.
2. Revisa que dentro esté la carpeta `gastosxc` con los archivos de arriba, incluida la subcarpeta `icons`.
3. Usa **Chrome** o **Edge** para todo lo que sigue. Ahí funciona arrastrar carpetas a GitHub.

No necesitas instalar Git ni nada más: todo se hace desde la página de GitHub.

## Parte 2 — Crear la cuenta de GitHub (una sola vez)

1. Entra a **github.com** → *Sign up*. Usa tu correo personal, crea una contraseña y elige un usuario.
   - El usuario aparecerá en la URL de la app, por ejemplo `carlosxc.github.io`. Elige uno que te guste.
2. Confirma el correo con el código que te llega.
3. Oculta tu correo en lo que publiques: foto de perfil (arriba a la derecha) → **Settings** → **Emails** → marca **Keep my email addresses private**.
4. Recomendado: **Settings → Password and authentication** → activa la verificación en dos pasos.

## Parte 3 — Crear el repositorio y subir los archivos

1. Arriba a la derecha, en **+**, elige **New repository**.
2. Llena el formulario:
   - **Repository name:** `gastosxc` (en minúsculas; será parte de la URL).
   - **Public** (en el plan gratis, Pages solo funciona con repositorios públicos).
   - No marques README, .gitignore ni licencia.
   - **Create repository**.
3. En la página del repositorio vacío, da clic en el enlace **uploading an existing file**. Si ya tiene archivos, usa **Add file → Upload files**.
4. Abre `C:\GastosXC\gastosxc\` en el Explorador, selecciona **todo su contenido** (no la carpeta `gastosxc` misma) y arrástralo al recuadro de GitHub:
   - `index.html`, `sw.js`, `manifest.webmanifest`, `version.json` y la carpeta `icons`.
5. Espera a que aparezcan todos en la lista. Debe verse `icons/icon-192.png`, etc.
6. Abajo, en *Commit changes*, escribe `GastosXC v11.0` → **Commit changes**.
7. Revisa que en la raíz del repositorio estén `index.html`, `sw.js`, `manifest.webmanifest`, `version.json` y la carpeta `icons`.
   - Si quedaron dentro de una carpeta `gastosxc/`, arrastraste la carpeta en lugar de su contenido. Bórralos y repite el paso 4.

## Parte 4 — Activar GitHub Pages

1. En el repositorio: **Settings** (pestaña de arriba) → menú izquierdo **Pages**.
2. En **Build and deployment** configura:
   - **Source:** *Deploy from a branch*.
   - **Branch:** `main` y carpeta `/ (root)` → **Save**.
3. Espera de 1 a 3 minutos. Puedes ver el avance en la pestaña **Actions**: cuando el círculo se pone en verde ✓, ya está.
4. Regresa a **Settings → Pages**. Arriba aparece *Your site is live at* `https://TUUSUARIO.github.io/gastosxc/`.
5. Abre esa URL en Chrome de la PC. Debe cargar GastosXC.
   - Si sale 404, espera un par de minutos y recarga con **Ctrl+F5**.

**Revisión opcional en la PC:** con la app abierta, presiona **F12** → pestaña **Application**:
- **Manifest:** nombre *GastosXC*, los íconos y ningún error en rojo.
- **Service workers:** `sw.js` en estado *activated and is running*.

No instales la app en la PC, salvo que quieras otro cuaderno aparte: sus datos no se comparten con los teléfonos.

## Parte 5 — ANTES de instalar: respaldo del HTML actual (en cada teléfono)

La app nueva vive en otra dirección y **no ve** los datos del HTML actual. Se pasan con el respaldo:

1. Abre el **cuaderno actual (v10.5)** como siempre.
2. **Ajustes → Respaldo completo → Descargar respaldo**.
3. Se guarda `respaldo_gastos_AAAA-MM-DD.json` en **Descargas**.
4. Apunta cuántos registros y qué total muestra la línea de arriba del cuaderno, con los filtros limpios. Te servirán para comparar.
5. **No borres el HTML viejo** todavía.

Hazlo en los dos teléfonos: cada uno respalda y restaura **su propio** cuaderno.

## Parte 6 — Instalar GastosXC en Android

1. En el teléfono abre **Chrome** (no otro navegador) y entra a `https://TUUSUARIO.github.io/gastosxc/`.
2. Espera a que cargue por completo, unos segundos.
3. Abre el menú **⋮** (arriba a la derecha) y elige **Instalar app**.
   - En algunas versiones dice **Agregar a la pantalla principal → Instalar**.
4. Confirma con **Instalar**. Android crea la app **GastosXC** con el ícono de la cartera, en el cajón de apps y en la pantalla de inicio.
5. Ábrela **desde el ícono**, no desde Chrome. Debe abrir en pantalla completa, sin barra de dirección.
   - Si en lugar de "Instalar app" solo aparece un acceso directo, cierra Chrome por completo, vuelve a abrir la URL y espera unos segundos antes de abrir el menú.

## Parte 7 — Pasar los datos a GastosXC

1. En **GastosXC**: **Ajustes → Respaldo completo → Restaurar**.
2. Elige el `.json` de la Parte 5 (en Descargas).
3. Debe salir *"Respaldo restaurado: N registros"*. Se restauran también las categorías, los métodos de pago, el usuario por defecto y los gastos personales.
4. Compara el número de registros y el total con lo que apuntaste.
5. Prueba que todo funcione:
   - Agrega un gasto de prueba y bórralo.
   - Selecciona uno y entra a **Enviar → A tu pareja**: debe abrirse el menú de compartir (puedes cancelar).
   - Pon el teléfono en **modo avión** y abre GastosXC: debe abrir igual.
6. Repite las Partes 5 a 7 en el otro teléfono.
7. Usen GastosXC un par de semanas. Cuando estén seguros, borren el HTML viejo y su acceso directo.

---

## Parte 8 — Cómo publicar una actualización (a futuro)

1. Edita `index.html` en VS Code.
2. Sube la versión en **tres lugares**, con el mismo texto, por ejemplo `v11.1`:
   - `index.html` → `const APP_VERSION = 'v11.1';`
   - `sw.js` → `const VERSION = 'v11.1';`
   - `version.json` → `"version": "v11.1"` y, en `"notas"`, lo que cambió (se le muestra al usuario).
3. En GitHub: **Add file → Upload files** → arrastra los archivos cambiados. Los reemplaza.
4. Escribe `GastosXC v11.1` → **Commit changes**. Espera el ✓ verde en **Actions** y unos **10 minutos** más, por la caché de GitHub.
5. En cada teléfono:
   - Primero descarga un respaldo.
   - Luego **Ajustes → Buscar actualización** → confirma. La app se recarga sola con la versión nueva. Los registros no se tocan.

Detalles:

- Si un archivo nuevo se agrega a la app (otra imagen, otro .js), agrégalo también a la lista `ARCHIVOS` de `sw.js`.
- Mientras nadie toque *Buscar actualización*, los teléfonos siguen con su versión. Aunque el sitio ya tenga una más nueva, no se actualizan solos.
- **Nunca cambies la URL ni el nombre del repositorio.** Si la URL cambia, Android la toma como otra app con almacenamiento vacío, y habría que repetir respaldo y restauración.

## Parte 9 (opcional) — Apagar el sitio entre actualizaciones

La app instalada funciona igual con el sitio apagado.

- **Apagar:** *Settings → Pages* → en la parte de arriba, **Unpublish site**. Si no aparece, en **Source** elige *None*.
  - El repositorio sigue siendo **público** (solo código, sin datos).
- **Volver a prender:** *Settings → Pages* → *Deploy from a branch* → `main` / `(root)` → Save. Sale con la **misma URL**.
- Con el sitio apagado, *Buscar actualización* dice "No hay actualización disponible". Es normal.
- Riesgo: si alguien borra los datos de Chrome o del sitio en el teléfono, se pierden la copia de la app y los registros. Para reinstalar habría que prender el sitio. Por eso, respaldos frecuentes.

## Probar cambios en la PC antes de publicar (opcional)

1. En VS Code instala la extensión **Live Server** (Ritwick Dey).
2. Abre la carpeta `C:\GastosXC\gastosxc` → clic derecho en `index.html` → **Open with Live Server**.
3. Se abre en `http://127.0.0.1:5500/` con service worker funcionando. Los datos de esa prueba son independientes de los teléfonos.
