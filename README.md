# Bedroom Gamedev Mobile

Una aplicación móvil para la comunidad de desarrolladores de videojuegos independientes, construida con Ionic y Angular.

## 📱 Descripción

Bedroom Gamedev Mobile es una **maqueta** de aplicación móvil diseñada para conectar a desarrolladores de videojuegos independientes. La plataforma permite a los usuarios compartir tutoriales, assets, proyectos y participar en eventos de la comunidad gamedev.

## 🚀 Tecnologías Utilizadas

- **Framework**: Ionic 8 + Angular 18
- **Lenguaje**: TypeScript
- **Estilos**: SCSS con variables CSS personalizadas
- **Arquitectura**: Standalone Components
- **Navegación**: Angular Router
- **UI Components**: Ionic Components

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── data/                    # Datos mock de la aplicación
│   │   ├── feed.data.ts         # Datos del feed principal
│   │   └── paginas.data.ts      # Configuración de páginas
│   ├── interfaces/              # Definiciones de tipos
│   │   ├── home.interface.ts    # Interfaz para elementos del feed
│   │   └── pagina.interface.ts  # Interfaz para páginas
│   ├── pages/                   # Páginas de la aplicación
│   │   ├── assets/              # Página de assets gratuitos
│   │   ├── events/              # Página de eventos
│   │   ├── login/               # Página de inicio de sesión
│   │   ├── principal/           # Página principal (feed)
│   │   ├── projects/            # Página de proyectos
│   │   ├── recover/             # Recuperación de contraseña
│   │   ├── register/            # Registro de usuarios
│   │   ├── settings/            # Configuración
│   │   ├── share/               # Compartir contenido
│   │   └── tutorials/           # Página de tutoriales
│   ├── app.component.html       # Componente raíz con menú global
│   ├── app.component.ts         # Lógica del componente raíz
│   └── app.routes.ts            # Configuración de rutas
├── theme/
│   └── variables.scss           # Variables de tema personalizadas
└── global.scss                  # Estilos globales
```

## 🏛️ Arquitectura

### Standalone Components
El proyecto utiliza la nueva arquitectura de **Standalone Components** de Angular, eliminando módulos tradicionales:

```typescript
@Component({
  selector: 'app-example',
  standalone: true,
  imports: [CommonModule, IonicComponents...],
  templateUrl: './example.component.html'
})
```

### Separación de Responsabilidades
- **Interfaces**: Definición de tipos de datos
- **Data Layer**: Datos mock centralizados
- **Pages**: Componentes standalone con lógica específica
- **Global Styles**: Variables CSS y clases utilitarias

### Flujo de Datos
```typescript
// Patrón de getters para filtrado reactivo
get tutoriales() {
  return this.feed.filter(item => item.tipo === 'tutorial');
}
```

## 🎨 Sistema de Diseño

### Filosofía Visual
**Tema oscuro moderno** que refleja el ambiente de desarrolladores indie que trabajan largas horas. Diseño profesional pero accesible.

### Paleta de Colores
```scss
// Estructura base
--ion-background-color: #0f172a    // Azul oscuro profundo
--ion-card-background: #1e293b     // Cards y contenedores
--ion-text-color: #ffffff          // Texto principal

