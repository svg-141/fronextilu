"use client"

import { Button } from "@/components/ui/button";
import { Sparkles, Palette, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { LoginDialog } from "@/components/auth/LoginDialog";

const HeroSection = () => {
  const {
    showLoginDialog,
    setShowLoginDialog,
    checkAuthForDesign,
    isAuthenticated
  } = useAuthGuard();

  const handleDesignClick = () => {
    if (checkAuthForDesign()) {
      window.location.href = "/customizer";
    }
  };

  return (
    <>
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 hero-gradient opacity-10"></div>
        <div className="absolute top-20 left-10 animate-float">
          <div className="w-20 h-20 rounded-full hero-gradient opacity-20"></div>
        </div>
        <div className="absolute bottom-32 right-16 animate-float" style={{ animationDelay: '2s' }}>
          <div className="w-32 h-32 rounded-full hero-gradient opacity-15"></div>
        </div>
        <div className="absolute top-1/2 right-8 animate-float" style={{ animationDelay: '4s' }}>
          <div className="w-16 h-16 rounded-full hero-gradient opacity-25"></div>
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full glass-card mb-8 animate-fade-in">
              <Sparkles className="h-4 w-4 text-primary mr-2" />
              <span className="text-sm font-medium">Diseña tu estilo único</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Crea Ropa{" "}
              <span className="bg-gradient-to-r from-primary via-pink-500 to-blue-500 bg-clip-text text-transparent">
                Personalizada
              </span>
              <br />
              Como Nunca Antes
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
              Diseña camisetas, hoodies y más con nuestro editor visual en 3D.
              Conectamos tu creatividad con talleres locales para crear piezas únicas y de calidad.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <Button
                size="lg"
                className="hero-gradient text-white px-8 py-6 text-lg"
                onClick={handleDesignClick}
              >
                <Palette className="h-5 w-5 mr-2" />
                Empezar a Diseñar 3D
              </Button>
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                <ShoppingBag className="h-5 w-5 mr-2" />
                Ver Productos
              </Button>
            </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <div className="glass-card p-6 rounded-2xl">
              <div className="w-12 h-12 hero-gradient rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Palette className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Editor Visual 3D</h3>
              <p className="text-sm text-muted-foreground">
                Herramientas intuitivas para diseñar sin límites en tiempo real
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <div className="w-12 h-12 hero-gradient rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Calidad Premium</h3>
              <p className="text-sm text-muted-foreground">
                Materiales de alta calidad y acabados perfectos
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <div className="w-12 h-12 hero-gradient rounded-xl flex items-center justify-center mb-4 mx-auto">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Envío Rápido</h3>
              <p className="text-sm text-muted-foreground">
                Producción local para tiempos de entrega optimizados
              </p>
            </div>
          </div>
        </div>
      </div>
      </section>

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
};

export default HeroSection;