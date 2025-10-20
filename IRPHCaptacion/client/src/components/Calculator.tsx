import { useState } from "react";
import { Calculator as CalcIcon, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/analytics";

export function Calculator() {
  const [showEmailCapture, setShowEmailCapture] = useState(false);
  const [email, setEmail] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const { toast } = useToast();

  const handleCalculate = () => {
    trackEvent('calculator_started', 'calculator', 'initial_click');
    setShowEmailCapture(true);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setUnlocked(true);
      trackEvent('calculator_unlocked', 'calculator', 'email_provided');
      toast({
        title: "¡Calculadora desbloqueada!",
        description: "Puede ver su estimación completa.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Email inválido",
        description: "Por favor, introduzca un email válido.",
      });
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <CalcIcon className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-4">
            Calcule su devolución estimada
          </h2>
          <p className="text-lg text-muted-foreground">
            Descubra aproximadamente cuánto podría recuperar de su hipoteca IRPH
          </p>
        </div>

        <Card className="max-w-2xl mx-auto border-border">
          <CardContent className="p-8">
            {!showEmailCapture ? (
              <div className="text-center space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-card border border-card-border rounded-lg p-6">
                    <p className="text-sm text-muted-foreground mb-1">Devolución media</p>
                    <p className="text-3xl font-bold text-primary">12.000€ - 25.000€</p>
                  </div>
                  <div className="bg-card border border-card-border rounded-lg p-6">
                    <p className="text-sm text-muted-foreground mb-1">Tiempo medio</p>
                    <p className="text-3xl font-bold text-chart-1">12-18 meses</p>
                  </div>
                </div>
                
                <div className="bg-muted/50 border border-border rounded-lg p-6">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Lock className="h-5 w-5 text-muted-foreground" />
                    <p className="font-medium text-foreground">Cálculo personalizado</p>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Para ver su estimación detallada basada en su hipoteca específica, necesitamos su email
                  </p>
                  <Button
                    onClick={handleCalculate}
                    className="w-full bg-primary text-primary-foreground hover-elevate active-elevate-2"
                    data-testid="button-calculate"
                  >
                    Ver cálculo completo
                  </Button>
                </div>
              </div>
            ) : !unlocked ? (
              <form onSubmit={handleEmailSubmit} className="space-y-6">
                <div className="text-center">
                  <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Ingrese su email
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Le enviaremos el desglose completo de su estimación
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="calculator-email">Email</Label>
                  <Input
                    id="calculator-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="su.email@ejemplo.com"
                    required
                    data-testid="input-calculator-email"
                  />
                </div>
                
                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover-elevate active-elevate-2"
                  data-testid="button-submit-calculator-email"
                >
                  Desbloquear calculadora
                </Button>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-foreground mb-4">
                    Su estimación personalizada
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-card border border-card-border rounded-lg p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Devolución estimada</p>
                    <p className="text-2xl font-bold text-primary">18.500€</p>
                  </div>
                  <div className="bg-card border border-card-border rounded-lg p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Ahorro mensual</p>
                    <p className="text-2xl font-bold text-chart-2">245€/mes</p>
                  </div>
                  <div className="bg-card border border-card-border rounded-lg p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Plazo estimado</p>
                    <p className="text-2xl font-bold text-chart-1">14 meses</p>
                  </div>
                </div>
                
                <div className="bg-muted/50 border border-border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground text-center">
                    Esta es una estimación basada en datos medios. Para un cálculo exacto, necesitamos revisar su escritura hipotecaria.
                  </p>
                </div>
                
                <Button
                  onClick={() => {
                    const form = document.getElementById('formulario-contacto');
                    form?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full bg-primary text-primary-foreground hover-elevate active-elevate-2"
                  data-testid="button-request-review"
                >
                  Solicitar revisión completa
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
