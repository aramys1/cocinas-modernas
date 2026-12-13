# Incorporar fotografías al portafolio

1. Guarda los originales en `imagenes-originales/` y ejecuta `node scripts/process-photos.mjs` desde la raíz. Las fotos nuevas quedan pendientes en `inventario-fotos.json`. Revisa el encuadre, los reflejos, los nombres de archivo y la privacidad antes de compartir el inventario o publicar.
2. En la entrada elegida añade `archivo` (nombre WebP único en minúsculas y guiones), `ubicacion` (lista de secciones, por ejemplo ["galería", "inicio: portada"]) y elimina el motivo de exclusión si lo tenía. El sufijo «portada» reserva mayor resolución. Opcionalmente usa `sombras` (0 sin ajuste, 10 para un realce suave) y `recorte` con left, top, width y height en píxeles tras orientar.
3. Añade la ficha en `data/projects.ts` con la ruta /proyectos/nombre.webp. Para otras vistas del mismo trabajo usa `views: [{ image, alt }]` en la ficha. Asigna un alt diferente por toma y describe solo detalles comprobables.
4. Repite el comando y ejecuta `npm.cmd run check:projects`. Sharp genera los archivos y completa medidas, pesos y textos del inventario. Se omiten exportaciones idénticas por firma. Usa `--force` para regenerarlas. La compilación solo valida el catálogo. Si retiras una foto revisa manualmente las referencias y la copia pública, el script no borra archivos.

### Ajustes opcionales

- `nitidez` controla el radio en píxeles del enfoque de Sharp tras redimensionar. Empieza con 1 y compara los bordes a tamaño real. Omite el campo en tomas nítidas.
- `mascaras` admite rectángulos `[x, y, ancho, alto]` para difuminar retratos impresos. Las coordenadas se toman en una vista previa orientada de 600 px de ancho, antes del recorte. Un quinto elemento `"plano"` interpola entre las franjas superior e inferior de una superficie lisa. Para un espejo circular usa `[centroX, centroY, radio]` como quinto elemento. Verifica las zonas de muestra y los límites a tamaño completo. Mantén las máscaras fuera del mobiliario.
- Revisa cada exportación antes de integrarla. Si cambias el encuadre de origen, vuelve a medir las máscaras.

Ejemplo de estructura para una ficha destacada

```ts
{
  id: 'cocina-gris',
  title: 'Cocina gris',
  category: 'cocinas',
  image: '/cocina-gris.png',
  alt: 'Cocina gris con gabinetes y almacenamiento a medida',
  featured: true,
  serviceFeatured: true,
  published: true,
},
```

Para un proyecto nuevo, copia la estructura y cambia `id` por uno único, `title`, `image` (por ejemplo `/proyectos/cocina-nueva.webp`) y `alt`. Describe lo que realmente muestra la imagen. No vuelvas a añadir el ejemplo con el mismo ID.

| Campo                   | Qué hace                                                                                                                         |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `category`              | Solo `cocinas`, `closets`, `centros-de-tv` o `remodelaciones`. Los acentos de las etiquetas visibles se aplican automáticamente. |
| `published: true`       | Lo muestra en Galería. Si omites este campo, también se publica. `false` lo oculta de todas las listas.                          |
| `featured: true`        | Lo incluye en Inicio, respetando el orden del archivo. Quita la marca de otro si quieres sustituir su posición.                  |
| `serviceFeatured: true` | Lo incluye en la página del servicio correspondiente.                                                                            |
| `description`           | Texto opcional de «Sobre el proyecto» en el visor.                                                                               |
| `location`              | Ubicación general y confirmada, por ejemplo `Panamá Oeste`. No añadas direcciones particulares.                                  |
| `projectType`           | Tipo confirmado del proyecto, si quieres publicarlo.                                                                             |
| `duration`              | Tiempo real y confirmado de ese proyecto; no es una promesa para futuros trabajos.                                               |

Los datos opcionales se omiten si no los conoces. El visor no muestra títulos vacíos. `homeImage` y `homeAlt` conservan una imagen alternativa existente en Inicio; normalmente **no necesitas usarlos**. No borres los renders o imágenes actuales sin una sustitución adecuada. Una imagen en `public` es accesible mediante su URL incluso si el proyecto tiene `published: false`; no subas información privada.

## Comprobación local

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd run build
npx.cmd --no-install tsc --noEmit
```

La publicación requiere autorización explícita.
