# Rafael Revelles Abogados - Landing IRPH

## Descripción del Proyecto

Landing page profesional para captación de clientes de reclamaciones IRPH (Índice de Referencia de Préstamos Hipotecarios). El sitio permite a los usuarios solicitar una valoración gratuita de su caso, subir documentación hipotecaria y calcular estimaciones de recuperación.

## Estructura del Proyecto

### Frontend (React + TypeScript + Tailwind)

**Páginas:**
- `/` y `/irph-hipoteca` - Landing page principal

**Componentes principales:**
- `Header` - Navegación con logo, teléfono click-to-call y CTA
- `Hero` - Sección principal con título SEO optimizado y llamada a la acción
- `ContactForm` - Formulario de contacto con validación y subida de archivos
- `WhyReclaim` - Sección explicativa sobre por qué reclamar IRPH
- `Calculator` - Calculadora preview con captura de email
- `FAQ` - Preguntas frecuentes con accordion
- `Testimonials` - Casos de éxito y trust signals
- `Footer` - Información de contacto completa y WhatsApp flotante
- `SEOHead` - Meta tags y JSON-LD schemas para SEO

### Backend (Express + Node.js)

**API Endpoints:**
- `POST /api/lead/irph` - Crear lead con formulario y archivo opcional
  - Validación con Zod
  - Subida de archivos con Multer (PDF/JPG/PNG hasta 10MB)
  - Envío de email a administracion@revellesabogados.es
  - Almacenamiento en memoria

**Configuración de Email:**
- Usar variables de entorno: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- Por defecto configurado para Gmail

### Esquemas de Datos (shared/schema.ts)

**IrphLead:**
- name (requerido)
- phone (requerido)
- email (requerido)
- mortgageYear (opcional)
- indexType (opcional)
- fileName, filePath (opcional, si se sube archivo)
- rgpdConsent (requerido, debe ser 'true')
- createdAt (automático)

## Características Implementadas

### SEO
- Meta tags optimizados para "reclamar IRPH", "hipoteca IRPH Granada"
- JSON-LD schemas: LegalService, LocalBusiness, FAQPage
- Sitemap.xml y robots.txt
- Canonical URLs
- Open Graph tags para redes sociales

### Analytics
- Google Analytics 4 integrado
- Tracking de eventos:
  - `form_submitted` - Formulario enviado
  - `document_uploaded` - Archivo subido
  - `click_to_call` - Click en teléfono
  - `calculator_started` - Calculadora iniciada
  - `calculator_unlocked` - Email proporcionado en calculadora

### Diseño
- Paleta neutra profesional con acento dorado (#C5A447 del logo)
- Tipografía: Inter (sans-serif) + Merriweather (serif para testimonios)
- Totalmente responsive (mobile-first)
- Componentes Shadcn UI para consistencia
- Espaciado generoso y profesional
- Hover/active states sutiles

### Funcionalidades
- Formulario de contacto con validación client-side y server-side
- Subida de archivos (escrituras hipotecarias) hasta 10MB
- Calculadora IRPH con email gate
- FAQ con accordion
- Click-to-call en header y footer
- Botón WhatsApp flotante
- Consentimiento RGPD obligatorio
- Mensajes de éxito/error claros

## Variables de Entorno Necesarias

### Requeridas (solicitar al usuario):
- `VITE_GA_MEASUREMENT_ID` - Google Analytics Measurement ID (G-XXXXXXXXXX)

### Opcionales (para email):
- `SMTP_HOST` - Servidor SMTP (default: smtp.gmail.com)
- `SMTP_PORT` - Puerto SMTP (default: 587)
- `SMTP_USER` - Usuario SMTP
- `SMTP_PASS` - Contraseña SMTP

## Datos de Contacto del Despacho

- **Nombre:** Rafael Revelles Abogados
- **Dirección:** Acera del Darro, 72, 3º Izq — 18005 Granada
- **Teléfono:** +34 958 52 20 02
- **Email:** administracion@revellesabogados.es
- **Horario:** Lunes a Viernes, 9:00-14:00 | 16:00-19:00

## Ejecución del Proyecto

```bash
npm run dev
```

La aplicación se ejecuta en puerto 5000 con:
- Frontend: React + Vite
- Backend: Express
- Base de datos: Almacenamiento en memoria (MemStorage)

## Archivos Subidos

Los archivos subidos se almacenan en `/uploads` (creado automáticamente).

## Próximas Mejoras Sugeridas

1. Páginas satélite SEO: `/irph/como-reclamar`, `/irph/prescripcion`
2. Blog con plantillas para noticias del Supremo
3. Calculadora IRPH completa (actualmente es preview)
4. Panel admin para gestión de leads
5. Integración con CRM
6. A/B testing de variantes de CTA
7. Optimización de imágenes a WebP
8. Implementar base de datos PostgreSQL para persistencia real

## Notas de Desarrollo

- Diseño inspirado en revellesabogados.es (sobrio, profesional, espacioso)
- Sin menú de navegación (landing enfocada en conversión)
- Todos los colores adaptan a modo claro/oscuro
- Elevations automáticas con utilidades de Tailwind custom
- Logo en `/client/public/assets/logo/Logo-Rafa-Revelles.jpg`
