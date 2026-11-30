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
- Las capturas remotas documentan la versión visual previa; se actualizarán después de validar las nuevas pantallas en escritorio y móvil. No publicar imágenes no verificadas.
- El remoto tiene un commit adicional (`b1bbfe6`, añade `LICENSE`) cuyo padre es el `HEAD` local (`8c05778`). El dueño sincronizará `main` antes de publicar sus cambios; no se modificó GitHub desde el conector.
