# Modelos 3D

Esta carpeta debe contener tus modelos 3D en formato GLB o GLTF.

## 📁 Estructura Recomendada

```
public/
├── models/
│   ├── tshirt.glb          # Camiseta básica
│   ├── hoodie.glb          # Sudadera con capucha
│   ├── pants.glb           # Pantalones
│   └── ...
└── textures/
    ├── fabric-cotton.jpg
    ├── fabric-denim.jpg
    └── ...
```

## 🎨 Formatos Soportados

- **GLB** (recomendado) - Formato binario de glTF, todo en un solo archivo
- **GLTF** - Formato JSON de glTF con archivos externos

## 🔨 Herramientas para Crear/Editar Modelos 3D

- **Blender** (gratuito) - https://www.blender.org/
- **SketchFab** - Marketplace de modelos 3D
- **Ready Player Me** - Para avatares 3D
- **CLO 3D** - Específico para diseño de ropa

## 📝 Optimización de Modelos

Para mejor rendimiento web:

1. **Reducir polígonos**: Mantén el conteo de polígonos bajo (<50k)
2. **Texturas optimizadas**: Usa texturas de 1024x1024 o 2048x2048
3. **Compresión**: Usa Draco compression para GLB files
4. **Materiales**: Limita a 2-3 materiales por modelo

## 🌐 Recursos de Modelos 3D Gratuitos

- [SketchFab](https://sketchfab.com/) - Modelos 3D gratuitos y de pago
- [CGTrader](https://www.cgtrader.com/) - Marketplace de modelos 3D
- [TurboSquid](https://www.turbosquid.com/) - Modelos 3D de calidad
- [Poly Pizza](https://poly.pizza/) - Modelos low-poly gratuitos

## 💡 Ejemplo de Uso en el Código

```typescript
import { useGLTF } from '@react-three/drei';

function ClothingModel() {
  const { scene } = useGLTF('/models/tshirt.glb');
  return <primitive object={scene} />;
}
```
