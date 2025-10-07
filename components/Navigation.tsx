"use client"

import { ShoppingBag, Palette, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="hero-gradient p-2 rounded-xl">
                <Palette className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
                Extilu
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#productos"
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                Productos
              </a>
              <a
                href="/customizer"
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                Diseñar 3D
              </a>
              <a
                href="#como-funciona"
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                Cómo Funciona
              </a>
            </div>

            {/* Action Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowLogin(true)}
              >
                <User className="h-4 w-4 mr-2" />
                Iniciar Sesión
              </Button>
              <Button size="sm" className="hero-gradient text-white">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Carrito (0)
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              <a
                href="#productos"
                className="block text-foreground/80 hover:text-primary transition-colors"
              >
                Productos
              </a>
              <a
                href="/customizer"
                className="block text-foreground/80 hover:text-primary transition-colors"
              >
                Diseñar 3D
              </a>
              <a
                href="#como-funciona"
                className="block text-foreground/80 hover:text-primary transition-colors"
              >
                Cómo Funciona
              </a>
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="ghost" size="sm">
                  <User className="h-4 w-4 mr-2" />
                  Iniciar Sesión
                </Button>
                <Button size="sm" className="hero-gradient text-white">
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Carrito (0)
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Modal Login fuera del nav */}
      {showLogin && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40">
          <div className="bg-card rounded-xl shadow-2xl w-full max-w-md relative flex flex-col items-center">
            <div className="w-full p-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">Iniciar Sesión</h2>
                <p className="text-muted-foreground mb-6">
                  Accede a tu cuenta para continuar
                </p>
                <Button className="w-full mb-4">
                  Continuar con Google
                </Button>
                <Button variant="outline" className="w-full">
                  Continuar con Email
                </Button>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-3 right-3 text-primary"
              onClick={() => setShowLogin(false)}
            >
              Cerrar
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;