import { Scale, TrendingDown, Clock, FileText } from "lucide-react";

export function WhyReclaim() {
  const reasons = [
    {
      icon: Scale,
      title: "Doctrina europea aplicada",
      description: "Los jueces ya están aplicando la doctrina europea que declara la nulidad del IRPH hipotecario, reconociendo la falta de transparencia en su aplicación.",
    },
    {
      icon: TrendingDown,
      title: "Recupere lo pagado de más",
      description: "El IRPH ha sido históricamente superior al Euríbor, lo que significa que ha estado pagando cantidades excesivas en sus cuotas mensuales durante años.",
    },
    {
      icon: Clock,
      title: "Proceso ágil y sin riesgos",
      description: "Revisión gratuita en 48 horas. Solo procederemos si su caso tiene fundamento legal. Sin honorarios si no hay recuperación.",
    },
    {
      icon: FileText,
      title: "Experiencia en reclamaciones IRPH",
      description: "Despacho especializado en derecho bancario con amplia experiencia en reclamaciones hipotecarias y conocimiento actualizado de la jurisprudencia.",
    },
  ];

  return (
    <section className="py-20 bg-card">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-4">
            ¿Por qué reclamar el IRPH?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            La jurisprudencia europea respalda la nulidad del IRPH por falta de transparencia. 
            Este es el momento de actuar y recuperar lo que le pertenece.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="bg-background border border-border rounded-lg p-6 hover-elevate transition-all"
                data-testid={`reason-card-${index}`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 max-w-3xl mx-auto bg-background border border-border rounded-lg p-6">
          <p className="text-sm text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Nota importante:</strong> Cada caso es único y está sujeto a revisión legal. 
            La información presentada se basa en la jurisprudencia actual del Tribunal Supremo y la doctrina europea. 
            No garantizamos resultados específicos, pero nos comprometemos a una valoración honesta y profesional de su situación.
          </p>
        </div>
      </div>
    </section>
  );
}
