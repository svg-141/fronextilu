"use client"

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ClothingCustomizer from "@/components/ClothingCustomizer";
import Navigation from "@/components/Navigation";
import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";

export default function CustomizerPage() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error("Debes iniciar sesión para acceder al diseñador 3D");
      router.push("/");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Acceso Restringido</h2>
          <p className="text-muted-foreground">Redirigiendo a la página principal...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <ClothingCustomizer />
      </div>
    </div>
  );
}