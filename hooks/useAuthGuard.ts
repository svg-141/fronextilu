"use client"

import { useAuthStore } from "@/store/authStore"
import { toast } from "sonner"
import { useState } from "react"

export function useAuthGuard() {
  const { isAuthenticated } = useAuthStore()
  const [showLoginDialog, setShowLoginDialog] = useState(false)

  const requireAuth = (action: string = "acceder a esta función") => {
    if (!isAuthenticated) {
      toast.error(`Debes iniciar sesión para ${action}`, {
        action: {
          label: "Iniciar Sesión",
          onClick: () => setShowLoginDialog(true)
        }
      })
      setShowLoginDialog(true)
      return false
    }
    return true
  }

  const checkAuthForCustomizer = () => {
    return requireAuth("acceder al diseñador 3D")
  }

  const checkAuthForCart = () => {
    return requireAuth("ver el carrito")
  }

  const checkAuthForProfile = () => {
    return requireAuth("ver tu perfil")
  }

  const checkAuthForDesign = () => {
    return requireAuth("empezar a diseñar")
  }

  return {
    isAuthenticated,
    showLoginDialog,
    setShowLoginDialog,
    requireAuth,
    checkAuthForCustomizer,
    checkAuthForCart,
    checkAuthForProfile,
    checkAuthForDesign
  }
}