"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Palette } from "lucide-react";
import Link from "next/link";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { LoginDialog } from "@/components/auth/LoginDialog";

const products = [
  {
    id: 1,
    name: "Camiseta Básica",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    category: "Camisetas"
  },
  {
    id: 2,
    name: "Hoodie Premium",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1556821840-3a9ca85fc4bb?w=400&h=400&fit=crop",
    category: "Hoodies"
  },
  {
    id: 3,
    name: "Polo Clásico",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop",
    category: "Polos"
  },
  {
    id: 4,
    name: "Tank Top",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop",
    category: "Tank Tops"
  },
  {
    id: 5,
    name: "Sudadera Crew",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400&h=400&fit=crop",
    category: "Sudaderas"
  },
  {
    id: 6,
    name: "Camiseta Oversized",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1583743814966-8936f37f4a39?w=400&h=400&fit=crop",
    category: "Camisetas"
  }
];

const ProductGrid = () => {
  const {
    showLoginDialog,
    setShowLoginDialog,
    checkAuthForDesign,
    checkAuthForCart
  } = useAuthGuard();

  const handlePersonalizeClick = () => {
    if (checkAuthForDesign()) {
      window.location.href = "/customizer";
    }
  };

  const handleAddToCartClick = () => {
    checkAuthForCart();
  };

  return (
    <>
      <section id="productos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            Productos Base
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Elige Tu{" "}
            <span className="bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
              Lienzo Perfecto
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Selecciona entre nuestra amplia gama de productos de alta calidad
            y comienza a crear tu diseño único en 3D.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 border-0 glass-card">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-2xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Button size="sm" variant="secondary" className="rounded-full w-10 h-10 p-0">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  <Badge className="absolute top-3 left-3 hero-gradient text-white">
                    {product.category}
                  </Badge>
                </div>

                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  <p className="text-2xl font-bold text-primary mb-4">
                    ${product.price}
                  </p>
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0 flex gap-2">
                <Button
                  className="flex-1"
                  variant="outline"
                  onClick={handleAddToCartClick}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Agregar
                </Button>
                <Button
                  className="flex-1 hero-gradient text-white"
                  onClick={handlePersonalizeClick}
                >
                  <Palette className="h-4 w-4 mr-2" />
                  Personalizar 3D
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            Ver Más Productos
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

export default ProductGrid;