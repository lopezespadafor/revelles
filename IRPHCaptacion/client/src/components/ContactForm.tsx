import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertIrphLeadSchema, type InsertIrphLead } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Upload, Loader2, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { trackEvent } from "@/lib/analytics";

export function ContactForm() {
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<any>({
    resolver: zodResolver(insertIrphLeadSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      mortgageYear: "",
      indexType: "",
      rgpdConsent: "",
    },
  });

  const rgpdConsent = watch("rgpdConsent");

  const submitMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await fetch("/api/lead/irph", {
        method: "POST",
        body: data,
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Error al enviar la solicitud");
      }
      
      return response.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      reset();
      setFile(null);
      
      trackEvent('form_submitted', 'lead', 'irph_contact_form');
      
      toast({
        title: "¡Solicitud enviada!",
        description: "Revisaremos su documentación y contactaremos en <48h laborables.",
      });
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Error al enviar",
        description: error.message || "Por favor, inténtelo de nuevo.",
      });
    },
  });

  const onSubmit = async (data: any) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("phone", data.phone);
    formData.append("email", data.email);
    formData.append("mortgageYear", data.mortgageYear || "");
    formData.append("indexType", data.indexType || "");
    formData.append("rgpdConsent", data.rgpdConsent);
    
    if (file) {
      formData.append("file", file);
    }
    
    submitMutation.mutate(formData);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast({
          variant: "destructive",
          title: "Archivo demasiado grande",
          description: "El archivo debe ser menor a 10MB. Tipos aceptados: PDF, JPG, PNG",
        });
        return;
      }
      setFile(selectedFile);
      trackEvent('document_uploaded', 'lead', 'escritura_file');
    }
  };

  if (submitted) {
    return (
      <div className="bg-card border border-card-border rounded-lg p-8 text-center max-w-2xl mx-auto">
        <CheckCircle2 className="h-16 w-16 text-chart-2 mx-auto mb-4" />
        <h3 className="text-2xl font-semibold text-foreground mb-2">¡Gracias!</h3>
        <p className="text-muted-foreground">
          Revisaremos su documentación y contactaremos en menos de 48h laborables.
        </p>
      </div>
    );
  }

  return (
    <section id="formulario-contacto" className="py-16 bg-background">
      <div className="container max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-4">
            Solicite su valoración gratuita
          </h2>
          <p className="text-muted-foreground">
            Complete el formulario y le contactaremos en menos de 48 horas
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-card-border rounded-lg p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                Nombre completo <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                {...register("name")}
                placeholder="Ej: Juan García"
                data-testid="input-name"
                className={errors.name ? "border-destructive" : ""}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">
                Teléfono <span className="text-destructive">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                {...register("phone")}
                placeholder="Ej: 600123456"
                data-testid="input-phone"
                className={errors.phone ? "border-destructive" : ""}
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="Ej: ejemplo@email.com"
              data-testid="input-email"
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="mortgageYear">Año firma hipoteca (opcional)</Label>
              <Input
                id="mortgageYear"
                {...register("mortgageYear")}
                placeholder="Ej: 2008"
                data-testid="input-mortgage-year"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="indexType">Tipo de índice (opcional)</Label>
              <Input
                id="indexType"
                {...register("indexType")}
                placeholder="Ej: IRPH Entidades"
                data-testid="input-index-type"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="file-upload">
              Adjuntar escritura (opcional, nos ayuda a valorar rápido)
            </Label>
            <div className="flex items-center gap-4">
              <Input
                id="file-upload"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                className="hidden"
                data-testid="input-file"
              />
              <label
                htmlFor="file-upload"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary hover:bg-accent transition-colors"
              >
                <Upload className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {file ? file.name : "PDF, JPG o PNG (máx. 10MB)"}
                </span>
              </label>
            </div>
          </div>

          <div className="flex items-start gap-3 pt-4">
            <Checkbox
              id="rgpd"
              checked={rgpdConsent === "true"}
              onCheckedChange={(checked) => {
                setValue("rgpdConsent", checked === true ? "true" : "false", {
                  shouldValidate: true
                });
              }}
              data-testid="checkbox-rgpd"
            />
            <div className="space-y-1">
              <Label htmlFor="rgpd" className="text-sm font-normal cursor-pointer">
                He leído y acepto la Política de Privacidad y autorizo el tratamiento de mis datos para la evaluación de mi caso.{" "}
                <span className="text-destructive">*</span>
              </Label>
              {errors.rgpdConsent && (
                <p className="text-sm text-destructive">{errors.rgpdConsent.message}</p>
              )}
            </div>
          </div>

          <div className="pt-4">
            <p className="text-xs text-muted-foreground mb-4">
              Al enviar sus datos acepta que Rafael Revelles Abogados trate la información para la valoración de su caso, conforme a la Política de Privacidad. No garantizamos resultados; cada caso es único.
            </p>
            <Button
              type="submit"
              size="lg"
              disabled={submitMutation.isPending}
              className="w-full bg-primary text-primary-foreground hover-elevate active-elevate-2"
              data-testid="button-submit-form"
            >
              {submitMutation.isPending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Enviando...
                </>
              ) : (
                "Enviar solicitud"
              )}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
