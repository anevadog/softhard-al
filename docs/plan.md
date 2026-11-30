# Plan de trabajo — SoftHard A&L

## Estado actual

- Proyecto de portfolio terminado en Fases 1–5; las ampliaciones funcionales quedan fuera del alcance vigente.
- La landing y las vistas de registro, inicio de sesión y carrito recibieron una renovación estructural, sin modificar sus flujos de servidor.
- Registro, login y carrito vacío se revisaron en navegador; falta revisar en móvil y el carrito con líneas.
- GitHub es público y su README coincide con el README local de `main`; las capturas publicadas siguen mostrando la versión anterior de la landing y no incluyen registro, login ni carrito.
- `origin/main` en GitHub añadió `LICENSE` en `b1bbfe6` sobre `8c05778`; ese commit todavía no está en el historial local. Sincronizarlo antes de intentar publicar cambios propios.
- `/productos` llega al PostgreSQL local en `localhost:5432`, pero la autenticación falla (`28P01`). El puerto lo ocupa un proceso PostgreSQL de Windows; `docker compose ps --all` no muestra contenedores ni existe el volumen `softhard_pgdata`. No se cambió `.env` ni se inició una base vacía.
- ESLint y TypeScript pasan; no se ejecutaron tests ni build.

## Ideas para después

- Revisar landing, autenticación y carrito en un viewport móvil.
- Capturar la landing renovada y las pantallas de registro, login y carrito; actualizar la sección de capturas del README una vez validada la vista móvil y el carrito con líneas.
- Tras recuperar `/productos`, agrupar módulos y sus tests de `src/lib` por dominio: auth, catálogo, solicitudes/taller, facturación y compartido. Mantener intactas las rutas de `src/app`, y las capas ya separadas de `src/server` y `src/components`.
- Para recuperar la base existente sin arriesgar datos, el dueño debe poner la credencial vigente de PostgreSQL 16 en su `.env` local; no compartirla por chat. Después se vuelve a probar `/productos` y se revisan las migraciones pendientes antes de aplicarlas.
- Cualquier ampliación funcional futura necesita primero su spec en `docs/specs/`.
