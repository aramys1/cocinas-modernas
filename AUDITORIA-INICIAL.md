# Auditoría inicial de Cocinas Modernas Panamá

11 de diciembre de 2026. Se revisaron las seis páginas públicas, la API de cotización y el catálogo de siete proyectos. El navegador apuntó a servidores locales de desarrollo y producción. Las pruebas de envío usaron respuestas simuladas.

## Hallazgos por prioridad

| Prioridad | Evidencia e impacto | Acción propuesta |
| --- | --- | --- |
| Alta, antes del despliegue | `npm audit --omit=dev` identificó Next.js 16.3.5 con un aviso crítico y avisos altos en sharp 0.35.4 y source-map-js 1.2.1. La búsqueda en el código de la aplicación no encontró uso explícito de ImageResponse, la API del aviso crítico. | Actualizar a versiones corregidas, repetir la auditoría del lockfile y verificar compilación, imágenes y navegación. [Next.js](https://github.com/advisories/GHSA-vcvr-r3jv-pc5j) · [sharp](https://github.com/advisories/GHSA-wq5f-xc86-pv6w) · [source-map-js](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) |
| Media, recepción de consultas | La API comprueba tamaño, origen, honeypot y tiempo antes de llamar a Resend. El código carece de límite de frecuencia. Un volumen excesivo puede consumir la cuota de correo. Véase `app/api/cotizacion/route.ts`, líneas 87–145. | Verificar los límites del hosting y proveedor, y cubrir cualquier brecha antes de una campaña. |
| Media, formulario | El navegador admite un teléfono de 16 dígitos que la API rechaza. El cliente trata ese rechazo como fallo genérico de envío. Véanse `components/Cotizar.tsx`, líneas 61–72 y 187, y `app/api/cotizacion/route.ts`, línea 110. | Compartir la validación y señalar el campo corregible conservando los datos introducidos. |
| Media, accesibilidad | El éxito y el error aparecen en contenedores sin anuncio accesible ni traslado de foco. Se verificó el DOM después de simular ambos resultados. Véase `components/Cotizar.tsx`, líneas 315–330. | Anunciar el resultado a los lectores de pantalla y comprobar el recorrido con teclado. |
| Media, conversión | «Cotizar mi proyecto» abre WhatsApp mientras «Cotizar» en el menú abre el formulario. En móvil, el formulario queda detrás del menú. Véanse `app/page.tsx`, línea 78, y `components/Navbar.tsx`, línea 28. | Identificar el canal en el texto de cada acción. |
| Media, portafolio y SEO local | Ninguno de los siete proyectos declara descripción ni ubicación en `data/projects.ts`, aunque el visor admite esos campos. | Añadir detalles verificables de materiales y soluciones. Incluir zona cuando pueda publicarse respetando la privacidad del cliente. |
| Media, medición comercial | La integración opcional de GA4 en `app/layout.tsx` inicializa la medición. El código no registra explícitamente cotizaciones aceptadas ni clics a WhatsApp. | Verificar la configuración externa y medir por separado ambos resultados, excluyendo datos del formulario. |
| Baja, fotografía móvil | A 390 × 844 el recorte y sombreado de la portada ocultan parte de la cocina que se aprecia en escritorio. La llamada a cotizar permanece visible. | Revisar el encuadre móvil conservando el contraste del texto. |
| Mejora de transparencia | El formulario explica la finalidad del contacto. El usuario carece allí de una vía visible para consultar destinatarios, conservación y contacto sobre sus datos. | Facilitar la información que corresponda al tratamiento real. |

## Comprobaciones satisfactorias

- **Arquitectura.** Las cuatro páginas de servicios reutilizan los componentes de cabecera, proyectos y preguntas frecuentes. Los tipos y datos del catálogo están centralizados.
- **Experiencia visual.** La portada conserva su jerarquía tipográfica a 390 × 844 y 1440 × 900. La acción principal aparece en la primera pantalla. Tampoco se observó desplazamiento horizontal en clósets a 390 × 844. [Inicio móvil](.audit/inicio-movil.jpg) · [Inicio escritorio](.audit/inicio-escritorio.jpg) · [Clósets móvil](.audit/closets-movil.jpg). Las capturas se conservan localmente en el directorio de evidencias excluido de Git.
- **Navegación y formulario.** En móvil, filtrar por clósets redujo la galería de siete a dos proyectos y actualizó la URL. El visor amplió al 150 %, cerró con Escape y devolvió el foco. El formulario vacío detectó cinco campos obligatorios. Una respuesta 503 simulada conservó los datos y un reintento 200 mostró confirmación y limpió el formulario.
- **Seguridad.** El cuerpo de cotización tiene un límite de 20 KB. La aplicación escapa HTML antes del correo y las pruebas cubren el rechazo de entradas inválidas y el manejo de fallos del proveedor. La entrega real de correo y los controles del hosting quedan fuera de esta verificación local.
- **SEO.** Las seis páginas devolvieron HTTP 200, título propio, descripción, canonical y un H1. Los cuatro servicios incluyen Service y FAQPage. En la configuración local de preview se observaron noindex, bloqueo en robots y sitemap vacío. Comprobar el dominio canónico, robots y sitemap públicos cuando se autorice el despliegue. La indexación y el posicionamiento requieren datos de producción.
- **Calidad.** ESLint, TypeScript sin emisión, compilación de producción y 14 pruebas aprobados. El prebuild validó los siete proyectos y sus imágenes.

## Rendimiento de laboratorio

Chrome, compilación de producción local, 390 × 844, densidad 2×, contexto nuevo por ruta, una navegación, sin scroll ni limitación de red o CPU. La transferencia recoge subrecursos comprimidos y excluye HTML.

| Ruta | LCP | CLS | Subrecursos |
| --- | ---: | ---: | ---: |
| Inicio | 348 ms | 0 | 317 KiB |
| Clósets | 192 ms | 0 | 282 KiB |
| Galería | 508 ms | 0 | 354 KiB |

Quedan por medir LCP, INP y CLS con tráfico real. Estas muestras sirven como referencia para comparar futuras versiones bajo las mismas condiciones.

## Seguimiento

Estado al cierre de la auditoría. Las casillas representan trabajo pendiente. Al cerrar una tarea, registra la fecha, el cambio y la comprobación realizada.

- [ ] **Dependencias.** Repetir `npm audit --omit=dev` sobre el lockfile actualizado y verificar compilación, navegación e imágenes. Responsable sugerido: `security-auditor`.
- [ ] **Protección y privacidad de las cotizaciones.** Confirmar límites del hosting y Resend, cubrir las brechas y documentar el tratamiento de datos. Comprobar los controles en el entorno autorizado. Responsable sugerido: `security-auditor`.
- [x] **Validación y foco del formulario.** 12 de diciembre de 2026. Cliente y API comparten los patrones. Las pruebas cubren de 7 a 15 dígitos y rechazan 16. En Playwright a 390 y 1440 px, el formulario vacío mostró cinco errores y enfocó el nombre. El teléfono inválido recibió el foco y una explicación. Un 503 simulado conservó los datos y enfocó el aviso con rol de alerta. Un 200 simulado limpió los campos y enfocó la confirmación con rol de estado.
- [ ] **Lectura asistida.** Comprobar los anuncios con lector de pantalla real. Se verificaron roles, relaciones y foco en navegador.
- [ ] **Conversión.** Revisar las acciones de WhatsApp y formulario en móvil y escritorio. Confirmar en la configuración de analítica que ambos resultados se registren sin datos del formulario. Responsables sugeridos: `ui-ux-designer` y `qa-engineer`.
- [ ] **Portafolio y SEO local.** Revisar las fichas con información verificable de proyectos. Cuando exista un despliegue autorizado, comprobar canonical, robots, sitemap e indexación en el dominio definitivo. Responsable sugerido: `seo-specialist`.
- [x] **Fotografía móvil.** 12 de diciembre de 2026. Se conservó la composición local previa de inicio, con fotografía 4:3 y texto separado, y se aplicó a los cuatro servicios. [Inicio antes](.audit/antes-movil.jpg) · [Inicio después](.audit/final-inicio390.jpg) · [Clósets antes](.audit/antes-closets.jpg) · [Clósets después](.audit/final-closets390.jpg).
- [ ] **Rendimiento real.** Medir LCP, INP y CLS cuando haya datos de usuarios de producción. Para comparar un cambio local con la referencia, usar las condiciones de laboratorio de este informe. Responsable sugerido: `performance-engineer`.

## Revisión de interfaz del 12 de diciembre de 2026

[Comparación visual de nueve vistas](.audit/comparacion-2026-12-12.html). Las evidencias de Playwright se guardan localmente en `.audit/`, fuera de Git. El punto de partida incluye los cambios locales existentes en la portada y los proyectos destacados.

- **Conversión.** La cabecera y la portada enlazan al formulario de la página actual. Los cuatro servicios proponen una categoría editable. WhatsApp tiene nombre y destino explícitos, sin botones sobre las fotografías o los campos. En pantallas inferiores a 390 px se conserva en el menú y en el contenido. El primer campo de inicio a 390 × 844 pasó de y ≈ 733 a 360 px al navegar a la sección. La configuración externa de analítica continúa pendiente.
- **Portafolio.** Las siete fichas describen rasgos visibles en las fotos. No se añadieron ubicaciones, clientes, plazos ni especificaciones de materiales sin confirmar. El primer proyecto de la galería móvil pasó de y ≈ 502 a 334 px. Se comprobaron los cuatro filtros, el historial, el zoom al 150 %, las flechas, Escape y el retorno del foco. La comprobación del dominio público sigue pendiente.
- **Navegación y accesibilidad.** Las seis rutas devolvieron 200, un H1 y canonical en local. Se revisaron 320 × 690, 390 × 844, 820 × 1180, 1024 × 768, 1366 × 768 y 1440 × 900 sin desbordamientos horizontales ni palabras partidas en el H1. Se probaron el salto al contenido, el menú, enlaces de cotización, teclado, foco visible, estados de puntero y movimiento reducido. Se revisaron enlaces y mensajes de WhatsApp sin enviar mensajes.
- **Calidad.** ESLint, 15 pruebas, catálogo de siete proyectos con imágenes, compilación y TypeScript sin emisión aprobados. Node mostró el aviso de obsolescencia DEP0205 durante la compilación.

### Rendimiento de la interfaz

Mediana de tres navegaciones por ruta en la compilación local de producción, con un contexto nuevo a 390 × 844 y densidad 2× por navegación, sin desplazamiento ni limitaciones de red o CPU. Se sumó `transferSize` de subrecursos, sin HTML. El servidor pudo reutilizar imágenes optimizadas. La referencia anterior tenía una sola muestra. Los tiempos no permiten atribuir cambios de velocidad en producción.

| Ruta | LCP | CLS | Subrecursos |
| --- | ---: | ---: | ---: |
| Inicio | 148 ms | 0 | 311 KiB |
| Clósets | 160 ms | 0 | 280 KiB |
| Galería | 104 ms | 0 | 344 KiB |

## Portafolio fotográfico · 12 de diciembre de 2026

Se verificaron por SHA-256 los 124 originales sin cambios. Git ignora la carpeta y no rastrea ninguno. De las 35 vistas seleccionadas, 21 recibieron ajustes de sombras o encuadre y una conservó su WebP limpio. El catálogo reúne 32 proyectos. El [inventario](inventario-fotos.json) registra las exclusiones y los ajustes.

Playwright recorrió las seis páginas a 390, 820 y 1440 px, las 35 imágenes en el visor, los cuatro filtros, el zoom, Escape y el retorno del foco. Sin imágenes rotas ni desbordamiento horizontal. Lint, 15 pruebas, catálogo, build y TypeScript aprobados. Persiste el aviso DEP0205 de Node.

[Antes y después](.audit/comparacion.jpg) · [Portadas y galería](.audit/pantallas.jpg) · [Visor móvil](.audit/fotos-zoom390.jpg)

## Segunda selección · 13 de diciembre de 2026

Se incorporaron 9 proyectos y 11 tomas adicionales. Las 46 fotos de la carpeta representan 36 fichas, más 5 anteriores. Los recortes del clóset y del salón excluyen a las personas del borde. Se usó Sharp sin reconstrucción generativa. Los 124 hashes originales coinciden. [Selección](.audit/seleccion13.jpg) · [Portadas](.audit/portadas13.jpg)

Playwright comprobó las seis páginas a 390, 820 y 1440 px, 41 fichas, 46 fotos del lote, filtros, zoom y retorno del foco. Sin errores de carga. Lint, 15 pruebas, validación del catálogo, build y TypeScript aprobados. Persiste el aviso DEP0205.

## Recuperación de proyectos y nitidez · 13 de diciembre de 2026

Se incorporaron 8 proyectos y 11 fotos adicionales. Las 57 tomas de la carpeta corresponden a 44 proyectos, más cinco fichas anteriores. Se verificaron los 124 originales por SHA-256. Se aplicaron recortes y máscaras locales sobre retratos impresos, objetos y un reflejo. Dos tomas con personas se omitieron porque los mismos trabajos ya aparecen en otras vistas. Se ajustó el enfoque de 25 fotos. El visor carga los WebP completos y Next sirve las tarjetas y portadas con calidad 85.

Playwright validó las seis páginas a 390, 820 y 1440 px, las 57 fotos en el visor, 49 fichas, filtros, zoom y retorno de foco. Pasaron lint, 15 pruebas, build y TypeScript. [Selección](.audit/restauradas.jpg) · [Comparación de nitidez](.audit/nitidez.jpg) · [Conjunto final](.audit/final57.jpg)

## Navegación, referencias y cotización · 13 de diciembre de 2026

La web local tiene 11 páginas. Se verificaron con Playwright a 390, 820 y 1440 px, con un H1, canonical y fotos cargadas, sin desbordamiento horizontal. A 320 px también se revisaron los filtros. La galería pasó de 18 375 a 4 862 px antes del formulario a 390 px. Se abrieron los 49 proyectos en la cuadrícula mediante carga progresiva. [Resumen visual](.audit/sitio-ux.jpg) · [Galería móvil](.audit/ux-galeria390.jpg) · [Visor](.audit/visor-ideas.jpg).

Se comprobaron rotación, pausa y movimiento reducido, antes y después con dos vistas, menú, filtros, historial, proyecto y foto tras recargar con metadatos, gesto simulado, modo ampliado, favoritos de proyecto y material, preselección y foco del formulario. Solicitud con foto interceptada en navegador, proveedor simulado en pruebas. Sin envíos reales. Se declaró Sharp como dependencia directa con la versión instalada. ESLint, 17 pruebas, validación del catálogo, build, TypeScript y git diff --check aprobados. Persiste DEP0205. Quedan pendientes verificaciones externas de producción, dependencias y límites del proveedor ya registradas.

## Renders y recorrido en video · 13 de diciembre de 2026

Catálogo local de 50 proyectos. Cinco imágenes nuevas en WebP y recorrido MP4 H.264 sin sonido, con inicio rápido y reproducción manual. La vista de montaje omite a las personas mediante recorte. La nueva cocina lineal figura en instalación. Se conserva el enlace anterior a la foto 3 de la cocina gris.

Playwright a 390 y 1440 px comprobó las tres etapas en inicio, los dos renders, el montaje, la cocina lineal y reproducción de 11,23 s en ambas medidas. Al cambiar de vista se desmonta el reproductor. Se verificaron también el enlace de Nosotros y los enlaces directos a la vista desde la entrada y al video. [Comparativa local](.audit/resumen-media.jpg). ESLint, 17 pruebas, catálogo, build y TypeScript aprobados. Persiste la advertencia DEP0205.

## Carrusel de inicio · 13 de diciembre de 2026

Playwright a 390 y 1440 px confirmó una sola imagen por diapositiva y el ciclo de tres proyectos con el botón siguiente. Cocina, centro de TV, remodelación y vuelta a la cocina. Se conservaron los clósets en el catálogo.

## Revisión de SEO y experiencia · 14 de diciembre de 2026

Playwright en local a 390 y 1440 px. Se revisaron Inicio, Cocinas, Galería y Materiales ([comparativa](.audit/rev.jpg)). Inicio mide 9862 px de alto a 390 px. La cocina gris aparece en destacados y en la transformación. Materiales presenta las opciones en texto. Las cuatro rutas tienen noindex de vista previa. Al abrir el render de la cocina gris, el canonical apunta a /galeria y la cuadrícula inicial presenta 12 tarjetas. El mensaje de favoritos reúne títulos y materiales. Pendientes de priorizar fichas enlazadas, muestrario visual y enlaces a referencias en WhatsApp. Posiciones y rendimiento público pendientes de datos de producción.

## Preferencias y consultas · 14 de diciembre de 2026

Playwright a 390 y 1440 px comprobó el gesto de la portada, los tres pasos del asistente, el mensaje de WhatsApp sin enviarlo, el muestrario y la recomendación de cuarzo con niños y vetas continuas. Sin desbordamiento horizontal en las vistas probadas. [Capturas](.audit/rev2.jpg). En un navegador aislado se combinaron favoritos locales y compartidos en cinco grupos, con enlace completo en la cotización. Formulario privado de 50 proyectos probado con persistencia y descarga JSON. SEO de servicios y nueva ruta en sitemap. ESLint, 17 pruebas, catálogo, build y TypeScript aprobados. Las fichas públicas quedan pendientes de datos del negocio.

## Fichas de proyectos y muestrario · 14 de diciembre de 2026

Se cotejaron 19 respuestas con el catálogo de 50 proyectos. Las 19 rutas devolvieron HTTP 200, un H1, canonical propio y BreadcrumbList. Una ruta de control sin respuesta devolvió 404. Playwright a 390 y 1440 px comprobó galería, ficha, ampliación y enlace desde cuarzo gris, selector con Olmo Alaska y cuarzo negro y presentación sin desbordamiento. [Comparativa](.audit/cases.jpg). Las 17 pruebas, ESLint, compilación y TypeScript pasaron. Las pruebas comprueban el sitemap de producción y las referencias de acabados. Indexación real pendiente de publicación.

## Simulador · 15 de diciembre de 2026

Ruta /simulador integrada en menú y sitemap. Playwright probó cuatro plantillas, cambios de material y descarga JPG a 390, 1024 y 1440 px. [Capturas locales](.audit/sim-preview.jpg). Se corrigió un fallo de carga parcial de texturas y se repitió la entrada desde el menú a 390 y 1440 px. ESLint, 17 pruebas, compilación y TypeScript aprobados.

## Diseños, filtros y publicación · 15 de diciembre de 2026

Playwright verificó el paso de la ficha al simulador, dos versiones de una combinación, recuperación de la última al volver, edición y eliminación individual. Se comprobó el destino de WhatsApp sin enviar mensajes. En 320, 390 y 1440 px la combinación Garden Oak, cuarzo blanco y luz cálida devolvió dos proyectos. El filtro de video devolvió uno. Se ajustaron los campos largos para pantallas estrechas. Las 13 rutas generales se comprobaron a 320 px sin desbordamiento. Presentación con retorno y foco a 320, 390, 812 y 1440 px en navegador simulado.

Auditoría local de 32 páginas y tres variantes con metadatos, H1, canonical y JSON-LD en .audit/seo-prelaunch.json. Sitemap de producción simulado con 19 fichas e imágenes. ESLint, 18 pruebas, build y TypeScript pasaron. Pendientes dominio, despliegue autorizado, configuración de correo y comprobaciones externas detalladas en LAUNCH_CHECKLIST.md.

### 15 de diciembre de 2026 · Imágenes de materiales
Se integraron 13 ilustraciones generadas con IA en WebP. Playwright verificó la carga de 28 imágenes por tamaño en inicio, cocinas, clósets, centros de TV, remodelaciones y materiales a 390 y 1440 px. Capturas locales en .audit/closets-nuevos.jpg y .audit/centros-de-tv-nuevos.jpg. Lint, pruebas, compilación y TypeScript correctos.

### 15 de diciembre de 2026 · Detalles basados en proyectos
Se sustituyeron las escenas de mobiliario por 16 detalles ilustrativos generados a partir de las fotografías del catálogo. Se conservaron las muestras de aglomerado y piedra. Playwright comprobó 28 imágenes en seis páginas a 390 y 1440 px tras actualizar las rutas para evitar la caché. Evidencia local en .audit/remod390.jpg y .audit/remod1440.jpg.

### 15 de diciembre de 2026 · Revisión SEO previa al lanzamiento
Se acortaron 17 títulos de fichas y se ajustaron los enlaces por ubicación, las rutas de navegación y las recomendaciones por servicio. La galería identifica Favoritos e Ideas compartidas desde el H1. Revisión local de 32 páginas y tres variantes en .audit/seo-prelaunch.json, sin errores HTTP, títulos repetidos, H1 duplicados ni imágenes sin atributo alt. Las 32 páginas principales tienen títulos de hasta 65 caracteres. La galería enlaza las 19 fichas. Sitemap simulado con 32 URL y 32 imágenes presentes en disco. Playwright comprobó las 13 rutas generales a 320, 390, 1024 y 1440 px, y las vistas modificadas de galería y fichas a 320 y 1440 px. ESLint, 18 pruebas, build y TypeScript aprobados. Falta el dominio, configurar producción, validar perfiles sociales y comprobar el sitio público en Search Console.
El 15 de diciembre de 2026 el propietario confirmó Instagram y facilitó el nuevo enlace compartido de Facebook. Playwright verificó ambos destinos en el pie de la portada local. Facebook queda fuera de sameAs mientras sea un enlace de tipo /share/.

### 16 de diciembre de 2026 · Producción e indexación
El dominio principal responde por HTTPS y HTTP redirige a HTTPS. Las 32 URL del sitemap devolvieron 200, con títulos y descripciones únicos, un H1 por página, canónicas propias y sin noindex. Las 32 imágenes del sitemap respondieron y una ruta inexistente devolvió 404. Robots permite el rastreo de las páginas públicas. Search Console procesó 32 URL el 15 de diciembre. La prueba pública de la portada permitió indexarla, pendiente de comprobar su inclusión en el índice. El DNS local ya coincide con Google y Cloudflare.

Se detectó que www servía contenido duplicado con canónica correcta. Se añadió una redirección permanente en Next.js, probada localmente con 308 en la raíz y en /cocinas?test=1, conservando la consulta. El dominio principal mantuvo 200 y /tv conservó su redirección. Pasaron ESLint, 18 pruebas con correo simulado, validación de los 50 proyectos, build y TypeScript.
Amplify descartaba la consulta con su regla estática de redirección. Se trasladó la regla a proxy.ts con condición de host www. En la compilación local se verificaron respuestas 308 para la portada, /cocinas?test=1 y /galeria?ver=12&categoria=cocinas con parámetros íntegros y 200 en los destinos sin www.

### 18 de diciembre de 2026 · SEO de portada, proyectos y simulador
Se enfocó la portada en Cocinas Modernas Panamá. Se reforzaron los enlaces de servicios, la guía del simulador y los datos de aplicación e imágenes de 19 fichas con ubicación. El mapa conserva 32 páginas y pasa de 32 a 44 referencias de imágenes. En una simulación a 420 px y DPR 2, el ajuste de tamaños redujo un 13,4 % los bytes de las tres primeras imágenes de galería. Es una medición de laboratorio.
ESLint, pruebas, catálogo, compilación de producción y TypeScript aprobados. Playwright verificó seis rutas a 390 y 1440 px con un H1, sin desbordamiento horizontal ni errores JS. Funcionaron las plantillas contextuales de cocina y clóset y las preguntas frecuentes. Search Console había confirmado la indexación de inicio, cocinas, clósets, centros de TV, galería y remodelaciones el 16 de diciembre.

### 18 de diciembre de 2026 · Muebles a medida por zona
Se incorporaron la guía general y las páginas de Ciudad de Panamá (8 fichas), Panamá Oeste (3) y Colón (6, incluida Costa Abajo). Se ampliaron las opciones de cocinas y los enlaces internos. El sitemap de producción generado incluye 36 URL. Las 35 páginas estáticas tienen URL canónica propia y un H1. Galería se sirve de forma dinámica.
Pasaron las 18 pruebas, ESLint, catálogo de 50 proyectos, build y TypeScript. Playwright en Edge a 390 y 1440 px verificó inicio, cocinas y las cuatro rutas nuevas sin desbordamiento ni errores JS, con navegación por teclado de ida y vuelta a fichas y mensajes de WhatsApp por zona sin envío.

### 18 de diciembre de 2026 · Revisión defensiva del sitio publicado
Estado pendiente de corrección. En 0923bce, npm audit --omit=dev identifica cuatro paquetes de producción (Next.js 16.3.5 crítico, Sharp 0.35.4 y source-map-js 1.2.1 altos, semver 7.8.5 moderado). El árbol completo registra 13 paquetes afectados. Prioridad inmediata para actualizar, repetir auditoría y verificar el procesamiento de imágenes y cotizaciones antes del despliegue. No se confirmó explotabilidad ni se probaron ataques.
Pasaron 18 pruebas con correo simulado. En HTTPS se observaron HSTS, DENY, nosniff y políticas de permisos y referente en inicio y muebles a medida. No se observó CSP. HTTP redirige con 301 y www con 308. En la API falta confirmar límites distribuidos de frecuencia, endurecer el origen y los campos de una línea. No se inspeccionaron permisos de cuentas, registros privados ni reglas externas del proveedor.

### 18 de diciembre de 2026 · Refuerzo de seguridad
Next.js y eslint-config-next 16.5.3, Sharp 0.35.6 y dependencias transitivas actualizadas. npm audit y npm audit --omit=dev informaron 0 vulnerabilidades conocidas. Catálogo de 50 proyectos, compilación, TypeScript, ESLint y 22 pruebas aprobadas, incluido el proveedor de correo simulado.
En la compilación de producción local, Playwright con Edge a 390 y 1440 px comprobó inicio, cocinas, galería, materiales y simulador, navegación a galería y formulario con 429 y 200 simulados, sin errores de CSP, JS ni imágenes cargadas. CSP conserva scripts en línea por la hidratación estática. Se restringieron las rutas del optimizador.
El formulario valida el origen público, campos de una línea y buzón de respuesta. Límite de 5 intentos por teléfono y 30 totales por minuto por instancia antes de procesar fotos y enviar. Sigue pendiente evaluar protección distribuida en el proveedor y permisos de cuentas. No se probaron envíos reales.
