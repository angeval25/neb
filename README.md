<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Baloncesto NEB - Elite Academy Management

Sistema de gestión para academia de baloncesto con roles de jugador, coach, admin y master.

## Características

- 🏀 Gestión de inscripciones y pagos
- 👥 Múltiples roles de usuario (Jugador, Coach, Admin, Master)
- 🤖 Integración con Gemini AI para feedback personalizado
- 📊 Dashboard con métricas y reportes
- 🎨 Interfaz moderna y responsive
- ♿ Accesibilidad mejorada (ARIA labels, navegación por teclado)
- 🔒 Validación de formularios y manejo seguro de datos
- ⚡ Estados de carga y manejo de errores robusto

## Mejoras Implementadas

### Seguridad
- ✅ Validación de entrada en formularios
- ✅ Sanitización de datos
- ✅ Manejo seguro de API keys con variables de entorno
- ✅ Validación de datos en localStorage
- ✅ Protección contra XSS

### Experiencia de Usuario
- ✅ Estados de carga en operaciones asíncronas
- ✅ Mensajes de error claros y útiles
- ✅ Validación en tiempo real de formularios
- ✅ Error Boundary para capturar errores inesperados
- ✅ Indicadores visuales de estado

### Arquitectura
- ✅ Context API para gestión de estado de usuario
- ✅ Separación de responsabilidades
- ✅ Utilidades reutilizables de validación
- ✅ Tipos TypeScript mejorados
- ✅ Manejo centralizado de errores

### Accesibilidad
- ✅ ARIA labels en elementos interactivos
- ✅ Navegación por teclado mejorada
- ✅ Focus states visibles
- ✅ Etiquetas semánticas correctas

## Prerequisitos

- Node.js 18+ 
- npm o yarn

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
   - Crea un archivo `.env.local` en la raíz del proyecto
   - Agrega tu API key de Gemini:
```env
VITE_GEMINI_API_KEY=tu_api_key_aqui
```
   - Obtén tu API key en: https://aistudio.google.com/app/apikey

3. Ejecutar en desarrollo:
```bash
npm run dev
```

4. Compilar para producción:
```bash
npm run build
```

5. Previsualizar build de producción:
```bash
npm run preview
```

## Estructura del Proyecto

```
├── components/          # Componentes reutilizables
│   ├── DashboardLayout.tsx
│   └── ErrorBoundary.tsx
├── contexts/           # Contextos de React
│   └── UserContext.tsx
├── pages/             # Páginas de la aplicación
│   ├── Admin/
│   ├── Coach/
│   ├── Player/
│   ├── HomePage.tsx
│   ├── LoginPage.tsx
│   └── EnrollmentPage.tsx
├── services/          # Servicios externos
│   └── geminiService.ts
├── utils/             # Utilidades
│   └── validation.ts
├── types.ts           # Tipos TypeScript
└── constants.tsx      # Constantes y datos mock
```

## Roles de Usuario

- **Player (Jugador)**: Ver estadísticas, pagos y entrenamientos
- **Coach (Entrenador)**: Gestionar inscripciones y ver dashboard
- **Admin**: Administrar pagos, ver reportes y configurar landing
- **Master**: Acceso completo a todas las funcionalidades

## Tecnologías Utilizadas

- React 19
- TypeScript
- React Router DOM
- Vite
- Tailwind CSS
- Recharts (gráficos)
- Google Gemini AI

## Notas de Desarrollo

- El sistema usa datos mock para desarrollo
- Los botones de debug en la esquina inferior izquierda permiten cambiar de rol rápidamente
- La API key de Gemini es opcional; la app funcionará sin ella pero sin feedback de AI

## Licencia

© 2024 Academia de Baloncesto NEB
