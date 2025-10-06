# Frontend - Aplicación de Personalización de Ropa 3D

Este proyecto utiliza Next.js 14, React y Three.js para crear una aplicación web interactiva de personalización de ropa en 3D.

## 🚀 Tecnologías Utilizadas

- **Next.js 14** - Framework de React con App Router
- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Three.js** - Biblioteca de gráficos 3D
- **React Three Fiber** - React renderer para Three.js
- **React Three Drei** - Utilidades para React Three Fiber
- **Zustand** - Gestión de estado ligera
- **Tailwind CSS** - Framework de CSS utility-first

## 📦 Estructura del Proyecto

```
frontend/
├── app/
│   ├── page.tsx              # Página principal
│   ├── layout.tsx            # Layout principal
│   └── globals.css           # Estilos globales
├── components/
│   ├── ClothingCustomizer.tsx    # Componente principal del customizador
│   ├── ClothingModel.tsx         # Modelo 3D de la prenda
│   ├── CustomizationPanel.tsx    # Panel de controles
│   └── LoadingSpinner.tsx        # Indicador de carga
├── store/
│   └── clothingStore.ts      # Estado global con Zustand
├── public/                   # Archivos estáticos y modelos 3D
└── package.json
```

## 🎯 Características Actuales

- ✅ Visualización 3D de prendas en tiempo real
- ✅ Selector de colores (presets + personalizado)
- ✅ Controles de cámara (zoom, pan, rotate)
- ✅ Rotación automática opcional
- ✅ Iluminación y sombras realistas
- ✅ Interfaz responsive
- ✅ Gestión de estado con Zustand

## 🔮 Próximas Características

- 🔄 Carga de modelos 3D personalizados (GLB/GLTF)
- 🎨 Sistema de texturas y patrones
- 🖼️ Añadir logos e imágenes
- 💾 Guardar y cargar diseños
- 📸 Captura de screenshots
- 🛒 Integración con carrito de compras
- 👕 Múltiples tipos de prendas
- 📱 Optimización móvil mejorada

## 🚀 Cómo Empezar

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

## 📝 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Crea la build de producción
- `npm start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## 🎨 Personalización

### Añadir nuevos colores predefinidos

Edita el array `PRESET_COLORS` en `components/CustomizationPanel.tsx`:

```typescript
const PRESET_COLORS = [
  { name: 'Tu Color', value: '#HEX' },
  // ... más colores
];
```

### Cargar modelos 3D personalizados

1. Coloca tus archivos `.glb` o `.gltf` en la carpeta `public/models/`
2. Usa el componente `useGLTF` de Drei en `ClothingModel.tsx`

```typescript
import { useGLTF } from '@react-three/drei';

const { scene } = useGLTF('/models/tu-modelo.glb');
```

## 🔧 Configuración Adicional

### Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 📚 Recursos Útiles

- [Documentación de Next.js](https://nextjs.org/docs)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Three.js](https://threejs.org/docs)
- [Drei Helpers](https://github.com/pmndrs/drei)
- [Zustand](https://github.com/pmndrs/zustand)

## 🤝 Contribuir

Este es un proyecto en desarrollo activo. Sugerencias y mejoras son bienvenidas!

## 📄 Licencia

MIT
