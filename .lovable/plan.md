

# HEROTASK — Rediseño Gamificado AEC

## Visión

Transformar la app actual en **HEROTASK**, un sistema de misiones gamificado con estética táctica/heroica orientado al sector AEC (Arquitectura, Ingeniería, Construcción). Basado en las 5 pantallas de referencia (STITCH).

## Pantallas a implementar (basadas en la imagen)

### 1. Dashboard Principal — "Estatus de la Base"
- Header con nombre del proyecto/distrito activo + icono de notificación con badge
- Subtítulo "SECTOR ALFA-9" (nombre del sector/equipo)
- **3 StatCards rediseñadas** con iconos y subtextos contextuales:
  - "Misiones Completadas" con indicador de tendencia semanal
  - "En Curso (Activas)" con indicador de prioridad alta detectada
  - "Pendientes de Despliegue" con alerta de atención inmediata
- Sección "Proyectos Disponibles" con cards por proyecto mostrando cubos y cantidad de misiones
- Navegación inferior: Misiones, Progreso, Alertas, Ajustes (con iconos renovados)

### 2. Sincronización de Planner (reemplaza CSVImport)
- Header "HEROTASK" con icono de sincronización
- Banner hero "Conexión Activa / Sincronización de Planner" con descripción AEC
- Indicador "Última sincronización: Hace X minutos"
- Lista de proyectos disponibles con iconos, cubos y misiones
- Opción de filtrar proyectos

### 3. Centro de Pruebas de Alerta (reemplaza SettingsPanel)
- Título "SIMULACIÓN DE MISIÓN — Centro de Pruebas de Alerta"
- Card "Activador Planner" con lista de misiones y sus estados:
  - Badge "ATRASADA" (rojo) con tiempo de vencimiento
  - Badge "PRÓXIMA" con días restantes
- Botón "SIMULAR RETRASO" para probar alertas
- Mensajes graciosos y presionantes para urgencias (1 día)
- Mensajes menos invasivos para pendientes de la semana

### 4. Vista de Misión Individual (nueva)
- Badge de prioridad prominente (URGENTE en rojo)
- Título de la misión en grande
- Avatar del responsable con nombre y rol ("Lead Urban Planner")
- Botón "Iniciar Enfoque Profundo"
- Navegación inferior: Enfoque, Priorizar, Trabajo, Profundo, Ajustes

### 5. Dashboard "Mi Enfoque" (nueva)
- Header "Focus Mode" con avatar
- Progreso diario: "2/5 tasks done today" con barra
- Card de misión con badge de prioridad y estrella/favorito
- Vista centrada en el héroe individual

## Cambios técnicos

### Archivos a modificar

**`src/lib/types.ts`**
- Agregar interfaces: `Project`, `Badge` (con iconos/nombres AEC)
- Nuevos tipos de alerta con mensajes humorísticos
- Agregar campo `role` al Hero (e.g. "Lead Urban Planner", "BIM Specialist")
- Agregar `favorited` boolean a Mission

**`src/lib/data.ts`**
- Mock data con terminología AEC (Bantue, Distrito Plaza, etc.)
- `buildProjects()` function para agrupar misiones por Etiqueta
- Mensajes de alerta graciosos según urgencia

**`src/lib/alerts.ts`**
- Mensajes humorísticos para alertas de 1 día: frases tipo "¡Soldado, tu misión explota mañana! 💣"
- Mensajes relajados para pendientes semanales: "Tranquilo, tienes 5 días... pero no te confíes 🧐"

**`src/components/StatCard.tsx`**
- Rediseñar con subtexto contextual, icono e indicadores de tendencia
- Layout horizontal más compacto como en la referencia

**`src/components/BottomNav.tsx`**
- 5 tabs: Misiones, Progreso, Alertas, Ranking, Ajustes
- Iconos actualizados con estilo táctico

**`src/components/HeroRanking.tsx`**
- Avatares de superhéroe (emojis/iconos temáticos)
- Badges visuales de logros AEC
- Roles del sector (BIM Manager, Diseñador Urbano, etc.)

**`src/components/MissionList.tsx`**
- Cards con badges de estado coloridos (ATRASADA, PRÓXIMA, VIGENTE)
- Nombre del proyecto visible
- Tap para abrir vista detalle de misión

**`src/components/CSVImport.tsx` → `src/components/PlannerSync.tsx`**
- Renombrar y rediseñar como "Sincronización de Planner"
- Banner hero con estado de conexión
- Lista de proyectos detectados post-import

### Archivos nuevos

**`src/components/MissionDetail.tsx`**
- Vista de misión individual con prioridad, responsable, botón de enfoque

**`src/components/AlertCenter.tsx`**
- Centro de alertas con simulación, lista de misiones próximas/atrasadas
- Mensajes gamificados y graciosos

**`src/components/FocusMode.tsx`**
- Vista "Mi Enfoque" con progreso diario del héroe
- Misiones prioritarias del día

**`src/components/ProjectCard.tsx`**
- Card de proyecto con icono, nombre, cubos y misiones

**`src/pages/Index.tsx`**
- Reestructurar para manejar las 5+ vistas con navegación
- Header dinámico según la vista activa
- Estado de misión seleccionada para detalle

### Estilo visual
- Mantener tema oscuro actual
- Reforzar el color teal/cyan como acento principal
- Badges de estado más prominentes con colores saturados
- Tipografía Space Grotesk para títulos más bold
- Animaciones sutiles (pulse-glow en alertas urgentes)
- Agregar keyframe animations para transiciones entre vistas

