# INFORME DE INVESTIGACIÓN, DESPLIEGUE Y PLAN DE PRUEBAS FUNCIONALES: CASO DE ESTUDIO "LIBRERÍA LUZ"

---

## PORTADA

- **Título del informe:** Investigación sobre pruebas de funcionalidad de sitios web publicados en Internet, guía de despliegue y plan de pruebas aplicado al caso de estudio "Librería Luz"
- **Programa de formación:** Análisis y Desarrollo de Software — SENA
- **Actividad de aprendizaje:** GA10-220501097-AA7 — Realizar pruebas de funcionalidad del software, de acuerdo con el modelo
- **Evidencia:** GA10-220501097-AA7-EV01 — Realización de pruebas de funcionalidad del software
- **Componente formativo de referencia:** Publicación de aplicaciones tradicionales (SENA, abril de 2024)
- **Aprendiz:** [PENDIENTE: nombre del aprendiz]
- **Ficha:** [PENDIENTE: ficha]
- **Centro de formación:** [PENDIENTE: centro de formación]
- **Instructor:** [PENDIENTE: instructor]
- **Ciudad:** [PENDIENTE: ciudad]
- **Fecha de trabajo:** [PENDIENTE: fecha de trabajo]

---

## TABLA DE CONTENIDO

1. Introducción
2. Objetivo general
3. Objetivos específicos
4. Desarrollo
   - 4.1 Investigación sobre pruebas de funcionalidad de un sitio publicado en Internet
     - 4.1.1 ¿Cómo verificar si un dominio está bien configurado?
     - 4.1.2 ¿Una aplicación web se ve igual en todos los exploradores web?
     - 4.1.3 ¿Cómo se ve una aplicación web en un explorador del celular?
     - 4.1.4 ¿Qué elementos se deben probar en una aplicación web?
   - 4.2 Paso a paso de instalación de la plataforma y despliegue del producto de prueba
   - 4.3 Plan de pruebas funcionales y plantilla de resultados
5. Proyecciones
6. Conclusiones
7. Bibliografía (APA 7.ª edición)
8. Anexos
   - Anexo A. Enlace al repositorio
   - Anexo B. Lista de verificación final de despliegue y pruebas
   - Anexo C. Glosario técnico

---

## 1. Introducción

El ciclo de vida de construcción de software no finaliza al codificar las interfaces o validar la lógica de negocio en el equipo local del desarrollador. Tal como señala el componente formativo *Publicación de aplicaciones tradicionales* del SENA (2024), el despliegue y el mantenimiento constituyen fases indispensables para trasladar el producto a un entorno público donde los usuarios finales puedan consultarlo de forma continua, segura y con un rendimiento adecuado. Cuando una aplicación pasa del entorno local a Internet, entran en juego componentes de infraestructura adicionales —servidores de alojamiento (*hosting*), nombres de dominio, registros del Sistema de Nombres de Dominio (DNS), protocolos de transferencia de archivos y certificados criptográficos SSL/TLS— que pueden alterar el comportamiento observado inicialmente en la máquina de desarrollo.

En este contexto, las **pruebas funcionales** verifican que el sistema cumpla con las funciones, reglas e interacciones especificadas para el usuario final (ISTQB, s. f.), mientras que las comprobaciones complementarias de compatibilidad, visualización móvil, accesibilidad, rendimiento y seguridad básica garantizan que dicha funcionalidad opere de manera consistente en condiciones reales de acceso. Omitir estas verificaciones tras el despliegue expone al proyecto a enlaces rotos, fallos de resolución de dominio, bloqueos por contenido mixto HTTP/HTTPS, pérdida de usabilidad en teléfonos móviles o degradación de la confianza del usuario (SENA, 2024).

El alcance del presente informe abarca la investigación documental sobre cómo probar un sitio web publicado en Internet —respondiendo a las cuatro preguntas orientadoras de la actividad GA10-220501097-AA7-EV01—, la guía paso a paso para desplegar el producto de prueba **Librería Luz** (sitio web estático de libros y papelería en HTML5, CSS3 y JavaScript vanilla) en hosting tradicional con cPanel/FTP y en GitHub Pages, y el plan detallado de 22 casos de prueba con campos dispuestos para registrar los resultados reales tras la publicación.

---

## 2. Objetivo general

Estructurar un procedimiento técnico verificable de despliegue web y pruebas funcionales para el aplicativo de demostración "Librería Luz", integrando criterios de configuración de dominio, compatibilidad entre navegadores, adaptabilidad móvil, calidad de código y seguridad básica conforme a estándares oficiales de la industria y los lineamientos del SENA.

---

## 3. Objetivos específicos

1. Analizar los mecanismos, protocolos y herramientas de línea de comandos y consulta en línea empleados para comprobar la correcta configuración de un dominio, sus registros DNS y la vigencia de su certificado SSL/TLS.
2. Explicar las causas técnicas por las cuales una aplicación web puede presentar variaciones visuales o de comportamiento entre distintos navegadores web, identificando motores de renderizado y estrategias de verificación.
3. Describir el comportamiento de las aplicaciones web en navegadores de dispositivos móviles y las diferencias prácticas entre la emulación mediante herramientas de desarrollo y la validación en hardware real.
4. Determinar los elementos funcionales y no funcionales críticos que deben evaluarse en una aplicación web publicada, incluyendo navegación, formularios, persistencia local, rendimiento, accesibilidad y seguridad básica.
5. Documentar la guía paso a paso de publicación del sitio estático "Librería Luz" junto con una matriz de pruebas lista para registrar evidencias reales posteriores al despliegue.

