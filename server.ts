import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { Resend } from 'resend'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resend = new Resend(process.env.RESEND_API_KEY); 


async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Contact Form (MERN pattern)
  app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;
  
  // Add this to see what's being sent
  console.log("Attempting to send email via Resend...");

  try {
    const response = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'dharmanshukashyap30@gmail.com', // Change this!
      subject: `New Message from ${name}`,
      html: `<p>${message}</p>`,
    });

    console.log("Resend Response:", response); // Look for an ID here

    if (response.error) {
      console.log("Resend rejected it:", response.error);
      return res.status(400).json({ error: response.error });
    }

    res.json({ status: "success" });
  } catch (error) {
    console.log("Critical Error:", error);
    res.status(500).json({ error: "System failure" });
  }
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
    console.log(`[Dataverse OS] Uplink Active at http://localhost:${PORT}`);
  });
}

startServer();
