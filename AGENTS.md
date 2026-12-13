<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Cocinas Modernas Panamá

El sitio convierte visitas en consultas calificadas sobre mobiliario a medida. Sustenta la calidad, confianza y exclusividad con proyectos reales, detalles de materiales y recorridos claros hacia la cotización. Conserva la identidad tipográfica y fotográfica entre páginas. Evita plantillas genéricas, adornos repetitivos y afirmaciones comerciales sin respaldo.

## Coordinación

Codex principal actúa como arquitecto y coordinador. Resuelve directamente tareas acotadas. Delega cuando una revisión independiente o una especialidad aporte valor. Define el alcance y el responsable de cada archivo antes de delegar ediciones. Serializa los cambios sobre archivos compartidos. En auditorías, los agentes inspeccionan y presentan evidencia, impacto y prioridad. El principal comprueba e integra los resultados.

Selecciona automáticamente las skills pertinentes de `.agents/skills/` y lee su `SKILL.md` y las referencias aplicables. Los perfiles nativos viven en `.codex/agents/`.

En una sesión del repositorio de confianza, invoca el perfil nativo por el nombre indicado en la tabla. Cada TOML define su modelo y nivel de razonamiento.

Antes de retomar la auditoría o corregir un hallazgo, consulta [AUDITORIA-INICIAL.md](AUDITORIA-INICIAL.md). Usa la evidencia registrada como punto de partida y vuelve a verificar las áreas afectadas por el cambio. Actualiza el estado de la tarea con la fecha, el resultado y la evidencia de la comprobación.

| Trabajo | Especialista y recursos |
| --- | --- |
| Identidad visual, interacción, responsive y accesibilidad | ui-ux-designer con frontend-design y web-design-guidelines |
| Arquitectura, React, TypeScript y Tailwind | frontend-engineer con vercel-react-best-practices y documentación local de Next.js |
| Navegación, formularios y regresiones visuales | qa-engineer con el MCP Playwright |
| Rastreo, metadatos y búsqueda local en Panamá | seo-specialist con seo-audit |
| Validaciones, datos personales y dependencias | security-auditor |
| Core Web Vitals, imágenes y carga | performance-engineer con vercel-react-best-practices |

## Desarrollo y verificación

- Prioriza móvil, navegación por teclado, foco visible, contraste, movimiento reducido, SEO, seguridad y rendimiento. Comprueba en navegador todo cambio visual, en móvil y escritorio, incluyendo la interacción afectada.
- Escribe TypeScript correctamente tipado y módulos legibles. Reutiliza los componentes y contratos existentes. Justifica nuevas dependencias y cualquier retirada de funcionalidad.
- Tras cambios relevantes ejecuta `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build` y `npx.cmd --no-install tsc --noEmit`. La compilación incluye la validación del catálogo. Ejecuta TypeScript después del build para disponer de los tipos generados.
- En PowerShell usa los lanzadores `codex.cmd`, `npm.cmd` y `npx.cmd`. Para inspeccionar el sitio inicia `npm.cmd run dev -- --hostname 127.0.0.1`, toma el puerto que indique Next y pásalo a Next DevTools si el descubrimiento automático falla.
- Conserva credenciales en el entorno privado. Evita incluir valores secretos y datos de clientes en registros, capturas, respuestas o archivos versionados. Simula el proveedor de correo en pruebas de cotización. Los despliegues requieren autorización explícita.
