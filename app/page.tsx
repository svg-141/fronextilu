import ClothingCustomizer from '@/components/ClothingCustomizer';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container mx-auto p-4">
        <h1 className="text-4xl font-bold text-white text-center py-8">
          Personalización de Ropa 3D
        </h1>
        <ClothingCustomizer />
      </div>
    </main>
  );
}

