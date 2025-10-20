import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

export function Header() {
  const handleCallClick = () => {
    trackEvent('click_to_call', 'contact', 'header_phone');
    window.location.href = "tel:+34958522002";
  };

  const handleConsultaClick = () => {
    const formSection = document.getElementById('formulario-contacto');
    formSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <img 
              src="/assets/logo/Logo-Rafa-Revelles.jpg" 
              alt="Rafael Revelles Abogados" 
              className="h-12 w-auto"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="default"
              onClick={handleCallClick}
              className="hidden sm:flex items-center gap-2"
              data-testid="button-call-header"
            >
              <Phone className="h-4 w-4" />
              <span className="font-semibold">+34 958 52 20 02</span>
            </Button>
            
            <Button
              variant="default"
              size="default"
              onClick={handleConsultaClick}
              data-testid="button-consulta-header"
              className="bg-primary text-primary-foreground hover-elevate active-elevate-2"
            >
              Consulta Gratuita
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