// Colores temáticos por sección
--ion-color-primary: #6366f1       // Elementos principales (Azul)
--ion-color-secondary: #8b5cf6     // Tutoriales (Púrpura)
--ion-color-success: #10b981       // Assets (Verde)
--ion-color-warning: #f59e0b       // Proyectos (Amarillo)
--ion-color-danger: #ef4444        // Eventos (Rojo)
```

### Tipografía
```scss
// Jerarquía de texto
.title-primary {    // 24px, Bold, Color primario
.title-secondary {  // 20px, Semi-bold, Blanco
.text-muted {       // 14px, Regular, Gris claro

// Fuente base
font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
```

### Componentes Reutilizables
```scss
// Cards con efectos
.content-card {
  background: var(--ion-card-background);
  border-radius: 0.75rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.2s ease;
  
  &:hover { transform: translateY(-2px); }
}

// Botones temáticos
.btn-primary {
  --background: var(--ion-color-primary);
  --color: #ffffff !important;
  font-weight: 600;
}

// Formularios estilizados
.form-container {
  background: var(--ion-card-background);
  border-radius: 0.75rem;
  padding: 2rem;
  box-shadow: 0 10px 15px rgba(0,0,0,0.1);
}
```

### Iconografía
Uso consistente de **Ionicons** con significado semántico:
- `home-outline`: Inicio
- `book-outline`: Tutoriales
- `images-outline`: Assets
- `code-working-outline`: Proyectos
- `calendar-outline`: Eventos

## 📋 Funcionalidades Implementadas

### Autenticación (Maqueta)
- ✅ Formulario de login con navegación a `/principal`
- ✅ Registro de usuarios con navegación a `/login`
- ✅ Recuperación de contraseña
- ✅ Formularios estilizados con iconos

### Contenido Principal
- ✅ **Feed principal** (`/principal`) - Todos los elementos sin filtro
- ✅ **Tutoriales** (`/tutorials`) - Filtrados por `tipo === 'tutorial'`
- ✅ **Assets** (`/assets`) - Filtrados por `tipo === 'asset'`
- ✅ **Proyectos** (`/projects`) - Filtrados por `tipo === 'proyecto'`
- ✅ **Eventos** (`/events`) - Filtrados por `tipo === 'evento'`

### Interacción
- ✅ **Menú lateral global** con iconos y navegación
- ✅ **Formulario de compartir** (`/share`) con campos completos
- ✅ **Cards interactivas** con efectos hover
- ✅ **Chips de categoría** con colores temáticos
- ✅ **Diseño responsive** para móvil y desktop

## 🛠️ Instalación y Desarrollo

### Prerrequisitos
```bash
npm install -g @ionic/cli
```

### Instalación
```bash
# Clonar el repositorio
git clone [url-del-repositorio]
cd BedroomGamedev-Mobile

# Instalar dependencias
npm install

# Ejecutar en desarrollo
ionic serve
```

### Comandos Disponibles
```bash
# Desarrollo
ionic serve                    # Servidor de desarrollo
ionic serve --lab            # Vista de múltiples plataformas

# Build
ionic build                   # Compilar para producción
ionic capacitor build ios     # Build para iOS
ionic capacitor build android # Build para Android
```

## 📱 Páginas y Navegación

### Páginas Públicas
- **Login** (`/login`) - Inicio de sesión
- **Register** (`/register`) - Registro de usuarios
- **Recover** (`/recover`) - Recuperación de contraseña

### Páginas Privadas (Requieren Login)
- **Principal** (`/principal`) - Feed principal con todo el contenido
- **Tutoriales** (`/tutorials`) - Tutoriales filtrados
- **Assets** (`/assets`) - Recursos gratuitos filtrados
- **Proyectos** (`/projects`) - Proyectos de la comunidad filtrados
- **Eventos** (`/events`) - Eventos y actividades filtrados
- **Compartir** (`/share`) - Formulario para subir contenido
- **Configuración** (`/settings`) - Ajustes de usuario

### Sistema de Navegación
- **Menú global**: Definido en `app.component.html`
- **Rutas**: Configuradas en `app.routes.ts`
- **Guards**: Preparado para implementar autenticación real

## 🎯 Temática: Bedroom Gamedev

La aplicación está diseñada para la comunidad de **desarrolladores de videojuegos independientes** (indie gamedev), específicamente aquellos que trabajan desde casa o en pequeños estudios ("bedroom developers").

### Tipos de Contenido
- **Tutoriales**: Guías y enseñanzas sobre desarrollo de juegos
- **Assets**: Sprites, sonidos, modelos 3D de uso libre
- **Proyectos**: Juegos en desarrollo o completados
- **Eventos**: Game jams, conferencias, meetups

### Comunidad Objetivo
- Desarrolladores indie
- Estudiantes de game development
- Artistas digitales
- Diseñadores de juegos
- Programadores interesados en gamedev

### Elementos Visuales Específicos
- **Colores oscuros**: Ambiente de desarrollo nocturno
- **Acentos vibrantes**: Creatividad del gamedev
- **Tipografía técnica**: Legible para desarrolladores
- **Iconografía específica**: Símbolos de desarrollo y creatividad

## 🔮 Estado Actual: Maqueta

Esta aplicación es actualmente una **maqueta funcional** que incluye:

### ✅ Implementado
- Interfaz de usuario completa con tema consistente
- Navegación entre páginas con menú lateral
- Formularios funcionales (sin backend)
- Sistema de filtrado por categorías
- Diseño responsive para móvil y desktop
- Componentes reutilizables y escalables
- Datos mock centralizados
- Arquitectura preparada para producción

### 🚧 Pendiente para Producción
- Integración con backend/API REST
- Autenticación real con JWT
- Base de datos (PostgreSQL/MongoDB)
- Subida de archivos e imágenes
- Sistema de usuarios y perfiles
- Notificaciones push
- Funcionalidades sociales (likes, comentarios, seguir usuarios)
- Búsqueda y filtros avanzados
- Sistema de moderación
- Analytics y métricas

## 🚀 Escalabilidad

### Para Producción
1. **Backend Integration**: Reemplazar data files con servicios HTTP
2. **State Management**: Implementar NgRx para estado global
3. **Authentication**: Guards, interceptors y JWT
4. **Performance**: Lazy loading y OnPush change detection
5. **Testing**: Unit tests y E2E con Cypress
6. **CI/CD**: Pipeline de despliegue automatizado

### Estructura Preparada
- ✅ Interfaces listas para API responses
- ✅ Componentes desacoplados de datos
- ✅ Estilos modulares y mantenibles
- ✅ Navegación escalable
- ✅ Arquitectura de componentes standalone

## 🔧 Configuración Técnica

### TypeScript Strict Mode
- Tipado fuerte en todas las interfaces
- Validación en tiempo de compilación
- IntelliSense mejorado

### Responsive Design
```scss
@media (max-width: 768px) {
  .custom-card { margin: 0.5rem; padding: 1rem; }
}
```

### Performance
- Lazy loading de páginas
- Optimización de imágenes
- Componentes standalone para mejor tree-shaking

## 📄 Licencia

Este proyecto es una maqueta educativa y de demostración.

## 👥 Contribución

Como este es un proyecto de maqueta, las contribuciones están enfocadas en:
- Mejoras de UI/UX
- Optimización de código
- Documentación
- Nuevas funcionalidades de interfaz
- Preparación para backend

---

**Nota**: Esta aplicación es una demostración técnica y no incluye funcionalidades de backend. Todos los datos son simulados y las acciones no persisten. La arquitectura está preparada para integración con APIs reales.