---

## 4. Desarrollo

### 4.1 Investigación sobre pruebas de funcionalidad de un sitio publicado en Internet

#### 4.1.1 ¿Cómo verificar si un dominio está bien configurado?

Un nombre de dominio traduce un identificador legible para las personas hacia una dirección IP numérica donde reside el servicio de *hosting* (SENA, 2024; ICANN, s. f.). La arquitectura del Sistema de Nombres de Dominio (DNS), definida en los documentos RFC 1034 y RFC 1035 del Grupo de Trabajo de Ingeniería de Internet (Mockapetris, 1987), organiza esta resolución mediante una jerarquía distribuida que abarca servidores raíz, servidores de dominio de primer nivel (TLD) y servidores autoritativos de la zona del dominio. Si la delegación o los registros DNS presentan errores, los usuarios no podrán alcanzar el sitio aunque los archivos estén correctamente cargados en el servidor.

Para verificar de forma técnica que un dominio está bien configurado deben comprobarse cinco aspectos complementarios:

1. **Estado de registro y delegación (WHOIS / RDAP):** A través de la herramienta oficial **ICANN Lookup** (`https://lookup.icann.org/`), basada en el protocolo RDAP, se confirma que el dominio se encuentra activo, no está vencido o suspendido y apunta a los servidores de nombres (*Nameservers*, NS) correctos del proveedor de DNS o *hosting* (ICANN, s. f.).
2. **Resolución de registros DNS (`A`, `AAAA`, `CNAME`, `MX`, `TXT`):**
   - El registro **`A`** asocia el dominio con una dirección IPv4; el registro **`AAAA`** lo asocia con una dirección IPv6 (GitHub Docs, s. f.).
   - El registro **`CNAME`** crea un alias de un subdominio (habitualmente `www`) hacia otro nombre canónico, como `<usuario>.github.io`.
   - Los registros **`MX`** determinan los servidores encargados de recibir correo electrónico para el dominio y los registros **`TXT`** almacenan cadenas de verificación de propiedad o políticas de correo como SPF.
   En sistemas Windows, macOS y Linux se utiliza la utilidad nativa `nslookup` (por ejemplo, `nslookup -type=A ejemplo.com`), mientras que `dig` (común en Linux, macOS o mediante herramientas BIND) ofrece la respuesta detallada de la sección *ANSWER* y su tiempo de vida (`TTL`). Asimismo, el comando `ping` permite confirmar rápidamente si el sistema operativo resuelve el nombre a la IP esperada, aunque un servidor puede bloquear paquetes ICMP sin que ello signifique que el sitio web esté caído.
3. **Propagación global:** Dado que los servidores DNS almacenan respuestas en caché según el `TTL`, un cambio reciente no se refleja de inmediato en todo el mundo. Herramientas web verificadas como **What's My DNS** (`https://www.whatsmydns.net/`) y **MxToolbox** (`https://mxtoolbox.com/`) consultan nodos en múltiples países para validar la propagación uniforme de registros `A`, `AAAA`, `CNAME`, `MX` y `TXT`.
4. **Redirección canónica y HTTPS:** Mediante `curl -I http://dominio` y `curl -I http://www.dominio` se inspeccionan los códigos de estado HTTP (por ejemplo, `301 Moved Permanently`) y la cabecera `Location`, verificando que el tráfico HTTP redirija a HTTPS y que `www` y el dominio raíz converjan en una única URL canónica.
5. **Certificado SSL/TLS:** El protocolo TLS 1.3 (Rescorla, 2018) cifra la comunicación entre navegador y servidor y autentica la identidad del dominio. Con **Qualys SSL Labs** (`https://www.ssllabs.com/ssltest/`) o la verificación HTTPS de MxToolbox se comprueba que el certificado esté vigente, coincida con el nombre del dominio, tenga la cadena de certificación completa y no dependa de protocolos obsoletos.

#### 4.1.2 ¿Una aplicación web se ve igual en todos los exploradores web?

No necesariamente. Aunque los estándares de la web (HTML, CSS y APIs del DOM) buscan interoperabilidad, una misma aplicación web puede presentar diferencias visuales, tipográficas o de comportamiento entre navegadores debido a que cada familia utiliza distintos **motores de renderizado** y motores de JavaScript, con ritmos de adopción propios para nuevas especificaciones y correcciones de errores (MDN, s. f.).

De acuerdo con la documentación de Mozilla Developer Network (MDN, s. f.), los tres motores principales vigentes en navegadores modernos son:

- **Blink:** Motor derivado del proyecto Chromium que impulsa a Google Chrome, Microsoft Edge, Opera y Brave. Probar un sitio exclusivamente en Chrome y Edge valida prácticamente el mismo motor base de renderizado.
- **Gecko:** Motor desarrollado por Mozilla para Firefox, con reglas propias de tipografía, cálculo de cuadrículas, manejo de formularios y políticas de privacidad.
- **WebKit:** Motor desarrollado por Apple para Safari en macOS y iOS (históricamente requerido para los navegadores en iOS). Presenta particularidades conocidas en unidades de *viewport* móvil, desplazamiento elástico, renderizado de fuentes y almacenamiento local en modos restrictivos.

