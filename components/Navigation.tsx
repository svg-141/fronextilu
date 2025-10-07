"use client"

import { ShoppingBag, Palette, User, Menu, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { LoginDialog } from "@/components/auth/LoginDialog";
import Link from "next/link";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const {
    showLoginDialog,
    setShowLoginDialog,
    checkAuthForCustomizer,
    checkAuthForCart
  } = useAuthGuard();

  const handleCustomizerClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (checkAuthForCustomizer()) {
      window.location.href = "/customizer";
    }
  };

  const handleCartClick = () => {
    checkAuthForCart();
  };

  const handleProfileClick = () => {
    if (isAuthenticated) {
      // Aquí podrías abrir un menú de perfil o redirigir a una página de perfil
      console.log("Abrir perfil");
    } else {
      setShowLoginDialog(true);
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="hero-gradient p-2 rounded-xl">
                <Palette className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
                Extilu
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#productos"
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                Productos
              </a>
              <a
                href="#"
                onClick={handleCustomizerClick}
                className="text-foreground/80 hover:text-primary transition-colors cursor-pointer"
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
              {isAuthenticated ? (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleProfileClick}
                    className="flex items-center space-x-2"
                  >
                    {user?.avatar && (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-6 h-6 rounded-full"
                      />
                    )}
                    <span>{user?.name}</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={logout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Salir
                  </Button>
                </>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowLoginDialog(true)}
                >
                  <User className="h-4 w-4 mr-2" />
                  Iniciar Sesión
                </Button>
              )}

              <Button
                size="sm"
                className="hero-gradient text-white"
                onClick={handleCartClick}
              >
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
                href="#"
                onClick={handleCustomizerClick}
                className="block text-foreground/80 hover:text-primary transition-colors cursor-pointer"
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
                {isAuthenticated ? (
                  <>
                    <Button variant="ghost" size="sm" onClick={handleProfileClick}>
                      <User className="h-4 w-4 mr-2" />
                      {user?.name}
                    </Button>
                    <Button variant="ghost" size="sm" onClick={logout}>
                      <LogOut className="h-4 w-4 mr-2" />
                      Salir
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowLoginDialog(true)}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Iniciar Sesión
                  </Button>
                )}

                <Button
                  size="sm"
                  className="hero-gradient text-white"
                  onClick={handleCartClick}
                >
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Carrito (0)
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Login Dialog */}
      <LoginDialog
        open={showLoginDialog}
        onOpenChange={setShowLoginDialog}
        onSuccess={() => {
          console.log("Login successful");
        }}
      />
    </>
  );
};

export default Navigation;