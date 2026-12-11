# Cocinas Modernas Panamá

Sitio comercial para un negocio panameño de muebles a medida. Reúne los servicios de la empresa, una galería de proyectos y un formulario para solicitar cotizaciones.

- **Servicios:** cocinas, closets, centros de TV y remodelaciones.
- **Galería:** proyectos filtrados por categoría, con fotografías y detalles cuando están disponibles.
- **Cotizaciones:** formulario con validación en el servidor y envío por correo mediante Resend.

**Tecnologías:** Next.js (App Router), React, TypeScript y Tailwind CSS.

## Ejecutar en local

Usa Node.js y npm. Node.js 24 es la versión recomendada para este entorno.

```bash
git clone https://github.com/aramys1/cocinas-modernas.git
cd cocinas-modernas
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Puedes recorrer el sitio y la galería sin configurar correo. Para probar el envío de cotizaciones, copia [`.env.example`](.env.example) a `.env.local` y completa la configuración de Resend. En PowerShell, usa `npm.cmd` si la terminal bloquea `npm.ps1`.

## Verificar el proyecto

```bash
npm run lint
npm run check:projects
npm test
npm run build
```

El build valida el catálogo. Las pruebas incluyen validación y envío simulado del formulario, SEO y comportamiento de la galería. Para revisar el build local, ejecuta `npm start`.

## Mantenimiento

| Área | Archivos y guías |
| --- | --- |
| Catálogo | [`data/projects.ts`](data/projects.ts) alimenta Inicio, Galería y las páginas de servicios. [Guía para añadir proyectos](ADDING_PROJECTS.md). |
| Marca y contacto | [`lib/site-config.ts`](lib/site-config.ts) centraliza marca, teléfono, redes y ubicación general. |
| Cotizaciones | [Formulario](components/Cotizar.tsx), [validación](lib/contact.ts) y [ruta de servidor](app/api/cotizacion/route.ts). |
| SEO | [Configuración](lib/seo.ts), [sitemap](app/sitemap.ts), [robots](app/robots.ts) y [datos estructurados](components/JsonLd.tsx). |
| Tipografía | Fraunces y Manrope se sirven desde [`app/fonts/`](app/fonts/), con las licencias OFL incluidas. |

El catálogo reutiliza las mismas fichas en todas las páginas. Las imágenes se optimizan con `next/image` y los archivos de `public/` quedan accesibles públicamente. Publica únicamente imágenes y datos autorizados.

## Configuración de despliegue

| Variable | Propósito |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Origen HTTPS público para SEO. Los entornos sin ese origen desactivan la indexación y dejan el sitemap vacío. |
| `RESEND_API_KEY` | Clave privada de Resend. |
| `CONTACT_EMAIL` | Buzón privado que recibe las cotizaciones. |
| `RESEND_FROM_EMAIL` | Remitente verificado en producción. En desarrollo se puede usar el de prueba. |
| `NEXT_PUBLIC_GA_ID` | Opcional. ID de Google Analytics 4. |
| `GOOGLE_SITE_VERIFICATION` | Opcional. Token público de verificación de Search Console. |

Configura las variables antes del build, conserva el lockfile y usa `npm ci` en el hosting. Mantén las claves y direcciones privadas fuera del repositorio. La [lista de lanzamiento](LAUNCH_CHECKLIST.md) cubre dominio, HTTPS, entrega de correos e indexación.

### Operación del formulario

El servidor limita el cuerpo a 20 KB, valida los datos y el origen cuando está presente, escapa el HTML y devuelve errores genéricos. El campo trampa y un tiempo mínimo de envío ayudan a filtrar automatizaciones básicas. Si el formulario recibe abuso, la limitación de peticiones se configura en el hosting o en un servicio compartido.