Además del motor de renderizado, influyen las versiones instaladas por los usuarios, las fuentes tipográficas disponibles en cada sistema operativo, los estilos predeterminados (*user-agent stylesheet*) de controles nativos como botones o campos de fecha y las diferencias en soporte de propiedades CSS o APIs de JavaScript. Para anticipar estas discrepancias, MDN (s. f.) recomienda consultar tablas de soporte como **Can I use** (`https://caniuse.com/`), emplear detección de características (como `@supports` en CSS o comprobaciones `try/catch` / `typeof` en JavaScript en lugar de detectar la cadena *User-Agent*), aplicar mejora progresiva y ejecutar pruebas cruzadas en motores distintos (Chrome/Edge, Firefox y Safari). Cuando el equipo de pruebas no cuenta con hardware Apple (macOS o iOS) para probar Safari de forma nativa, el caso debe registrarse formalmente como *no ejecutado* por restricción de plataforma o validarse mediante servicios remotos de dispositivos en nube.

#### 4.1.3 ¿Cómo se ve una aplicación web en un explorador del celular?

La visualización de una aplicación web en el navegador de un teléfono celular cambia sustancialmente frente a un monitor de escritorio debido al menor ancho disponible en pantalla, la relación de aspecto vertical, la densidad de píxeles (*device pixel ratio*), la interacción táctil sin estado `:hover` persistente y la presencia de teclados virtuales y barras dinámicas del navegador (web.dev, s. f.).

Tal como documenta web.dev (s. f.), si una página HTML omite la etiqueta `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, los navegadores móviles asumen un ancho virtual de escritorio (cercano a 980 píxeles) y reducen proporcionalmente toda la página, volviendo ilegible el texto y obligando a ampliar con los dedos. Al incluir la directiva `viewport` junto con un enfoque **mobile-first** —diseñando primero la estructura en una columna para pantallas pequeñas y agregando reglas `@media (min-width: ...)` para tabletas y escritorio— se garantiza que el contenido fluya sin desbordamiento horizontal y con botones táctiles suficientemente espaciados.

Para inspeccionar el comportamiento móvil durante el desarrollo se emplea **Device Mode** en Chrome DevTools (`Ctrl+Shift+M` en Windows/Linux o `Cmd+Option+M` en macOS), el cual permite simular resoluciones predefinidas o personalizadas, alternar orientación vertical y horizontal, emular eventos táctiles y limitar la velocidad de red y CPU (Chrome for Developers, s. f.). Sin embargo, la propia documentación oficial de Chrome DevTools advierte que Device Mode constituye solo una aproximación de primer orden: ejecuta el motor Blink de escritorio sobre un procesador de computador, no reproduce el motor WebKit real de iOS ni la gestión térmica, memoria, fuentes del sistema, gestos reales ni superposición del teclado virtual de un teléfono físico. Por ello, antes de dar por aprobada la experiencia móvil es indispensable probar la URL publicada directamente en dispositivos reales Android e iOS en ambas orientaciones.

#### 4.1.4 ¿Qué elementos se deben probar en una aplicación web?

De acuerdo con el marco del *International Software Testing Qualifications Board* (ISTQB, s. f.), las pruebas dinámicas combinan **pruebas funcionales** —orientadas a validar qué hace el sistema frente a los requisitos— y **pruebas no funcionales** —orientadas a evaluar cómo opera en términos de compatibilidad, usabilidad, rendimiento, accesibilidad y seguridad—. Para un sitio web publicado como Librería Luz, el alcance de verificación debe cubrir los siguientes bloques:

1. **Infraestructura, dominio y disponibilidad:** Resolución DNS correcta, propagación, redirección canónica y HTTPS, vigencia del certificado SSL/TLS y ausencia de errores `5xx` o archivos faltantes (`404` inesperado). El SENA (2024) destaca también la importancia de verificar el cumplimiento del *uptime* ofrecido por el proveedor mediante herramientas de monitoreo cuando el sitio está en operación.
2. **Funcionalidad de interfaz y flujo de usuario:** Integridad de todos los enlaces internos y externos, carga correcta de datos dinámicos (como `data/productos.json`), funcionamiento del buscador, filtros por categoría, carrito de compras y su persistencia en `localStorage` (incluyendo manejo de errores si el navegador bloquea el almacenamiento), manejo de parámetros de URL válidos, ausentes o inválidos (`?id=`), validación de campos obligatorios y formato de correo en formularios, enlace `wa.me` de WhatsApp y respuesta de la página `404.html`.
3. **Compatibilidad entre navegadores y diseño responsivo:** Coherencia visual y funcional entre motores distintos (Blink, Gecko y WebKit) y correcta adaptación en orientaciones vertical y horizontal en diferentes tamaños de pantalla.
4. **Rendimiento y buenas prácticas:** Auditoría mediante **Lighthouse** integrado en Chrome DevTools (Chrome for Developers, s. f.), evaluando tiempos de carga, peso de recursos (imágenes SVG optimizadas, scripts sin bloqueo), métricas de experiencia como *Largest Contentful Paint* (LCP) y estabilidad visual (*Cumulative Layout Shift*, CLS).
5. **Validación de código y accesibilidad básica:** Cumplimiento sintáctico mediante el **Markup Validation Service** (`https://validator.w3.org/`) y el **CSS Validation Service** (`https://jigsaw.w3.org/css-validator/`) del W3C; verificación de los principios perceptibles, operables, comprensibles y robustos de las pautas **WCAG** (W3C, s. f.), incluyendo contraste suficiente, textos alternativos (`alt`) en imágenes, etiquetas asociadas a campos de formulario, enlace para saltar al contenido y navegación completa por teclado con foco visible.
6. **Seguridad básica:** Uso obligatorio de HTTPS en todas las páginas (sin contenido mixto), verificación de cabeceras de seguridad disponibles según el proveedor de alojamiento, sanitización y validación en servidor cuando exista componente PHP (`php/contacto.php`), ausencia de credenciales o datos sensibles expuestos en código fuente y revisión frente a los riesgos del **OWASP Top 10** y la metodología **OWASP Web Security Testing Guide** (OWASP Foundation, s. f.).
7. **Prueba posterior al despliegue (*Smoke Test*):** Recorrido rápido e inmediato sobre la URL pública en una ventana privada limpia para confirmar que el flujo crítico completo opera sin errores tras publicar o actualizar archivos.

