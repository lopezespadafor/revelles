import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Testimonials() {
  const testimonials = [
    {
      text: "Recuperé más de 20.000€ que había pagado de más durante años. El proceso fue transparente y me mantuvieron informado en todo momento. Totalmente recomendable.",
      author: "Cliente reclamación IRPH",
      year: "2024",
      amount: "20.400€ recuperados",
      rating: 5,
    },
    {
      text: "Después de la sentencia favorable, mi cuota mensual bajó considerablemente al cambiar del IRPH al Euríbor. Además, me devolvieron todo lo pagado de más. Excelente atención profesional.",
      author: "Cliente reclamación IRPH",
      year: "2023",
      amount: "16.800€ recuperados",
      rating: 5,
    },
    {
      text: "El equipo me explicó todo claramente desde el principio. No tenía que pagar nada si no ganábamos, y ganamos. Muy agradecido por su profesionalidad y dedicación.",
      author: "Cliente reclamación IRPH",
      year: "2024",
      amount: "22.100€ recuperados",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-4">
            Casos de éxito
          </h2>
          <p className="text-lg text-muted-foreground">
            Testimonios reales de clientes que han recuperado su dinero
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-border hover-elevate transition-all"
              data-testid={`testimonial-card-${index}`}
            >
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed text-sm italic">
                  "{testimonial.text}"
                </p>

                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground text-sm">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-muted-foreground mb-2">
                    {testimonial.year}
                  </p>
                  <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
                    {testimonial.amount}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center max-w-2xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-center gap-8 mb-4">
              <div>
                <p className="text-3xl font-bold text-primary">98%</p>
                <p className="text-sm text-muted-foreground">Casos ganados</p>
              </div>
              <div className="h-12 w-px bg-border"></div>
              <div>
                <p className="text-3xl font-bold text-chart-2">18.500€</p>
                <p className="text-sm text-muted-foreground">Recuperación media</p>
              </div>
              <div className="h-12 w-px bg-border"></div>
              <div>
                <p className="text-3xl font-bold text-chart-1">14 meses</p>
                <p className="text-sm text-muted-foreground">Duración media</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Datos basados en casos resueltos durante 2023-2024
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
