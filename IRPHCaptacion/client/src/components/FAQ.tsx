import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      question: "¿Qué es el IRPH y por qué puedo reclamarlo?",
      answer: "El IRPH (Índice de Referencia de Préstamos Hipotecarios) es un índice que ha sido utilizado en hipotecas españolas. Los tribunales europeos y españoles han determinado que muchas entidades no informaron adecuadamente a los clientes sobre su funcionamiento y diferencias con otros índices como el Euríbor, lo que permite su reclamación por falta de transparencia."
    },
    {
      question: "¿Cuánto dinero podría recuperar?",
      answer: "La cantidad depende de varios factores: capital pendiente, años transcurridos desde la firma, y la diferencia entre el IRPH y el Euríbor durante ese periodo. En promedio, nuestros clientes recuperan entre 12.000€ y 25.000€, aunque cada caso es único y requiere un análisis individualizado de la escritura."
    },
    {
      question: "¿Cuánto tiempo tarda el proceso?",
      answer: "El proceso judicial suele durar entre 12 y 18 meses desde la presentación de la demanda hasta la sentencia. Sin embargo, comenzamos con una valoración gratuita que realizamos en 48 horas laborables tras recibir su documentación."
    },
    {
      question: "¿Qué documentación necesito para empezar?",
      answer: "Principalmente necesitamos su escritura de préstamo hipotecario. Opcionalmente, pueden ser útiles extractos bancarios recientes y el cuadro de amortización de su hipoteca. Con la escritura podemos realizar una primera valoración completa de su caso."
    },
    {
      question: "¿Tiene algún coste la consulta inicial?",
      answer: "No. La consulta inicial y la valoración de su caso son completamente gratuitas y sin compromiso. Solo cobramos honorarios en caso de éxito, es decir, cuando recuperemos dinero para usted. Si determinamos que su caso no tiene fundamento legal, no le cobraremos nada."
    },
    {
      question: "¿Puede afectar a mi hipoteca actual?",
      answer: "No afecta negativamente. Si ganamos el caso, el IRPH se sustituirá por el Euríbor u otro índice legal, lo que generalmente resulta en cuotas mensuales más bajas. Además, recuperará las cantidades pagadas de más durante los años anteriores. Su hipoteca continúa en las mismas condiciones, solo con un índice más favorable."
    },
    {
      question: "¿Qué dice la jurisprudencia más reciente?",
      answer: "Los tribunales españoles están aplicando la doctrina del Tribunal de Justicia de la Unión Europea (TJUE), que considera que el IRPH carece de la transparencia necesaria. Cada vez más sentencias declaran la nulidad de las cláusulas IRPH, aunque cada caso debe evaluarse individualmente según sus circunstancias específicas."
    },
    {
      question: "¿Hay plazo para reclamar?",
      answer: "Sí. El plazo de prescripción es de 5 años desde que tuvo conocimiento de la posible falta de transparencia. Sin embargo, es recomendable actuar cuanto antes, ya que cada mes que pasa es dinero que podría estar recuperando. La jurisprudencia está evolucionando, por lo que el momento actual es favorable para reclamar."
    }
  ];

  return (
    <section className="py-20 bg-card">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-4">
            Preguntas frecuentes
          </h2>
          <p className="text-lg text-muted-foreground">
            Resolvemos las dudas más comunes sobre reclamaciones IRPH
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-background border border-border rounded-lg px-6 data-[state=open]:shadow-sm"
              data-testid={`faq-item-${index}`}
            >
              <AccordionTrigger className="text-left hover:no-underline py-5">
                <span className="font-semibold text-foreground pr-4">
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