---

### 4.2 Paso a paso de instalación de la plataforma y despliegue del producto de prueba

> **Nota sobre vigencia:** Los precios, planes gratuitos, límites de almacenamiento y nombres exactos de menús en proveedores externos deben **verificarse a la fecha** antes de contratar o ejecutar el despliegue, ya que las interfaces web de terceros cambian periódicamente.

#### 4.2.1 Preparación y validación local de Librería Luz

1. Verifique que los datos pendientes en el proyecto (`[PENDIENTE: dominio]`, `[PENDIENTE: número de WhatsApp]`, `[PENDIENTE: usuario de GitHub]`, etc.) hayan sido reemplazados antes de publicar en producción.
2. En **Windows (PowerShell)**, **macOS** o **Linux**, inicie un servidor HTTP local desde la carpeta raíz del proyecto `libreria-luz` (nunca abra `index.html` mediante `file://`, porque las políticas de seguridad de los navegadores bloquean `fetch('data/productos.json')`):
   ```bash
   # Windows
   python -m http.server 8000
   # macOS / Linux
   python3 -m http.server 8000
   ```
3. Abra `http://localhost:8000` y compruebe en la consola de DevTools (`F12`) que no existan errores de carga ni de JavaScript.

[INSERTAR CAPTURA: Servidor local activo y página de inicio de Librería Luz cargando productos desde JSON sin errores en DevTools]

#### 4.2.2 Control de versiones en Git y carga al repositorio de GitHub

1. Cree un repositorio vacío en GitHub bajo la cuenta `rmendozar1978` con el nombre `Evidencia-GA10-220501097-AA7-EV01.-Realizaci-n-de-pruebas-de-funcionalidad-del-software.`.
2. Desde la carpeta `libreria-luz`, ejecute los comandos estándar de Git:
   ```bash
   git init
   git add .
   git commit -m "Versión inicial de Librería Luz y documentación de pruebas"
   git branch -M main
   git remote add origin https://github.com/rmendozar1978/Evidencia-GA10-220501097-AA7-EV01.-Realizaci-n-de-pruebas-de-funcionalidad-del-software..git
   git push -u origin main
   ```
3. **Alternativa con GitHub CLI (gh):** requiere haber instalado `gh` y autenticado previamente con `gh auth login`:
   ```bash
   gh auth login
   git init
   git add .
   git commit -m "Versión inicial de Librería Luz"
   git branch -M main
   gh repo create Evidencia-GA10-220501097-AA7-EV01.-Realizaci-n-de-pruebas-de-funcionalidad-del-software. --public --source=. --remote=origin --push
   ```

[INSERTAR CAPTURA: Terminal mostrando la carga exitosa del repositorio hacia la rama main en GitHub]

#### 4.2.3 Alternativa 1 — Despliegue en GitHub Pages (con dominio propio opcional)

1. En GitHub, ingrese a **Settings → Pages** dentro del repositorio.
2. En **Source**, seleccione **Deploy from a branch**, elija la rama `main` y la carpeta `/ (root)`, y pulse **Save**.
3. Si conectará el dominio propio `[PENDIENTE: dominio]`, primero regístrelo en **Settings → Pages → Custom domain** y haga clic en **Save** (GitHub Docs recomienda hacerlo antes de apuntar el DNS para prevenir apropiación de subdominio). Si administra el archivo `CNAME` manualmente en el repositorio, incluya únicamente una línea con su dominio.
4. En el panel DNS de su registrador de dominio (la disposición de pantallas depende de cada proveedor), configure según el tipo de dirección elegido (GitHub Docs, s. f.):
   - Para dominio raíz (*apex*, p. ej. `libreria-luz.com`), cree cuatro registros **`A`** apuntando a: `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153` (opcionalmente agregue los registros **`AAAA`** `2606:50c0:8000::153` a `2606:50c0:8003::153` manteniendo los registros `A`).
   - Para subdominio `www`, cree un registro **`CNAME`** apuntando a `rmendozar1978.github.io`.
5. Espere la propagación DNS y la emisión automática del certificado TLS de Let's Encrypt, y marque la casilla **Enforce HTTPS** en **Settings → Pages**.
6. Recuerde que GitHub Pages ignora `.htaccess`, no permite cabeceras HTTP personalizadas y no ejecuta `php/contacto.php`.

[INSERTAR CAPTURA: Configuración de GitHub Pages con dominio asignado y Enforce HTTPS activo]

#### 4.2.4 Alternativa 2 — Despliegue en hosting tradicional con cPanel y FTP

