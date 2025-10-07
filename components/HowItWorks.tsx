"use client"

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Palette, Upload, Truck, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { LoginDialog } from "@/components/auth/LoginDialog";

const steps = [
  {
    icon: Palette,
    title: "Elige y Diseña en 3D",
    description: "Selecciona tu prenda favorita y usa nuestro editor visual 3D para crear tu diseño único en tiempo real.",
    step: "01"
  },
  {
    icon: Upload,
    title: "Sube tu Arte",
    description: "Sube imágenes, añade texto, colores y efectos. Tu creatividad es el límite en nuestro entorno 3D.",
    step: "02"
  },
  {
    icon: CheckCircle,
    title: "Confirma tu Pedido",
    description: "Revisa tu diseño en 3D, elige tallas y colores, y confirma tu pedido personalizado.",
    step: "03"
  },
  {
    icon: Truck,
    title: "Recibe en Casa",
    description: "Nuestros talleres locales crean tu prenda y la envían directamente a tu puerta.",
    step: "04"
  }
];

const HowItWorks = () => {
  const {
    showLoginDialog,
    setShowLoginDialog,
    checkAuthForDesign
  } = useAuthGuard();

  const handleStartNowClick = () => {
    if (checkAuthForDesign()) {
      window.location.href = "/customizer";
    }
  };

  return (
    <>
      <section id="como-funciona" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Proceso Simple
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Cómo{" "}
            <span className="bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
              Funciona?
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Crear tu ropa personalizada nunca fue tan fácil.
            Sigue estos simples pasos y tendrás tu diseño listo en minutos con nuestro editor 3D.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                {/* Step Number */}
                <div className="absolute -top-4 -right-4 w-12 h-12 hero-gradient rounded-full flex items-center justify-center text-white font-bold text-sm z-10">
                  {step.step}
                </div>

                {/* Icon Container */}
                <div className="w-20 h-20 mx-auto glass-card rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <step.icon className="h-10 w-10 text-primary" />
                </div>

                {/* Connecting Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent"></div>
                )}
              </div>

              <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="hero-gradient text-white px-8"
            onClick={handleStartNowClick}
          >
            <Palette className="h-5 w-5 mr-2" />
            Comenzar Ahora
          </Button>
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

export default HowItWorks;