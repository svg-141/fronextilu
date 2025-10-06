'use client';

import { useClothingStore } from '@/store/clothingStore';

const PRESET_COLORS = [
  { name: 'Blanco', value: '#FFFFFF' },
  { name: 'Negro', value: '#000000' },
  { name: 'Rojo', value: '#EF4444' },
  { name: 'Azul', value: '#3B82F6' },
  { name: 'Verde', value: '#10B981' },
  { name: 'Amarillo', value: '#F59E0B' },
  { name: 'Rosa', value: '#EC4899' },
  { name: 'Morado', value: '#8B5CF6' },
];

export default function CustomizationPanel() {
  const { color, setColor, resetCustomization } = useClothingStore();

  return (
    <div className="p-6 h-full overflow-y-auto">
      <h2 className="text-2xl font-bold text-white mb-6">
        Personalización
      </h2>

      {/* Selector de color */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4">
          Color de la prenda
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {PRESET_COLORS.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setColor(preset.value)}
              className={`
                w-full aspect-square rounded-lg border-4 transition-all
                ${color === preset.value ? 'border-blue-500 scale-110' : 'border-gray-600'}
                hover:scale-105 hover:border-blue-400
              `}
              style={{ backgroundColor: preset.value }}
              title={preset.name}
            />
          ))}
        </div>
        
        {/* Selector de color personalizado */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Color personalizado:
          </label>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-full h-12 rounded cursor-pointer"
            title="Selecciona un color personalizado"
          />
        </div>
      </div>

      {/* Información adicional */}
      <div className="mb-8 p-4 bg-gray-700 rounded-lg">
        <h3 className="text-lg font-semibold text-white mb-2">
          Color actual
        </h3>
        <div className="flex items-center space-x-3">
          <div
            className="w-16 h-16 rounded border-2 border-gray-500"
            style={{ backgroundColor: color }}
          />
          <span className="text-gray-300 font-mono">{color}</span>
        </div>
      </div>

      {/* Botón de reset */}
      <button
        onClick={resetCustomization}
        className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
      >
        Restablecer personalización
      </button>

      {/* Botón de guardar (placeholder) */}
      <button
        onClick={() => alert('Funcionalidad de guardado en desarrollo')}
        className="w-full mt-3 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
      >
        Guardar diseño
      </button>
    </div>
  );
}
