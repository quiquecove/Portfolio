Este es mi portfolio profesional.

## Rediseño en curso (rama `rediseno-astro`)

El portfolio antiguo (raíz del repo: `index.html`, `css/`, `js/`, `piratebay/`…) es una plantilla de Codehal de 2023 y se va a sustituir por la versión nueva en Astro que está en `astro/`. La web publicada (GitHub Pages, https://quiquecove.github.io/Portfolio/) sigue siendo la antigua hasta terminar.

### Dirección elegida
Propuesta B, "plano de arquitectura" (las tres propuestas estáticas originales están en `propuestas/`), con movimiento al estilo de zulik.co pero aplicado a un perfil backend:
- Fondo de papel cuadriculado, tinta verde oscura `#1C2A24`, amarillo `#FFD84D` para marcar lo que he hecho yo, naranja `#E8590C` para los eventos.
- Tipografía única: Archivo variable (anchura 112–125 % en titulares).
- El inicio es un "esquema de capacidades": una arquitectura de referencia genérica (APIs, seguridad, datos, eventos, procesos, web, móvil, calidad, despliegue) que se construye al hacer scroll en 6 pasos (`src/components/ArchStory.astro`). Hover/foco en una pieza muestra dónde lo he aplicado. La web destaca lo que sé hacer, no un proyecto concreto.

### Confidencialidad (obligatorio)
Trabajo en una consultora. El portfolio solo enseña con detalle (código, capturas, esquemas) proyectos personales hechos en mi tiempo libre. De la experiencia laboral sí se cuenta: empresa, puesto, sector, tecnologías concretas, rol y logros. Nunca: el cliente final, capturas, código ni esquemas reales de su sistema. El esquema del inicio es genérico y no debe reproducir la arquitectura de ningún cliente.
- Cada proyecto tiene un minidiagrama que se anima al pasar el ratón (`src/components/ProjectCard.astro`). Sin bolita encima de las cajas: al usuario no le gustó.
- Todo el contenido (experiencia, formación, proyectos, trayectoria, enlaces) está en `src/data/cv.ts`.
- `src/pages/trayectoria.astro`: el timeline del sitio antiguo rehecho con este estilo (línea que se dibuja con el scroll, hitos alternos por tipo: formación, trabajo, proyecto).
- Pantallas anchas (≥1280 px): marco de plano fijo (`src/components/Frame.astro`) con reglas, esquinas, índice de secciones a la izquierda y progreso de lectura a la derecha. Contenedor de hasta 1360 px (`--maxw`, `--gutter` en `global.css`).
- Banda de tecnologías a todo el ancho bajo el inicio (`src/components/StackBand.astro`), SaveIt! como proyecto destacado a todo el ancho y cajetín de plano en el pie.
- Respeta `prefers-reduced-motion`.

### Notas técnicas
- Astro 5, no 7: en mi equipo Windows Smart App Control bloquea un módulo nativo sin firmar (`satteri`) de Astro 7.
- `base: '/Portfolio'` en `astro.config.mjs`; en desarrollo la web está en `http://localhost:4321/Portfolio/`.
- `cd astro && npm install && npm run dev`. `.claude/launch.json` tiene la configuración `astro` para la vista previa.
- La fuente de verdad del contenido es mi CV (`astro/public/cv/Enrique_Huerta_Lopez_CV.pdf`).

### Pendiente
1. SaveIt ya está en `cv.ts` (código en el MacBook: `~/AndroidStudioProjects/SaveIt`). Falta el enlace: la web en Firebase Hosting (proyecto `saveit-3a9c9`) o un vídeo.
2. Revisar los flujos de Fuel Master (inventado: Repostaje → Depósito → Registro) y Comprit-It.
3. Publicación: `.github/workflows/deploy-astro.yml` construye `astro/` y publica `astro/dist` en GitHub Pages en cada push a `master`. Falta retirar los ficheros del sitio antiguo de la raíz (ya no se publican).
