# Decisiones de diseño

## 2026-11-30 — Renovación de la identidad visual de la landing

- Se conserva el alcance de la spec completada de Fase 1: portada, servicios, pasos y contacto.
- Se adopta una dirección editorial de taller: carbón, papel cálido y naranja señalética, con tipografía de gran escala y módulos asimétricos.
- La ilustración SVG del hero representa un equipo en diagnóstico. Es código del proyecto, accesible como imagen y no depende de recursos externos.
- La jerarquía ahora recorre portada, catálogo de servicios en retícula irregular, proceso cronológico y contacto de acción directa.
- No se añaden dependencias ni se cambia la funcionalidad existente.

## 2026-11-30 — Cuenta de cliente y carrito

- Registro e inicio de sesión comparten un marco visual: panel de marca y flujo en escritorio, formulario centrado en una superficie cálida. Se mantienen separadas las páginas y sus acciones.
- El carrito conserva sus estados vacío, cargando, error y con artículos; el resumen destaca el total y explica la caducidad de 48 horas del pedido pendiente.
- La sesión de revisión confirmó el estado vacío. La base local rechazó las credenciales al abrir `/productos`, impidiendo comprobar una cesta con artículos.

## 2026-11-30 — Alcance de la reorganización del código

- La auditoría muestra que `src/app`, `src/components` y `src/server` ya están agrupados por rutas y responsabilidad. El punto más plano es `src/lib`, con reglas de varios dominios en el mismo nivel.
- Cuando la conexión local esté resuelta, agrupar ese plano por dominio y actualizar imports. No mover rutas App Router ni mezclar acciones, consultas y UI.

## 2026-11-30 — Presentación del repositorio en GitHub

- La revisión de solo lectura confirmó que `anevadog/softhard-al` es público y que el README remoto coincide con el README del `HEAD` local.
- Las nuevas capturas de landing, registro, inicio de sesión y carrito vacío se revisaron en escritorio y se añadieron a `docs/capturas/`; el README local ya las referencia. Falta validación móvil antes de considerar cerrada la documentación visual.
- El último commit remoto conocido (`b1bbfe6`, añade `LICENSE`) ya forma parte del historial local. `main` está un commit por delante de `origin/main` por la renovación visual; no se modificó GitHub desde el conector.

## 2026-11-30 — Organización documental y siguiente reordenación

- `docs/specs/`, `docs/capturas/`, `docs/plan.md` y `docs/decisiones.md` están en ubicaciones coherentes. No se moverán documentos.
- El README describe ahora `src/lib` de forma resumida, ya que el código aún está plano. La reagrupación de sus módulos y tests queda pendiente de aprobar el mapa de movimientos.
- La captura del carrito representa intencionadamente el estado vacío. No se añadieron productos demo ni se modificó la base de datos; la conexión local sigue rechazando la contraseña con `28P01`.
