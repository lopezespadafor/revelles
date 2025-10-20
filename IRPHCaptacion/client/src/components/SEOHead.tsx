import { useEffect } from "react";

interface SEOHeadProps {
  title?: string;
  description?: string;
  canonical?: string;
}

export function SEOHead({
  title = "Reclamar IRPH — Consulta gratuita | Rafael Revelles Abogados (Granada)",
  description = "¿Tu hipoteca es IRPH? Revisión gratuita en 48h. Asesoría experta en reclamaciones IRPH en Granada. Cálculo de devolución y demanda judicial si procede.",
  canonical = "https://revellesabogados.es/irph-hipoteca",
}: SEOHeadProps) {
  useEffect(() => {
    document.title = title;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", description);

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement("link");
      linkCanonical.setAttribute("rel", "canonical");
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute("href", canonical);

    let metaOgTitle = document.querySelector('meta[property="og:title"]');
    if (!metaOgTitle) {
      metaOgTitle = document.createElement("meta");
      metaOgTitle.setAttribute("property", "og:title");
      document.head.appendChild(metaOgTitle);
    }
    metaOgTitle.setAttribute("content", title);

    let metaOgDescription = document.querySelector('meta[property="og:description"]');
    if (!metaOgDescription) {
      metaOgDescription = document.createElement("meta");
      metaOgDescription.setAttribute("property", "og:description");
      document.head.appendChild(metaOgDescription);
    }
    metaOgDescription.setAttribute("content", description);

    let metaOgType = document.querySelector('meta[property="og:type"]');
    if (!metaOgType) {
      metaOgType = document.createElement("meta");
      metaOgType.setAttribute("property", "og:type");
      document.head.appendChild(metaOgType);
    }
    metaOgType.setAttribute("content", "website");

    const legalServiceSchema = {
      "@context": "https://schema.org",
      "@type": "LegalService",
      "name": "Rafael Revelles Abogados",
      "description": "Asesoría especializada en reclamaciones hipotecarias IRPH. Consulta inicial gratuita.",
      "url": "https://revellesabogados.es/irph-hipoteca",
      "telephone": "+34958522002",
      "email": "administracion@revellesabogados.es",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Acera del Darro, 72, 3º Izq",
        "postalCode": "18005",
        "addressLocality": "Granada",
        "addressCountry": "ES"
      },
      "areaServed": "ES",
      "image": "https://revellesabogados.es/assets/logo/Logo-Rafa-Revelles.jpg",
      "priceRange": "€€"
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Qué es el IRPH y por qué puedo reclamarlo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "El IRPH (Índice de Referencia de Préstamos Hipotecarios) es un índice que ha sido utilizado en hipotecas españolas. Los tribunales europeos y españoles han determinado que muchas entidades no informaron adecuadamente a los clientes sobre su funcionamiento y diferencias con otros índices como el Euríbor, lo que permite su reclamación por falta de transparencia."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuánto dinero podría recuperar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La cantidad depende de varios factores: capital pendiente, años transcurridos desde la firma, y la diferencia entre el IRPH y el Euríbor durante ese periodo. En promedio, nuestros clientes recuperan entre 12.000€ y 25.000€, aunque cada caso es único y requiere un análisis individualizado de la escritura."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuánto tiempo tarda el proceso?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "El proceso judicial suele durar entre 12 y 18 meses desde la presentación de la demanda hasta la sentencia. Sin embargo, comenzamos con una valoración gratuita que realizamos en 48 horas laborables tras recibir su documentación."
          }
        },
        {
          "@type": "Question",
          "name": "¿Tiene algún coste la consulta inicial?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. La consulta inicial y la valoración de su caso son completamente gratuitas y sin compromiso. Solo cobramos honorarios en caso de éxito, es decir, cuando recuperemos dinero para usted."
          }
        }
      ]
    };

    let scriptLegalService = document.getElementById('schema-legal-service');
    if (!scriptLegalService) {
      scriptLegalService = document.createElement('script');
      scriptLegalService.setAttribute('id', 'schema-legal-service');
      scriptLegalService.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptLegalService);
    }
    scriptLegalService.textContent = JSON.stringify(legalServiceSchema);

    let scriptFAQ = document.getElementById('schema-faq');
    if (!scriptFAQ) {
      scriptFAQ = document.createElement('script');
      scriptFAQ.setAttribute('id', 'schema-faq');
      scriptFAQ.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptFAQ);
    }
    scriptFAQ.textContent = JSON.stringify(faqSchema);
  }, [title, description, canonical]);

  return null;
}
