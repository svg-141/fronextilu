"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Scissors, CheckCircle2, Mail, Phone, User, Briefcase } from "lucide-react";
import { toast } from "sonner";

const AffiliateForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    experience: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulación de envío
    setTimeout(() => {
      toast.success("¡Solicitud enviada exitosamente! Nos pondremos en contacto contigo pronto.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        experience: "",
        message: ""
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="afiliados" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <Scissors className="h-3 w-3 mr-2" />
            Programa de Afiliados
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Conviértete en{" "}
            <span className="bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
              Confeccionista Afiliado
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Únete a nuestra red de confeccionistas profesionales y amplía tu negocio con Extilu.
            Recibe pedidos personalizados y forma parte de una comunidad creativa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Beneficios */}
          <div className="space-y-6">
            <Card className="border-0 glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Beneficios del Programa
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="hero-gradient p-2 rounded-lg mt-1">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Pedidos Constantes</h4>
                    <p className="text-sm text-muted-foreground">
                      Accede a un flujo continuo de pedidos de clientes en todo el país
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="hero-gradient p-2 rounded-lg mt-1">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Pagos Puntuales</h4>
                    <p className="text-sm text-muted-foreground">
                      Sistema de pago seguro y transparente por cada prenda confeccionada
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="hero-gradient p-2 rounded-lg mt-1">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Flexibilidad Total</h4>
                    <p className="text-sm text-muted-foreground">
                      Trabaja a tu propio ritmo y elige los proyectos que más te convengan
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="hero-gradient p-2 rounded-lg mt-1">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Soporte Continuo</h4>
                    <p className="text-sm text-muted-foreground">
                      Equipo de apoyo disponible para resolver cualquier duda o problema
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Formulario */}
          <Card className="border-0 glass-card">
            <CardHeader>
              <CardTitle>Solicitud de Afiliación</CardTitle>
              <CardDescription>
                Completa el formulario y nos pondremos en contacto contigo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    <User className="h-4 w-4 inline mr-2" />
                    Nombre Completo *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Tu nombre completo"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    <Mail className="h-4 w-4 inline mr-2" />
                    Correo Electrónico *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    <Phone className="h-4 w-4 inline mr-2" />
                    Teléfono *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+57 300 123 4567"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">
                    <Briefcase className="h-4 w-4 inline mr-2" />
                    Empresa/Taller (Opcional)
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Nombre de tu empresa o taller"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">
                    Años de Experiencia *
                  </Label>
                  <Input
                    id="experience"
                    name="experience"
                    type="number"
                    min="0"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="5"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">
                    Cuéntanos sobre tu experiencia
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe tu experiencia, especialidades y por qué quieres unirte a Extilu..."
                    rows={4}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full hero-gradient text-white"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Enviando..."
                  ) : (
                    <>
                      <Mail className="h-4 w-4 mr-2" />
                      Enviar Solicitud
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Al enviar este formulario, aceptas que nos pongamos en contacto contigo
                  para evaluar tu solicitud de afiliación.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AffiliateForm;
