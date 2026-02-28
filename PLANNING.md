# PLANNING – UI Sidebar System

## Estimación inicial vs tiempo real invertido

| Módulo | Estimación inicial | Tiempo real invertido |
|--------|--------------------|-----------------------|
| Setup proyecto (Vite + estructura base) | 45m | 55m |
| Sistema de diseño (UI shared components) | 1h 30m | 1h 40m |
| Crear Plan (form + validaciones + condiciones) | 1h 15m | 1h 30m |
| Detalle de Sala | 25m | 20m |
| Incidencia (comentarios + medios + preview modal) | 1h | 1h 10m |
| Orden de Trabajo (tabla + historial) | 45m | 50m |
| Perfil de Usuario (avatar + tags + estado) | 30m | 25m |
| Ajustes UX (scroll, contraste, layout, fixes TS) | 45m | 45m |

**Total estimado:** 6h 55m  
**Total real:** 6h 55m

---

## Observaciones

- Se priorizó reutilización: una base UI en `shared/ui` aceleró la construcción de módulos.
- El mayor ajuste de tiempo estuvo en “Incidencia” por el preview modal de medios.
- Se mantuvo enfoque en consistencia visual, navegación clara y modularidad (FSD / DDD light).

## Justificación breve de decisiones de estructura

Se adoptó una estructura inspirada en **Feature-Sliced Design (FSD)** y principios de **DDD (ligero)** para que el proyecto escale sin desorden:

- **`shared/ui/`**: componentes puramente reutilizables (Button, Card, Input, Modal, Table, etc.).  
  **Justificación:** evita duplicación, asegura consistencia visual y permite que nuevas pantallas se armen rápidamente con el mismo “design system”.

- **`entities/`**: modelos de dominio y mocks (tipos y datos base por entidad: plan, room, incidence, work-order, user).  
  **Justificación:** separa el “qué es” (dominio/datos) del “cómo se usa” (features). Mantiene claro el contrato de datos.

- **`features/`**: implementación de cada módulo funcional (CreatePlanForm, RoomDetailSidebar, IncidenceSidebar, WorkOrderSidebar, UserProfileSidebar).  
  **Justificación:** agrupa UI + lógica de interacción por caso de uso; facilita mantenimiento y futuras integraciones (API, estados globales).

- **`app/`**: composición del layout general (AppShell).  
  **Justificación:** centraliza decisiones de layout (scroll horizontal del canvas, altura de pantallas) y evita acoplarlo a features.

Además:
- Se evitó acoplar estilos a pantallas específicas; se prefirió componentes y estilos locales (`*.module.css`) para mantener **aislamiento** y **predecibilidad**.
- Se priorizó un flujo incremental: primero layout/kit UI, luego módulos, luego refinamiento UX (scroll, contraste, previews).