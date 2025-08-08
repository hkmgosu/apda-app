# APDA UdeC - Asociación del Personal Docente y Administrativo

Una aplicación móvil y web desarrollada con React Native y Expo para la Asociación del Personal Docente y Administrativo de la Universidad de Concepción.

## 📱 Características

- **Multiplataforma**: Funciona en iOS, Android y Web
- **Diseño Institucional**: Colores y branding oficial de APDA UdeC
- **Interfaz Responsive**: Optimizada para móviles y pantallas grandes
- **Navegación Intuitiva**: Acceso fácil a todos los servicios

## 🎨 Funcionalidades Principales

### 🏠 Pantalla Principal
- Banner principal con imagen institucional
- Grid de servicios con iconos
- Sección de noticias y comunicados
- Footer con información de contacto y campus

### 📋 Servicios Disponibles
- **💼 Beneficios APDA**: Información sobre beneficios para asociados
- **👥 Directorio**: Contactos y directorios institucionales
- **📅 Reuniones**: Información sobre reuniones y asambleas
- **📋 Estatutos**: Documentos oficiales de la asociación
- **🏥 Beneficios de Salud**: Sistema médico y prestaciones
- **👨‍⚕️ Comisión Médica**: Información médica institucional
- **🎓 Beneficios Educación**: Apoyo educacional para asociados
- **🔗 Enlaces Útiles**: Links importantes y recursos
- **📝 Libro de Reclamos**: Sistema de feedback y reclamos

### 🎨 Diseño Visual
- **Colores Institucionales**: Paleta oficial APDA UdeC
- **Tipografía Consistente**: Jerarquía visual clara
- **Iconografía**: Emojis y elementos visuales intuitivos
- **Sombras y Profundidad**: Interfaz moderna con Material Design

## 🛠️ Tecnologías Utilizadas

- **React Native**: Framework principal
- **Expo**: Plataforma de desarrollo y deployment
- **TypeScript**: Tipado estático para mayor robustez
- **React Navigation**: Navegación entre pantallas
- **React Native SVG**: Gráficos vectoriales
- **Expo Linear Gradient**: Gradientes y efectos visuales

## 🏗️ Estructura del Proyecto

```
apda-app/
├── assets/                 # Imágenes y recursos
│   ├── Banner-Home.png     # Banner principal
│   └── logo.png           # Logo institucional
├── components/            # Componentes reutilizables
│   ├── Footer.tsx         # Footer con layout responsive
│   ├── hooks/             # Hooks personalizados
│   │   └── useWebScroll.tsx
│   ├── SimpleBackground.tsx
│   ├── APDALogoSimple.tsx
│   └── APDAImageBackground.tsx
├── navigation/            # Configuración de navegación
│   └── SimpleNavigator.tsx
├── screens/               # Pantallas de la aplicación
│   ├── native/           # Pantallas nativas
│   └── web/              # Pantallas web
│       └── apda/         # Pantallas específicas APDA
│           ├── NewsScreen.tsx      # Pantalla principal
│           ├── BenefitsScreen.tsx  # Beneficios
│           └── DirectorsScreen.tsx # Directorio
├── services/             # Servicios y APIs
├── theme/               # Configuración de tema
│   └── colors.ts        # Colores institucionales
├── App.tsx              # Componente principal
├── app.json            # Configuración Expo
└── package.json        # Dependencias
```

## 🎯 Características Técnicas

### 📱 Responsive Design
- **Móvil**: Layout vertical optimizado para pantallas pequeñas
- **Web**: Layout horizontal con aprovechamiento de espacio
- **Tablet**: Adaptación automática según tamaño de pantalla

### 🎨 Tema Institucional
```typescript
// Colores oficiales APDA UdeC
const APDAColors = {
  primary: '#1B4B82',        // Azul institucional
  primaryLight: '#3D6AA3',   // Azul claro
  background: '#F5F7FA',     // Fondo principal
  surface: '#FFFFFF',        // Superficies
  // ... más colores
}
```

### 🔧 Optimizaciones Web
- Hook `useWebScroll` para manejo de scroll en navegadores
- Footer horizontal en pantallas grandes
- Propiedades específicas para React Native Web
- Manejo de viewport y CSS custom

## 🚀 Instalación y Desarrollo

### Prerrequisitos
- Node.js (versión 18 o superior)
- Expo CLI
- Git

### Instalación
```bash
# Clonar repositorio
git clone [URL_DEL_REPOSITORIO]
cd apda-app

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
```

### Comandos Disponibles
```bash
# Desarrollo
npm start          # Inicia Expo
npm run web        # Versión web
npm run android    # Android (requiere emulador/dispositivo)
npm run ios        # iOS (requiere Xcode en macOS)

# Build
npm run build:web  # Build para web
expo build:android # Build para Android
expo build:ios     # Build para iOS
```

## 🌐 Deployment

### Web
La aplicación web se puede deployar en cualquier servicio de hosting estático:
- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting

### Móvil
- **Android**: Google Play Store via Expo
- **iOS**: App Store via Expo (requiere cuenta desarrollador Apple)

## 📞 Información de Contacto APDA

### 🏢 Sede Principal
- **📍 Dirección**: Edmundo Larenas 220, Concepción, Chile
- **📞 Teléfonos**:
  - Servicio Médico: 41 3839703-04-05
  - Fondo de Indemnización: 41 3839706
- **✉️ Email**: info@apda.cl

### 🏫 Campus
- **Campus Chillán**: Av. Vicente Méndez 595 - Fono: 42 2208720
- **Campus Los Ángeles**: Juan Antonio Coloma 0201 - Fono: 43 2405228

## 🤝 Contribución

Este es un proyecto interno de APDA UdeC. Para contribuciones o reportar issues:

1. Crear un issue describiendo el problema o mejora
2. Fork del repositorio
3. Crear branch para la funcionalidad
4. Commit con mensajes descriptivos
5. Pull request con descripción detallada

## 📄 Licencia

© 2025 APDA - Universidad de Concepción. Todos los derechos reservados.

---

**Desarrollado con ❤️ para la comunidad APDA UdeC**
