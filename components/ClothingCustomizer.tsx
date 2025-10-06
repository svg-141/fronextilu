'use client';

import { Suspense } from 'react';
import SplineClothingModel from './SplineClothingModel';
import CustomizationPanel from './CustomizationPanel';
import LoadingSpinner from './LoadingSpinner';

export default function ClothingCustomizer() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[80vh]">
      {/* Visor 3D con Spline */}
      <div className="lg:col-span-2 bg-gray-800 rounded-lg overflow-hidden shadow-2xl relative">
        <Suspense fallback={<LoadingSpinner />}>
          <SplineClothingModel />
        </Suspense>
      </div>

      {/* Panel de personalización */}
      <div className="bg-gray-800 rounded-lg shadow-2xl overflow-hidden">
        <CustomizationPanel />
      </div>
    </div>
  );
}
