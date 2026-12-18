Este es mi portfolio profesional.

## Rediseño en curso (rama `rediseno-astro`)

El portfolio antiguo (raíz del repo: `index.html`, `css/`, `js/`, `piratebay/`…) es una plantilla de Codehal de 2023 y se va a sustituir por la versión nueva en Astro que está en `astro/`. La web publicada (GitHub Pages, https://quiquecove.github.io/Portfolio/) sigue siendo la antigua hasta terminar.

### Dirección elegida
Propuesta B, "plano de arquitectura" (las tres propuestas estáticas originales están en `propuestas/`), con movimiento al estilo de zulik.co pero aplicado a un perfil backend:
- Fondo de papel cuadriculado, tinta verde oscura `#1C2A24`, amarillo `#FFD84D` para marcar lo que he hecho yo, naranja `#E8590C` para los eventos.
- Tipografía única: Archivo variable (anchura 112–125 % en titulares).
- El inicio es un esquema de SaveIt! (proyecto personal) que se construye al hacer scroll en 6 pasos (`src/components/ArchStory.astro`). Hover/foco en una pieza muestra qué hice en ella.

### Confidencialidad (obligatorio)
Trabajo en una consultora. El portfolio solo enseña con detalle (código, capturas, esquemas) proyectos personales hechos en mi tiempo libre. La experiencia laboral va en términos genéricos: sector, stack y tipo de tareas, sin nombres de clientes, capturas, código ni arquitecturas internas. Antes había un esquema de la plataforma del cliente en el inicio; se sustituyó por SaveIt!.
- Cada proyecto tiene un minidiagrama que se anima al pasar el ratón (`src/components/ProjectCard.astro`). Sin bolita encima de las cajas: al usuario no le gustó.
- Todo el contenido (experiencia, formación, proyectos, enlaces) está en `src/data/cv.ts`.
- Respeta `prefers-reduced-motion`.

### Notas técnicas
- Astro 5, no 7: en mi equipo Windows Smart App Control bloquea un módulo nativo sin firmar (`satteri`) de Astro 7.
- `base: '/Portfolio'` en `astro.config.mjs`; en desarrollo la web está en `http://localhost:4321/Portfolio/`.
- `cd astro && npm install && npm run dev`. `.claude/launch.json` tiene la configuración `astro` para la vista previa.
- La fuente de verdad del contenido es mi CV (`astro/public/cv/Enrique_Huerta_Lopez_CV.pdf`).

### Pendiente
1. SaveIt ya está en `cv.ts` (código en el MacBook: `~/AndroidStudioProjects/SaveIt`). Falta el enlace: la web en Firebase Hosting (proyecto `saveit-3a9c9`) o un vídeo.
2. Revisar los flujos de Fuel Master (inventado: Repostaje → Depósito → Registro) y Comprit-It.
3. El CV en PDF (`astro/public/cv/`) aún detalla la arquitectura del cliente actual (jBPM, Kafka/Avro, SQL Server, OpenShift…). Revisarlo con el mismo criterio de confidencialidad.
4. Terminar: workflow de GitHub Pages para Astro (sustituye al de Jekyll), mover Astro a la raíz o publicar desde `astro/`, y retirar el sitio antiguo.
