import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import nodemailer from "nodemailer";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock storage for leads
  const leads: any[] = [];

  // API Route for Lead Capture
  app.post("/api/leads", async (req, res) => {
    const { name, email, phone, businessType } = req.body;
    
    if (!name || !email || !phone || !businessType) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios." });
    }

    const newLead = { 
      id: Date.now(), 
      name, 
      email, 
      phone, 
      businessType, 
      createdAt: new Date().toISOString() 
    };
    
    leads.push(newLead);
    console.log("Novo lead capturado:", newLead);

    // Email Notification Simulation
    // In a real app, you'd use process.env.SMTP_HOST, etc.
    try {
      const transporter = nodemailer.createTransport({
        // This is a placeholder. User needs to configure env vars for real sending.
        host: process.env.SMTP_HOST || "smtp.ethereal.email",
        port: Number(process.env.SMTP_PORT) || 587,
        auth: {
          user: process.env.SMTP_USER || "mock_user",
          pass: process.env.SMTP_PASS || "mock_pass",
        },
      });

      const mailOptions = {
        from: '"Rocket Sells System" <system@rocketsells.com>',
        to: "rocketsells.ofc@gmail.com", // Site owner email
        subject: "🚀 Novo Lead Capturado: " + name,
        text: `
          Novo lead recebido!
          
          Nome: ${name}
          Email: ${email}
          Telefone: ${phone}
          Tipo de Negócio: ${businessType}
          Data: ${newLead.createdAt}
        `,
      };

      // We only attempt to send if SMTP_USER is set to avoid crashing
      if (process.env.SMTP_USER) {
        await transporter.sendMail(mailOptions);
        console.log("E-mail de notificação enviado.");
      } else {
        console.log("Notificação por e-mail simulada (configure SMTP_USER para envio real).");
      }
    } catch (error) {
      console.error("Erro ao enviar e-mail:", error);
    }

    res.status(201).json({ message: "Lead capturado com sucesso!", lead: newLead });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
