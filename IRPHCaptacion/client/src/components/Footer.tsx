import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/34958522002", "_blank");
  };

  const handleCallClick = () => {
    window.location.href = "tel:+34958522002";
  };

  const handleEmailClick = () => {
    window.location.href = "mailto:administracion@revellesabogados.es";
  };

  return (
    <>
      <footer className="bg-card border-t border-border py-12">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <img 
                src="/assets/logo/Logo-Rafa-Revelles.jpg" 
                alt="Rafael Revelles Abogados" 
                className="h-12 w-auto mb-4"
              />
              <p className="text-sm text-muted-foreground mb-4">
                Despacho especializado en derecho bancario y reclamaciones hipotecarias en Granada.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Contacto</h3>
              <div className="space-y-3">
                <button
                  onClick={handleCallClick}
                  className="flex items-start gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors w-full text-left"
                  data-testid="link-footer-phone"
                >
                  <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>+34 958 52 20 02</span>
                </button>
                <button
                  onClick={handleEmailClick}
                  className="flex items-start gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors w-full text-left"
                  data-testid="link-footer-email"
                >
                  <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>administracion@revellesabogados.es</span>
                </button>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Acera del Darro, 72, 3º Izq<br />18005 Granada</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Horario</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Lunes a Viernes</p>
                <p className="font-medium text-foreground">9:00 - 14:00 | 16:00 - 19:00</p>
              </div>
              <Button
                onClick={handleWhatsAppClick}
                variant="outline"
                size="default"
                className="mt-4 w-full sm:w-auto"
                data-testid="button-whatsapp-footer"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Contactar por WhatsApp
              </Button>
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-sm text-muted-foreground text-center sm:text-left">
                © {new Date().getFullYear()} Rafael Revelles Abogados. Todos los derechos reservados.
              </p>
              <div className="flex gap-6 text-sm">
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Aviso Legal
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Política de Privacidad
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Cookies
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 active-elevate-2"
        aria-label="Contactar por WhatsApp"
        data-testid="button-whatsapp-float"
      >
        <MessageCircle className="h-7 w-7" />
      </button>
    </>
  );
}
