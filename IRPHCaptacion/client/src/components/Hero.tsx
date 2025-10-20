import { CheckCircle } from "lucide-react";

export function Hero() {
  const handleScrollToForm = () => {
    const formSection = document.getElementById('formulario-contacto');
    formSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-br from-background via-card to-background py-20 sm:py-24 lg:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            ¿Tu hipoteca está referenciada al IRPH?
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
            Podrías reclamar cantidades pagadas de más. Consulta inicial <span className="font-semibold text-foreground">GRATUITA</span> y sin compromiso — revisión en 48 h.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={handleScrollToForm}
              className="px-8 py-4 bg-primary text-primary-foreground font-semibold text-base rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              data-testid="button-hero-cta"
            >
              Revisar mi hipoteca gratis
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-3 text-left">
              <CheckCircle className="h-6 w-6 text-chart-2 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Comprobamos tu escritura</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-left">
              <CheckCircle className="h-6 w-6 text-chart-2 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Calculamos devolución estimada</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-left">
              <CheckCircle className="h-6 w-6 text-chart-2 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Sin coste si no procede</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
