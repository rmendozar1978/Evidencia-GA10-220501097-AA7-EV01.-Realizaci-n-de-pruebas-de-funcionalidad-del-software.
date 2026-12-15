# Guía paso a paso de instalación de plataforma y despliegue — Librería Luz

**Evidencia:** GA10-220501097-AA7-EV01  
**Aprendiz:** [PENDIENTE: nombre del aprendiz]  
**Ficha:** [PENDIENTE: ficha]  
**Dominio objetivo:** [PENDIENTE: dominio]  
**Proveedor de hosting/dominio:** [PENDIENTE: proveedor de hosting/dominio]  
**Fecha de trabajo:** [PENDIENTE: fecha de trabajo]

> **Nota sobre vigencia:** Los precios, planes gratuitos, límites de almacenamiento o nombres exactos de menús en proveedores externos deben **verificarse a la fecha** directamente en la documentación oficial de cada proveedor antes de contratar o ejecutar el despliegue.

---

## 1. Preparación y pruebas en entorno local

Antes de publicar en Internet, el componente formativo *Publicación de aplicaciones tradicionales* (SENA, 2024) recomienda alistar y probar el sitio en un servidor local.

### 1.1 Requisitos previos
- Navegador web actualizado (Chrome, Edge o Firefox).
- Git instalado (`git --version` en terminal de Windows PowerShell, macOS Terminal o Linux bash).
- Python 3 (para servidor HTTP local rápido) o Visual Studio Code con la extensión **Live Server**.
- Opcional: GitHub CLI (`gh`) si desea crear el repositorio remoto desde la consola.
- Opcional (solo para hosting tradicional cPanel/FTP): cliente FTP/SFTP como FileZilla o acceso al Administrador de archivos de cPanel.

### 1.2 Ejecución local del sitio
No abra `index.html` con doble clic (`file://`), ya que los navegadores bloquean las peticiones `fetch()` hacia `data/productos.json` por política de origen.

En **Windows (PowerShell o CMD)**:
```powershell
cd ruta\hacia\libreria-luz
python -m http.server 8000
```

En **macOS / Linux**:
```bash
cd ruta/hacia/libreria-luz
python3 -m http.server 8000
```

Abra `http://localhost:8000` en el navegador. Para detener el servidor presione `Ctrl + C`.

