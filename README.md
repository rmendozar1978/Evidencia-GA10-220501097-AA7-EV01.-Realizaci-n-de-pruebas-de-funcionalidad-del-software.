# Librería Luz — Sitio web estático de prueba

**Evidencia SENA:** GA10-220501097-AA7-EV01 — Realización de pruebas de funcionalidad del software  
**Aprendiz:** [PENDIENTE: nombre del aprendiz]  
**Ficha:** [PENDIENTE: ficha]  
**Centro de formación:** [PENDIENTE: centro de formación]  
**Instructor:** [PENDIENTE: instructor]  
**Ciudad:** [PENDIENTE: ciudad]  
**Dominio:** [PENDIENTE: dominio]  
**Proveedor de hosting/dominio:** [PENDIENTE: proveedor de hosting/dominio]  
**Repositorio:** `https://github.com/rmendozar1978/Evidencia-GA10-220501097-AA7-EV01.-Realizaci-n-de-pruebas-de-funcionalidad-del-software.`

---

## 1. Descripción del proyecto

**Librería Luz** es un sitio web estático, responsivo y accesible construido con HTML5, CSS3 y JavaScript vanilla (sin frameworks ni proceso de compilación), diseñado como caso de estudio para prácticas de publicación tradicional (cPanel/FTP), despliegue en GitHub Pages y ejecución de pruebas funcionales.

### Funcionalidades principales
- Catálogo de 14 productos de demostración en `data/productos.json` (títulos, autores, códigos y precios en COP ficticios, con aviso visible en el sitio).
- Búsqueda por texto y filtrado por categorías en `catalogo.html`.
- Vista de detalle dinámica en `producto.html?id=...` con manejo de identificadores faltantes o inválidos.
- Carrito de compras persistente con `localStorage` (agregar, aumentar/disminuir cantidad, eliminar, vaciar y total en COP) y respaldo en memoria si `localStorage` no está disponible.
- Formulario de contacto en `contacto.html` con validación en cliente y mensaje de confirmación. **En hosting estático este formulario no envía correos electrónicos reales.** Como alternativa separada para hosting tradicional con PHP, se incluye `php/contacto.php` (no funcional en GitHub Pages).
- Botón de WhatsApp con enlace `https://wa.me/` (configurar `[PENDIENTE: número de WhatsApp]` en formato internacional sin signos).
- Política base de tratamiento de datos en `politica-datos.html` (con nota de validación obligatoria frente a la Ley 1581 de 2012) y página `404.html`.

---

## 2. Estructura de carpetas

```text
libreria-luz/
├── .gitignore
├── .htaccess
├── LICENSE
├── README.md
├── robots.txt
├── sitemap.xml
├── index.html
├── catalogo.html
├── producto.html
├── nosotros.html
├── contacto.html
├── politica-datos.html
├── 404.html
├── assets/
│   └── img/
│       ├── favicon.svg
│       ├── logo-libreria-luz.svg
│       ├── hero-lectura.svg
│       ├── libro-ficcion.svg
│       ├── libro-tecnico.svg
│       ├── libro-infantil.svg
│       └── papeleria.svg
├── css/
│   └── styles.css
├── data/
│   └── productos.json
├── js/
│   ├── app.js
│   ├── catalogo.js
│   ├── producto.js
│   └── contacto.js
├── php/
│   └── contacto.php
└── docs/
    ├── guia-despliegue.md
    ├── plan-pruebas-funcionales.md
    ├── informe-pruebas-funcionalidad.md
    └── GA10-220501097-AA7-EV01_Informe_Libreria_Luz.docx
```

---

## 3. Ejecución local (obligatorio usar servidor web)

**Aclaración técnica:** Abrir `index.html` haciendo doble clic desde el explorador de archivos (`file://`) puede impedir la carga de `data/productos.json` por restricciones de seguridad del navegador sobre `fetch()` en el protocolo `file://`. Por lo tanto, las pruebas locales deben ejecutarse siempre sobre un servidor HTTP local:

### Opción A — Python (Windows, macOS o Linux)
```bash
cd libreria-luz
python -m http.server 8000
```
Luego abra `http://localhost:8000` en su navegador. (En algunos sistemas Linux/macOS puede requerirse `python3 -m http.server 8000`).

### Opción B — Extensión Live Server en Visual Studio Code
1. Abra la carpeta `libreria-luz` en VS Code.
2. Haga clic derecho sobre `index.html` y seleccione **Open with Live Server**.

---

## 4. Aclaraciones obligatorias sobre despliegue y hosting

1. **Archivo `.htaccess`:** Solo aplica en servidores web Apache (como hosting compartido con cPanel). **GitHub Pages ignora por completo el archivo `.htaccess`.** Las reglas de redirección HTTP a HTTPS dentro de `.htaccess` están comentadas; actívelas únicamente después de verificar que el certificado SSL/TLS está instalado.
2. **HTTPS y cabeceras en GitHub Pages:** En GitHub Pages, la redirección automática a HTTPS se activa desde **Settings → Pages → Enforce HTTPS**. Además, GitHub Pages no permite definir cabeceras HTTP de seguridad personalizadas (como `Content-Security-Policy` o `X-Frame-Options` a nivel de servidor).
3. **Formulario de contacto y `php/contacto.php`:** El formulario en `contacto.html` valida en el navegador y muestra confirmación demostrativa sin enviar correos. El archivo `php/contacto.php` requiere un servidor con intérprete PHP y configuración de correo saliente; no se ejecuta en GitHub Pages.
4. **Marcadores pendientes:** Antes de publicar, reemplace los marcadores `[PENDIENTE: ...]` y `PENDIENTE-NUMERO-WHATSAPP` en HTML, `js/app.js`, `robots.txt` y `sitemap.xml`. Si usa GitHub Pages con dominio propio, cree un archivo `CNAME` en la raíz con una sola línea que contenga su dominio (por ejemplo, `www.su-dominio.com`).

---

## 5. Despliegue en GitHub Pages y cPanel/FTP

Consulte las instrucciones detalladas paso a paso (incluidos comandos Git, GitHub CLI `gh`, registros DNS `A`/`AAAA`/`CNAME` y carga por FTP/cPanel) en [docs/guia-despliegue.md](docs/guia-despliegue.md).

---

## 6. Cómo probar el aplicativo

1. Inicie el servidor local (`python -m http.server 8000`) y verifique que el catálogo y los productos destacados carguen sin errores en la consola del navegador (`F12`).
2. Ejecute todos los casos descritos en [docs/plan-pruebas-funcionales.md](docs/plan-pruebas-funcionales.md), incluyendo pruebas de DNS/SSL una vez publicado en línea, compatibilidad entre navegadores, vista móvil, Lighthouse y validadores del W3C.
