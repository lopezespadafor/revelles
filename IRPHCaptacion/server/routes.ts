import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import path from "path";
import fs from "fs";
import { insertIrphLeadSchema } from "@shared/schema";
import nodemailer from "nodemailer";

const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const fileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: fileStorage,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /pdf|jpg|jpeg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos PDF, JPG y PNG'));
    }
  }
});

const smtpPort = parseInt(process.env.SMTP_PORT || "587");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: smtpPort,
  secure: smtpPort === 465,
  auth: process.env.SMTP_USER && process.env.SMTP_PASS ? {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  } : undefined,
});

async function sendLeadEmail(lead: any, fileName?: string) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP credentials not configured. Email notification skipped.");
    return;
  }

  const emailBody = `Nueva solicitud de valoración IRPH

Datos del cliente:
- Nombre: ${lead.name}
- Teléfono: ${lead.phone}
- Email: ${lead.email}
- Año firma hipoteca: ${lead.mortgageYear || 'No especificado'}
- Tipo de índice: ${lead.indexType || 'No especificado'}
- Archivo adjunto: ${fileName || 'No adjuntado'}

Fecha de solicitud: ${new Date().toLocaleString('es-ES')}

---
Este es un mensaje automático del formulario de captación IRPH.`;

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER || '"Rafael Revelles Abogados" <noreply@revellesabogados.es>',
      to: "administracion@revellesabogados.es",
      subject: `Nueva solicitud IRPH - ${lead.name}`,
      text: emailBody,
    });
    console.log("Email enviado correctamente a administracion@revellesabogados.es");
  } catch (error) {
    console.error("Error al enviar email:", error);
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/lead/irph", upload.single('file'), async (req, res) => {
    try {
      const leadData = {
        name: req.body.name,
        phone: req.body.phone,
        email: req.body.email,
        mortgageYear: req.body.mortgageYear || undefined,
        indexType: req.body.indexType || undefined,
        rgpdConsent: req.body.rgpdConsent,
        fileName: req.file?.originalname,
        filePath: req.file?.path,
      };

      const validatedLead = insertIrphLeadSchema.parse(leadData);
      
      const lead = await storage.createIrphLead(validatedLead);
      
      await sendLeadEmail(lead, req.file?.originalname);
      
      res.json({ 
        success: true, 
        leadId: lead.id,
        message: "Solicitud recibida correctamente"
      });
    } catch (error: any) {
      console.error("Error creating lead:", error);
      res.status(400).json({ 
        success: false, 
        message: error.message || "Error al procesar la solicitud" 
      });
    }
  });

  app.get("/api/leads", async (req, res) => {
    try {
      const leads = await storage.getAllIrphLeads();
      res.json(leads);
    } catch (error: any) {
      res.status(500).json({ 
        success: false, 
        message: error.message 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