[INSERTAR CAPTURA: Vista del sitio Librería Luz ejecutándose en http://localhost:8000 sin errores en la consola DevTools]

---

## 2. Control de versiones con Git y publicación en GitHub

### 2.1 Comandos estándar de Git (Windows, macOS y Linux)
Primero cree un repositorio vacío en GitHub (sin README ni licencia para evitar conflictos) bajo la cuenta `rmendozar1978` con el nombre `Evidencia-GA10-220501097-AA7-EV01.-Realizaci-n-de-pruebas-de-funcionalidad-del-software.`. Luego ejecute en la carpeta raíz de `libreria-luz`:

```bash
git init
git add .
git commit -m "Versión inicial del sitio estático Librería Luz y documentación de pruebas"
git branch -M main
git remote add origin https://github.com/rmendozar1978/Evidencia-GA10-220501097-AA7-EV01.-Realizaci-n-de-pruebas-de-funcionalidad-del-software..git
git push -u origin main
```

### 2.2 Alternativa con GitHub CLI (gh)
Esta alternativa requiere tener instalado GitHub CLI y haber iniciado sesión previamente con `gh auth login`:

```bash
gh auth login
git init
git add .
git commit -m "Versión inicial del sitio estático Librería Luz"
git branch -M main
gh repo create Evidencia-GA10-220501097-AA7-EV01.-Realizaci-n-de-pruebas-de-funcionalidad-del-software. --public --source=. --remote=origin --push
```

[INSERTAR CAPTURA: Salida de la terminal tras ejecutar git push -u origin main o gh repo create]

---

## 3. Opción A de despliegue: GitHub Pages

### 3.1 Activación desde una rama
1. Ingrese al repositorio en GitHub (`https://github.com/rmendozar1978/Evidencia-GA10-220501097-AA7-EV01.-Realizaci-n-de-pruebas-de-funcionalidad-del-software.`).
2. Vaya a **Settings** → **Pages** (en la barra lateral izquierda, sección *Code and automation*).
3. En **Build and deployment** → **Source**, seleccione **Deploy from a branch**.
4. En **Branch**, elija `main` y la carpeta `/ (root)` y haga clic en **Save**.
5. Espere unos minutos hasta que aparezca la URL pública (`https://rmendozar1978.github.io/Evidencia-GA10-220501097-AA7-EV01.-Realizaci-n-de-pruebas-de-funcionalidad-del-software./`).

[INSERTAR CAPTURA: Configuración de GitHub Pages con rama main y carpeta root]

### 3.2 Conexión de dominio propio en GitHub Pages (opcional)
Según la documentación oficial de GitHub Docs (*Managing a custom domain for your GitHub Pages site*):

1. **En GitHub:** antes de apuntar el DNS, vaya a **Settings → Pages → Custom domain**, escriba `[PENDIENTE: dominio]` y haga clic en **Save** (esto previene riesgos de apropiación de subdominio y genera el archivo `CNAME` si publica desde la raíz). Si gestiona el archivo `CNAME` manualmente en el repositorio, debe contener únicamente una línea con su dominio (por ejemplo, `www.su-dominio.com` o `su-dominio.com`).
2. **En el proveedor de DNS / registrador de dominio** (la ubicación exacta de la zona DNS varía según la interfaz del proveedor):
   - **Si usa un dominio raíz / apex** (ejemplo: `libreria-luz.com`), configure los cuatro registros **A** oficiales de GitHub Pages apuntando `@` (o host vacío) a:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **Opcional para IPv6 (registros AAAA)** manteniendo los registros `A` anteriores:
     - `2606:50c0:8000::153`
     - `2606:50c0:8001::153`
     - `2606:50c0:8002::153`
     - `2606:50c0:8003::153`
   - **Si usa el subdominio `www`** (ejemplo: `www.libreria-luz.com`), cree un registro **CNAME** con nombre `www` apuntando a `rmendozar1978.github.io` (sin barra final ni protocolo).
   - Evite registros comodín (`*.dominio.com`), tal como advierte GitHub Docs por seguridad.
3. **Habilitar HTTPS:** una vez propagados los registros DNS (puede tardar desde minutos hasta 24 horas), regrese a **Settings → Pages** y marque la casilla **Enforce HTTPS**.
4. **Limitaciones de GitHub Pages:** este servicio ignora el archivo `.htaccess`, no ejecuta `php/contacto.php` y no permite configurar cabeceras HTTP de seguridad personalizadas desde el servidor.

[INSERTAR CAPTURA: Panel de registros DNS del proveedor y casilla Enforce HTTPS activa en GitHub Pages]

---

## 4. Opción B de despliegue: Hosting tradicional con cPanel / FTP

El flujo descrito a continuación corresponde al esquema tradicional estudiado en el SENA (alojamiento, dominio y transferencia por protocolo FTP/SFTP sobre puertos estándar, prefiriendo SFTP o FTPS cifrado cuando el proveedor lo soporte).

### 4.1 Registro del dominio y vinculación con el hosting
1. Adquiera o seleccione el servicio de hosting y el nombre de dominio `[PENDIENTE: dominio]` verificando a la fecha condiciones de almacenamiento, ancho de banda, soporte HTTPS/SSL, cuentas de correo y disponibilidad (*uptime*).
2. Si el dominio y el hosting están en proveedores distintos, configure los **Nameservers (NS)** entregados por el hosting en el panel del registrador de dominio, o cree los registros `A` apuntando a la dirección IP pública asignada por el hosting (las pantallas exactas varían según cada proveedor).

[INSERTAR CAPTURA: Panel de configuración de Nameservers o registros DNS hacia el hosting]

### 4.2 Subida de archivos al servidor (cPanel o cliente FTP)
1. **Mediante Administrador de archivos de cPanel:**
   - Ingrese a cPanel (la apariencia depende del tema y versión instalada por el proveedor).
   - Abra **Administrador de archivos** y navegue a la carpeta pública raíz del dominio (habitualmente `public_html/`).
   - Comprima los archivos de `libreria-luz` (excluyendo `.git/` y documentación pesada si no se requiere en producción) o súbalos manteniendo la estructura de carpetas (`index.html` directamente en `public_html/`).
2. **Mediante cliente FTP/FTPS/SFTP (por ejemplo, FileZilla en Windows, macOS o Linux):**
   - Obtenga del hosting: servidor (host), usuario, contraseña y puerto (21 para FTP/FTPS explícito o 22 para SFTP; prefiera conexiones cifradas).
   - Conecte al servidor remoto, abra `public_html/` en el panel derecho y cargue todo el contenido de `libreria-luz/` (sin subir la carpeta contenedora adicional ni `.git/`).

[INSERTAR CAPTURA: Transferencia exitosa de archivos hacia public_html en cPanel o cliente FTP]

### 4.3 Instalación del certificado SSL/TLS y activación de `.htaccess`
1. En cPanel, ingrese al módulo de gestión SSL/TLS o **AutoSSL / Let's Encrypt** (el nombre exacto depende del proveedor) y verifique que exista un certificado vigente emitido para el dominio y para el subdominio `www`.
2. **Solo después de confirmar que `https://[PENDIENTE: dominio]` carga con candado válido**, edite el archivo `.htaccess` en `public_html/` y descomente el bloque `<IfModule mod_rewrite.c>` para activar la redirección `HTTP → HTTPS` y `www → sin www`.
3. Opcionalmente, si su plan de hosting incluye PHP y desea habilitar `php/contacto.php`, configure una cuenta de correo corporativo en cPanel, actualice `$destinatario` en `php/contacto.php` y conecte el atributo `action` del formulario en `contacto.html`.

[INSERTAR CAPTURA: Certificado SSL activo en cPanel y verificación del sitio con HTTPS]

---

## 5. Verificación posterior al despliegue (Smoke Test)

Tras publicar en GitHub Pages o en cPanel, ejecute las comprobaciones mínimas descritas en [plan-pruebas-funcionales.md](plan-pruebas-funcionales.md):

```bash
# Consulta de registros DNS (Linux/macOS o Windows con herramientas BIND/WSL)
dig [PENDIENTE: dominio] +noall +answer -t A
dig www.[PENDIENTE: dominio] +noall +answer -t CNAME

# Alternativa nativa en Windows PowerShell / CMD
nslookup [PENDIENTE: dominio]
nslookup -type=A [PENDIENTE: dominio]

# Verificación de redirección y cabeceras HTTP/HTTPS
curl -I http://[PENDIENTE: dominio]
curl -I https://[PENDIENTE: dominio]
```

[INSERTAR CAPTURA: Resultados de nslookup/dig y curl -I mostrando respuesta HTTP/HTTPS esperada]