1. **Registro de dominio y vinculación DNS:** Adquiera o utilice el servicio de *hosting* y dominio `[PENDIENTE: dominio]` verificando a la fecha recursos, soporte SSL y *uptime*. Si están en proveedores distintos, apunte los *Nameservers* del registrador hacia los suministrados por el *hosting* o cree el registro `A` hacia la IP pública asignada al servidor (los nombres exactos de menús pueden variar según la interfaz del proveedor).
2. **Transferencia de archivos:** Según lo estudiado en el componente del SENA (2024), utilice las credenciales suministradas por el *hosting* para cargar los archivos a la carpeta pública del dominio (habitualmente `public_html/`), ya sea mediante el Administrador de archivos de cPanel o mediante un cliente FTP/FTPS/SFTP (como FileZilla, prefiriendo FTPS o SFTP cifrado sobre el puerto correspondiente en lugar de FTP plano cuando esté disponible). Asegúrese de no subir la carpeta `.git/`.
3. **Instalación de SSL/TLS y activación de `.htaccess`:** En el panel del *hosting* (módulo SSL/TLS o AutoSSL/Let's Encrypt), emita o verifique el certificado para el dominio y `www`. **Únicamente después de confirmar que HTTPS carga sin advertencias**, descomente las reglas de redirección en `.htaccess` para redirigir HTTP→HTTPS y `www`→sin `www`. Si el plan incluye PHP y desea habilitar el formulario en servidor, configure el destinatario en `php/contacto.php`.

[INSERTAR CAPTURA: Carga de archivos en public_html mediante cPanel/FileZilla y certificado SSL activo]

#### 4.2.5 Verificación inicial por línea de comandos

Ejecute las siguientes comprobaciones según su sistema operativo tras completar el despliegue:

```bash
# Windows / macOS / Linux
nslookup [PENDIENTE: dominio]
nslookup -type=A [PENDIENTE: dominio]
curl -I http://[PENDIENTE: dominio]
curl -I https://[PENDIENTE: dominio]

# Linux / macOS (o Windows con dig instalado)
dig [PENDIENTE: dominio] +noall +answer -t A
dig www.[PENDIENTE: dominio] +noall +answer -t CNAME
```

[INSERTAR CAPTURA: Salida de consola con nslookup/dig y curl -I tras la publicación]

---

### 4.3 Plan de pruebas funcionales y plantilla de resultados

A continuación se presenta la matriz completa de 22 casos de prueba funcionales, de dominio/DNS, compatibilidad, visualización móvil, rendimiento, accesibilidad, seguridad básica y *smoke test* posterior al despliegue. Los campos de resultado, estado y evidencia permanecen listos para diligenciar durante la ejecución real sobre el entorno publicado.

| ID | Módulo | Caso de prueba | Pasos | Resultado esperado | Resultado obtenido | Estado | Evidencia (captura) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| PF-01 | Dominio y DNS | Resolución de registros `A` y `AAAA` del dominio raíz | 1. Abrir terminal. 2. Ejecutar `nslookup -type=A [PENDIENTE: dominio]` y `dig [PENDIENTE: dominio] +noall +answer -t A` (y `-t AAAA` si aplica). | El dominio resuelve a la(s) dirección(es) IP del hosting o de GitHub Pages sin errores `NXDOMAIN`. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-02 | Dominio y DNS | Verificación de registro `CNAME`, `MX` y `TXT` | 1. Consultar `www.[PENDIENTE: dominio]` con `nslookup -type=CNAME` o MxToolbox. 2. Consultar registros `MX` y `TXT` si se usan correos o verificación. | `www` apunta correctamente al destino esperado; registros configurados aparecen sin sintaxis errónea. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-03 | Dominio y DNS | Propagación global y estado WHOIS/RDAP | 1. Consultar `[PENDIENTE: dominio]` en `https://www.whatsmydns.net/` para registro `A`/`CNAME`. 2. Consultar el dominio en `https://lookup.icann.org/`. | La mayoría de nodos globales resuelven la IP esperada; ICANN Lookup muestra dominio activo y NS correctos. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-04 | Dominio y DNS | Redirección HTTP→HTTPS y `www`→sin `www` (o viceversa) | 1. Ejecutar `curl -I http://[PENDIENTE: dominio]` y `curl -I http://www.[PENDIENTE: dominio]`. 2. Probar acceso desde el navegador con `http://`. | El servidor responde con redirección `301`/`302` hacia `https://` y la URL canónica definida. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-05 | Dominio y DNS | Vigencia, cadena de confianza y TLS en SSL/TLS | 1. Analizar `[PENDIENTE: dominio]` en `https://www.ssllabs.com/ssltest/`. 2. Revisar el candado en el navegador (detalles del certificado). | Certificado vigente, emitido por autoridad confiable (p. ej. Let's Encrypt), cadena completa válida y soporte TLS 1.2/1.3 sin contenido mixto. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-06 | Funcionalidad | Navegación y enlaces internos sin rotos | 1. Abrir `index.html`. 2. Recorrer menú superior y pie de página (`Inicio`, `Catálogo`, `Nosotros`, `Contacto`, `Tratamiento de datos`, `Vista 404`). | Todas las páginas cargan con código `200`, estilos aplicados, imágenes SVG visibles y cero enlaces rotos en consola/red. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-07 | Funcionalidad | Carga del catálogo y búsqueda por texto | 1. Abrir `catalogo.html`. 2. Verificar la carga de los 14 productos de demostración. 3. Escribir términos como `redes`, `cuaderno` y un término inexistente (`zzzz`). | Se muestran las tarjetas coincidentes en tiempo real; ante término inexistente aparece aviso claro sin errores en consola. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-08 | Funcionalidad | Filtro por categoría combinado con búsqueda | 1. Seleccionar cada chip de categoría (`Ficción`, `Técnico y Estudio`, `Infantil`, `Papelería`, `Todos`). 2. Combinar categoría con texto en el buscador. | El listado y el contador accesible se actualizan mostrando únicamente los productos de la categoría y texto seleccionados. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-09 | Funcionalidad | Carrito de compras con `localStorage` | 1. Agregar dos productos desde `catalogo.html` o `producto.html`. 2. Aumentar/disminuir cantidad, recargar página (`F5`), quitar un ítem y vaciar carrito. | El contador y total en COP se recalculan con exactitud y persisten tras recargar la página. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-10 | Funcionalidad | Manejo de error si `localStorage` no está disponible | 1. Simular bloqueo de almacenamiento (ventana privada estricta o deshabilitar cookies/almacenamiento en DevTools). 2. Agregar un producto al carrito. | El sitio no se bloquea ni lanza excepción fatal; muestra aviso de sesión temporal y mantiene el carrito en memoria. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-11 | Funcionalidad | Parámetro `?id=` válido, ausente e inválido en `producto.html` | 1. Abrir `producto.html?id=ll-005`. 2. Abrir `producto.html` sin parámetros. 3. Abrir `producto.html?id=no-existe`. | Con ID válido muestra ficha completa y botón agregar; sin ID o con ID inválido muestra mensaje controlado y enlace al catálogo. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-12 | Funcionalidad | Formulario de contacto y botón de WhatsApp | 1. Enviar formulario vacío en `contacto.html`. 2. Ingresar correo inválido. 3. Completar datos válidos y aceptar política. 4. Inspeccionar enlace WhatsApp. | Muestra errores específicos por campo; al ser válido confirma validación local aclarando que no envía correo real; el botón `wa.me` apunta al enlace configurado. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-13 | Funcionalidad | Página de error `404.html` personalizada | 1. Navegar a una ruta inexistente (p. ej. `/pagina-inexistente.html`) en el sitio publicado. | El servidor devuelve estado `404` mostrando la página personalizada `404.html` con enlace al inicio y catálogo. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-14 | Compatibilidad | Prueba cruzada en Chrome, Edge y Firefox | 1. Abrir el sitio publicado en Google Chrome (Blink), Microsoft Edge (Blink) y Mozilla Firefox (Gecko). 2. Probar catálogo, carrito y formulario. | Diseño consistente, tipografía legible, sin desbordamientos y todas las funciones JS operativas en los tres navegadores. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-15 | Compatibilidad | Prueba en Safari (WebKit — macOS / iOS) | 1. Si tiene acceso a macOS o iPhone/iPad, abrir el sitio en Safari y validar navegación, SVG, CSS Grid/Flexbox y carrito. 2. Si no tiene acceso a hardware Apple, registrar como "No ejecutado" con el motivo y/o usar prueba en nube verificada. | Renderizado y carrito funcionales en WebKit; en ausencia de macOS/iOS se documenta explícitamente como No ejecutado por restricción de hardware. | [COMPLETAR] | [Aprobado/Fallido/No ejecutado: COMPLETAR] | [COMPLETAR] |
| PF-16 | Móvil | Emulación en Chrome DevTools (Device Mode) | 1. Abrir DevTools (`F12` o `Ctrl+Shift+M`). 2. Probar presets móviles (p. ej. 360×800 y 390×844) en orientación vertical y horizontal. | Menú hamburguesa funcional, tarjetas en 1 columna sin scroll horizontal, botones táctiles accesibles y carrito legible. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-17 | Móvil | Verificación en celular real (Android / iOS) | 1. Abrir la URL HTTPS publicada desde un teléfono móvil real con datos o Wi-Fi. 2. Probar vertical/horizontal, teclado virtual en formulario y botón WhatsApp. | Carga correcta sin zoom forzado, controles cómodos al tacto y enlace de WhatsApp abre la aplicación o vista web correspondiente. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-18 | Rendimiento | Auditoría Lighthouse en Chrome DevTools | 1. Abrir Chrome en incógnito sobre la URL publicada. 2. Ir a DevTools → pestaña **Lighthouse** → seleccionar Móvil y categorías Rendimiento, Accesibilidad, Prácticas recomendadas y SEO → **Analyze page load**. | Se obtienen métricas (LCP, TBT, CLS), peso total de recursos y tiempos de carga sin bloqueos críticos. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-19 | Accesibilidad y código | Validación HTML5 y CSS3 en W3C | 1. Ingresar la URL (o código fuente) de cada página en `https://validator.w3.org/` y `css/styles.css` en `https://jigsaw.w3.org/css-validator/`. | Cero errores fatales de marcado HTML5 y CSS3 en los validadores oficiales del W3C. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-20 | Accesibilidad y código | Navegación por teclado, foco visible y textos alternativos | 1. Recorrer la página solo con `Tab`, `Shift+Tab`, `Enter` y `Escape`. 2. Verificar enlace "Saltar al contenido principal" y atributos `alt` en imágenes. | Todos los controles reciben foco visible claro, el cajón del carrito cierra con `Escape` y todas las imágenes poseen `alt`. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-21 | Seguridad básica | HTTPS, cabeceras disponibles y manejo de datos en formulario | 1. Revisar cabeceras con `curl -I https://[PENDIENTE: dominio]` o DevTools → Network. 2. Confirmar que el sitio no solicita ni expone contraseñas o credenciales en cliente ni PHP. | Sitio servido íntegramente por HTTPS sin errores de contenido mixto; si se usa cPanel/Apache pueden añadirse cabeceras de seguridad (GitHub Pages no permite cabeceras personalizadas). | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |
| PF-22 | Post-despliegue | Smoke test final en producción | 1. Limpiar caché o abrir ventana privada. 2. Cargar portada, buscar 1 libro, abrir detalle, agregar al carrito y probar `contacto.html`. | El flujo crítico completo opera sin errores `404`/`500` ni fallos de consola inmediatamente después del despliegue. | [COMPLETAR] | [Aprobado/Fallido: COMPLETAR] | [COMPLETAR] |

---

## 5. Proyecciones

A partir de la base estática construida para **Librería Luz**, se proyectan las siguientes mejoras evolutivas realistas orientadas a respaldar una operación comercial formal:

1. **Integración con pasarela de pagos autorizada:** Conectar un proveedor de pagos colombiano certificado (con redirección o *checkout* alojado) permitiría convertir el carrito actual en órdenes reales de compra sin almacenar datos financieros en los servidores de la librería.
2. **Base de datos relacional y API de inventario:** Migrar el catálogo desde `data/productos.json` hacia una base de datos administrada mediante servicios web permitiría controlar existencias en tiempo real, evitar ventas de títulos agotados y guardar historial de pedidos.
3. **Panel administrativo protegido:** Incorporar autenticación robusta para que el personal de Librería Luz actualice precios, descripciones y promociones sin editar archivos JSON manualmente ni realizar despliegues completos por cada cambio menor.
4. **Red de distribución de contenidos (CDN):** Ubicar copias en caché de los recursos estáticos cerca de los usuarios mejora la disponibilidad ante picos de tráfico y aporta protección adicional frente a denegación de servicio básica.
5. **Monitoreo continuo de disponibilidad (*uptime*):** Implementar alertas automáticas mediante herramientas referenciadas en el material formativo del SENA (como UptimeRobot, Pingdom o StatusCake, verificando planes vigentes a la fecha) permitiría detectar caídas del servidor antes de que afecten a los compradores.
6. **Automatización de pruebas funcionales y de regresión:** Incorporar ejecuciones automáticas en cada cambio del repositorio (mediante herramientas de pruebas de navegador como Playwright y auditorías Lighthouse en integración continua) reduciría el riesgo de introducir fallos en el carrito, los filtros o la navegación tras futuras actualizaciones.
7. **Posicionamiento orgánico (SEO) y analítica respetuosa de privacidad:** Completar metadatos estructurados para libros y artículos, registrar el archivo `sitemap.xml` en buscadores y medir búsquedas internas frecuentes ayudaría a orientar el surtido de la librería y mejorar su visibilidad digital, ajustando previamente la política de tratamiento de datos conforme a la Ley 1581 de 2012 (Congreso de la República de Colombia, 2012).

---

## 6. Conclusiones

1. El proceso de publicación de un sitio web tradicional exige validar tanto la capa de infraestructura (registros DNS, propagación, servidor de *hosting* y certificado SSL/TLS) como la capa de aplicación en condiciones reales de Internet; una falla en cualquiera de ellas compromete el acceso de los usuarios aunque el código funcione localmente.
2. Las diferencias entre motores de renderizado (Blink, Gecko y WebKit) y las particularidades físicas de los navegadores móviles hacen insuficientes las pruebas en un único navegador de escritorio o únicamente mediante emuladores. La combinación de inspección con herramientas de desarrollo, validadores W3C, auditoría Lighthouse y pruebas sobre dispositivos reales reduce significativamente el riesgo de defectos en producción.
3. El aplicativo de demostración **Librería Luz** y su documentación técnica proporcionan una base funcional, accesible y replicable tanto para alojamiento tradicional con cPanel/FTP como para GitHub Pages, dejando explícitamente documentadas las restricciones propias de los sitios estáticos respecto al envío de correos y las cabeceras HTTP.
4. Dado que los resultados de las pruebas dependen de la ejecución posterior sobre el dominio y el proveedor elegidos por el aprendiz, la matriz de 22 casos propuesta permite registrar evidencia objetiva y trazable en el momento del despliegue efectivo, sin anticipar ni suponer aprobaciones previas.

---

## 7. Bibliografía (APA 7.ª edición)

- Chrome for Developers. (s. f.). *Lighthouse overview*. Google. https://developer.chrome.com/docs/lighthouse/overview/ (Consultado el 14 de diciembre de 2026).
- Chrome for Developers. (s. f.). *Simulate mobile devices with Device Mode*. Google. https://developer.chrome.com/docs/devtools/device-mode (Consultado el 14 de diciembre de 2026).
- Congreso de la República de Colombia. (2012). *Ley Estatutaria 1581 de 2012: Por la cual se dictan disposiciones generales para la protección de datos personales*. Gestor Normativo de la Función Pública. https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981 (Consultado el 14 de diciembre de 2026).
- Deveria, A. (s. f.). *Can I use... Support tables for HTML5, CSS3, etc.* https://caniuse.com/ (Consultado el 14 de diciembre de 2026).
- GitHub Docs. (s. f.). *Managing a custom domain for your GitHub Pages site*. GitHub. https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site (Consultado el 14 de diciembre de 2026).
- Internet Corporation for Assigned Names and Numbers [ICANN]. (s. f.). *ICANN Lookup Tool*. https://lookup.icann.org/ (Consultado el 14 de diciembre de 2026).
- International Software Testing Qualifications Board [ISTQB]. (s. f.). *Certified Tester Foundation Level (CTFL) Syllabus*. https://istqb.org/ (Consultado el 14 de diciembre de 2026).
- Mockapetris, P. (1987). *RFC 1034: Domain names - concepts and facilities*. Internet Engineering Task Force (IETF). https://datatracker.ietf.org/doc/rfc1034/ (Consultado el 14 de diciembre de 2026).
- Mozilla Developer Network [MDN]. (s. f.). *Cross-browser testing*. Mozilla. https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Cross_browser_testing (Consultado el 14 de diciembre de 2026).
- OWASP Foundation. (s. f.). *OWASP Top Ten*. https://owasp.org/www-project-top-ten/ (Consultado el 14 de diciembre de 2026).
- OWASP Foundation. (s. f.). *OWASP Web Security Testing Guide (WSTG)*. https://owasp.org/www-project-web-security-testing-guide/ (Consultado el 14 de diciembre de 2026).
- Rescorla, E. (2018). *RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3*. Internet Engineering Task Force (IETF). https://datatracker.ietf.org/doc/rfc8446/ (Consultado el 14 de diciembre de 2026).
- Servicio Nacional de Aprendizaje [SENA]. (abril de 2024). *Publicación de aplicaciones tradicionales* [Componente formativo; experto temático: Jonathan Guerrero Astaiza]. Grupo de Ejecución de la Formación Virtual. (Material de apoyo adjunto; enlace institucional LMS: [PENDIENTE]).
- web.dev. (s. f.). *Responsive web design basics*. Google. https://web.dev/articles/responsive-web-design-basics (Consultado el 14 de diciembre de 2026).
- World Wide Web Consortium [W3C]. (s. f.). *Markup Validation Service*. https://validator.w3.org/ (Consultado el 14 de diciembre de 2026).
- World Wide Web Consortium [W3C]. (s. f.). *Web Content Accessibility Guidelines (WCAG) Overview*. https://www.w3.org/WAI/standards-guidelines/wcag/ (Consultado el 14 de diciembre de 2026).

---

## 8. Anexos

### Anexo A. Enlace al repositorio
- **URL del repositorio GitHub:** https://github.com/rmendozar1978/Evidencia-GA10-220501097-AA7-EV01.-Realizaci-n-de-pruebas-de-funcionalidad-del-software.
- **URL publicada del sitio:** [COMPLETAR] (si usa GitHub Pages sin dominio propio: `https://rmendozar1978.github.io/Evidencia-GA10-220501097-AA7-EV01.-Realizaci-n-de-pruebas-de-funcionalidad-del-software./`)

### Anexo B. Lista de verificación final de despliegue y pruebas
- [ ] Datos `[PENDIENTE: ...]` completados en HTML, JS, `robots.txt`, `sitemap.xml`, `LICENSE` y documentación.
- [ ] Catálogo `data/productos.json` validado mediante servidor HTTP local (`http://localhost:8000`).
- [ ] Repositorio subido a rama `main` en GitHub sin archivos temporales ni credenciales.
- [ ] Dominio apuntando al proveedor seleccionado y propagación confirmada en What's My DNS / `nslookup`.
- [ ] Certificado SSL/TLS vigente y redirección HTTPS verificada con `curl -I` y Qualys SSL Labs.
- [ ] Reglas de `.htaccess` activadas solo si se desplegó en Apache con SSL ya funcionando (omitido en GitHub Pages).
- [ ] Pruebas funcionales completas (búsqueda, filtros, carrito, `?id=`, formulario y `404.html`).
- [ ] Pruebas cruzadas en Chrome, Edge, Firefox y móvil real ejecutadas y evidenciadas.
- [ ] Auditoría Lighthouse y validadores HTML/CSS del W3C revisados.
- [ ] *Smoke test* posterior al despliegue registrado en la tabla de resultados.

### Anexo C. Glosario breve
- **Dominio:** Nombre único legible que identifica a un sitio web en Internet y se asocia con una dirección IP mediante DNS (SENA, 2024).
- **DNS (Domain Name System):** Sistema distribuido que traduce nombres de dominio a direcciones IP y registros de servicio como `A`, `AAAA`, `CNAME`, `MX` y `TXT` (Mockapetris, 1987).
- **Hosting:** Servicio de alojamiento en servidores conectados a Internet donde se almacenan los archivos y recursos de una aplicación web para hacerlos accesibles (SENA, 2024).
- **SSL/TLS:** Protocolos criptográficos que cifran la comunicación entre navegador y servidor web y verifican la identidad del dominio mediante certificados digitales (Rescorla, 2018).
- **Responsive (diseño adaptable):** Enfoque de diseño web mediante `viewport` y *media queries* que adapta la disposición y legibilidad del sitio a distintos tamaños de pantalla (web.dev, s. f.).
- **Smoke test (prueba de humo):** Verificación breve posterior al despliegue enfocada en comprobar que las rutas y funciones críticas del sistema operan sin fallos inmediatos.
- **Uptime:** Porcentaje de tiempo en que un sitio web permanece disponible y accesible en Internet en el servicio de *hosting* contratado (SENA, 2024).
- **Motor de renderizado:** Componente interno del navegador (como Blink, Gecko o WebKit) encargado de interpretar HTML, CSS y JavaScript para construir y mostrar la página en pantalla (MDN, s. f.).
