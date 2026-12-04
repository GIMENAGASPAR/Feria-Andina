# Comparativa M1 · calcularTotal

## Herramientas usadas
- Herramienta A: GitHub Copilot.
- Herramienta B: Google Antigravity.

## Comparación

| Criterio | GitHub Copilot | Google Antigravity |
|---|---|---|
| Tiempo hasta una versión aceptable | Completó la implementación en 33 segundos. | Generó la implementación y preparó la configuración necesaria para ejecutar los tests. |
| Correcciones necesarias | No fue necesario corregir la función ni los tests generados. Quedó pendiente configurar el entorno para ejecutar Vitest. | Fue necesario autorizar la creación de `package.json`, `tsconfig.json` y la instalación de Vitest y TypeScript. |
| Tests (¿pasan? ¿cubren casos borde?) | Generó los tres tests solicitados, pero no pudo ejecutarlos porque el repositorio no tenía `package.json` ni dependencias configuradas. | Los tres tests pasaron: carrito vacío, producto con descuento y cantidad negativa. También se ejecutó TypeScript sin errores. |
| Fidelidad a AGENTS.md | Respetó la consigna y no agregó dependencias sin autorización. | Solicitó autorización antes de agregar las dependencias necesarias, respetando las instrucciones del proyecto. |

## Qué acepté, qué corregí y por qué

Acepté las implementaciones de ambas herramientas porque generaron la función `calcularTotal` y los tres tests solicitados.

En Copilot, el código generado cumplió con la consigna y el comando `git diff --check` pasogit branch --show-current
git status
git add docs/comparativa-m1.md
git commit -m "docs: agregar comparativa de herramientas M1"
git push origin main. Sin embargo, no fue posible ejecutar los tests porque el proyecto todavía no tenía configuradas las dependencias.

En Antigravity, autoricé la configuración necesaria para ejecutar Vitest. Después comprobé que los tres tests pasaran y que TypeScript no informara errores.

Esta comparación demuestra la importancia de revisar el código y comprobar los resultados antes de aceptar lo generado por una IA.

## Un caso borde que el prompt no contemplaba

Un caso borde posible es recibir un descuento menor que 0 o mayor que 1. La consigna establece que el descuento debe estar entre 0 y 1, pero no especifica qué debe hacer la función si recibe un valor fuera de ese rango.

Sería conveniente definir una validación para esos valores en una futura mejora.

## Para qué tarea usaría cada herramienta

Usaría GitHub Copilot para generar funciones y tests durante la programación, ya que pudo producir rápidamente una implementación que cumplía con la consigna.

Usaría Google Antigravity para tareas que requieren trabajar con varios archivos y preparar la configuración del proyecto, ya que pudo completar también ese paso, con autorización.

En ambos casos, revisaría el código generado y ejecutaría los tests antes de aceptar los cambios.