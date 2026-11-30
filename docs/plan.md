# Plan de trabajo — SoftHard A&L

## Estado actual

- Proyecto de portfolio terminado en Fases 1–5; las ampliaciones funcionales quedan fuera del alcance vigente.
- La landing y las vistas de registro, inicio de sesión y carrito recibieron una renovación estructural, sin modificar sus flujos de servidor.
- Registro, login y carrito vacío se revisaron en navegador en escritorio; se añadieron capturas nuevas a `docs/capturas/` y se enlazaron desde el README. Queda validar viewport móvil y carrito con productos.
- GitHub es público. `main` local incluye `79587d5` y aparece **1 commit por delante de `origin/main`**; la renovación visual ya está comprometida localmente. Las capturas y el README de esta tarea siguen sin commit.
- El último commit remoto conocido, `b1bbfe6`, añade la licencia y es padre del HEAD local anterior; no hay una divergencia que resolver. Publicar cuando el dueño revise las capturas y prepare el segundo commit.
- `/productos` llega al PostgreSQL local en `localhost:5432`, pero la autenticación falla (`28P01`). El puerto lo ocupa un proceso PostgreSQL de Windows; `docker compose ps --all` no muestra contenedores ni existe el volumen `softhard_pgdata`. No se cambió `.env` ni se inició una base vacía.
- ESLint y TypeScript pasan en la revisión anterior; no se ejecutaron tests ni build en esta tarea.

## Ideas para después

- Revisar landing, autenticación y carrito en un viewport móvil; ampliar las capturas si hace falta.
- Reorganizar `src/lib` y sus tests por dominios tras acordar el mapa de movimientos; no se han movido archivos porque las instrucciones locales exigen aprobación antes de moverlos.
- Para recuperar la base existente sin arriesgar datos, el dueño debe poner la credencial vigente de PostgreSQL 16 en su `.env` local; no compartirla por chat. Después se vuelve a probar `/productos` y se revisan las migraciones pendientes antes de aplicarlas.
- Cualquier ampliación funcional futura necesita primero su spec en `docs/specs/`.
