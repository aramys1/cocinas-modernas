# Lista de lanzamiento

## Antes de publicar

- [ ] Elegir alojamiento compatible con Next.js, Node.js, Sharp, optimización de imágenes y rutas API. Verificar cuotas, avisos de consumo y que acepte el envío de una foto de hasta 4 MB con el formulario.
- [ ] Elegir/comprar dominio, conectar DNS y activar HTTPS.
- [ ] Configurar `NEXT_PUBLIC_SITE_URL` con el origen público HTTPS definitivo, sin ruta, query ni fragmento. Hacer un nuevo build/deploy. Mientras no esté configurado, el sitio emite `noindex`, bloquea rastreo y deja el sitemap vacío.
- [ ] Verificar el dominio de envío en Resend con sus registros DNS.
- [ ] Configurar en el hosting `RESEND_API_KEY`, `CONTACT_EMAIL` (buzón que recibirá solicitudes) y `RESEND_FROM_EMAIL` (remitente del dominio verificado). Las tres son privadas, sin prefijo `NEXT_PUBLIC_`.
- [ ] Verificar el perfil de Instagram y sustituir el enlace compartido de Facebook por la dirección permanente del perfil de empresa. Probar WhatsApp y teléfono desde móvil.
- [ ] Revisar el tratamiento de los datos de contacto y las fotos enviadas en la cotización, los plazos de conservación y la información de privacidad visible para el cliente.

## Al publicar con autorización

- [ ] Verificar que HTTP y los alias de dominio redirigen a un único origen HTTPS. Comprobar que Inicio, Galería, una ficha y Simulador responden con 200, canonical público y permiso de indexación. Mantener las vistas previas en un entorno separado sin URL pública configurada.
- [ ] Comprobar `/robots.txt` y `/sitemap.xml`. El dominio de producción debe permitir el rastreo de las páginas y sus imágenes. En Favoritos y colecciones compartidas se espera `noindex`.
- [ ] Validar desde el dominio publicado una cotización de prueba autorizada con una fotografía sin datos de clientes. Verificar recepción, carpeta de spam y respuesta al remitente.
- [ ] Crear Google Search Console, verificar propiedad mediante DNS o `GOOGLE_SITE_VERIFICATION` (solo el token de la etiqueta HTML) y volver a desplegar si se utiliza la variable.
- [ ] Enviar la URL `/sitemap.xml` del dominio público a Search Console e inspeccionar Inicio, una página de servicio y una ficha. El sitemap se genera desde las rutas del sitio y las fichas de proyectos, incluidas sus imágenes.
- [ ] Si se desea Analytics, crear una propiedad GA4 y un flujo web. Antes de activarlo, decidir la información/consentimiento de privacidad aplicable al negocio. Configurar `NEXT_PUBLIC_GA_ID` con el ID real `G-…` y volver a desplegar. Verificar medición y cambios de página; sin ID no se carga ningún script.
- [ ] Crear/verificar Google Business Profile como negocio de área de servicio. Comunicar Panamá Oeste y servicio en todo Panamá; mantener oculta la dirección residencial y publicar únicamente datos confirmados.
- [ ] Revisar en el dominio real los formularios, las páginas compartidas en redes, la indexación, HTTPS y métricas de rendimiento. Los Core Web Vitals de usuarios reales solo se conocerán tras el despliegue y tráfico suficiente.
