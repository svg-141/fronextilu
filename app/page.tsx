"use client"

import { Button } from "@/components/ui/button";
import { Palette, Sparkles } from "lucide-react";
import Link from "next/link";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { LoginDialog } from "@/components/auth/LoginDialog";

export default function Home() {
  const {
    showLoginDialog,
    setShowLoginDialog,
    checkAuthForDesign
  } = useAuthGuard();

  const handleCustomizerClick = () => {
    if (checkAuthForDesign()) {
      window.location.href = "/customizer";
    }
  };

  return (
    <>
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 flex items-center justify-center">
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-8">
            <div className="hero-gradient p-4 rounded-2xl">
              <Palette className="h-16 w-16 text-white" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Bienvenido a{" "}
            <span className="bg-gradient-to-r from-primary via-pink-500 to-blue-500 bg-clip-text text-transparent">
              Extilu
            </span>
          </h1>

          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Explora nuestra plataforma completa de diseño de ropa personalizada con tecnología 3D
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="glass-card p-8 rounded-2xl">
              <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">Explorar Marketplace</h3>
              <p className="text-slate-300 mb-6">
                Descubre nuestra colección, aprende cómo funciona y explora todas las opciones disponibles
              </p>
              <Link href="/landing">
                <Button size="lg" className="hero-gradient text-white w-full">
                  Ver Marketplace
                </Button>
              </Link>
            </div>

            <div className="glass-card p-8 rounded-2xl">
              <Palette className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">Diseñar en 3D</h3>
              <p className="text-slate-300 mb-6">
                Accede directamente al customizador 3D y comienza a crear tu diseño único
              </p>
              <Button
                size="lg"
                variant="outline"
                className="w-full"
                onClick={handleCustomizerClick}
              >
                Empezar a Diseñar
              </Button>
            </div>
          </div>

          <div className="text-slate-400 text-sm">
            <p>Diseña • Personaliza • Crea</p>
          </div>
        </div>
      </div>
      </main>

      {/* Login Dialog */}
      <LoginDialog
        open={showLoginDialog}
        onOpenChange={setShowLoginDialog}
        onSuccess={() => {
          // Redirigir al customizer después del login exitoso
          window.location.href = "/customizer";
        }}
      />
    </>
  );
}

