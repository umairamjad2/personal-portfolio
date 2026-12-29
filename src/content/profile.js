// Your name, job title, contact details and links.
// Used by the Hero, About and Footer sections: change it once here, it updates everywhere.

export const profile = {
  name: "Umair Amjad",
  title: "Full-Stack Web & Mobile Developer",
  intro:
    "Full-Stack Developer at NxtHatch Technologies, building fast, responsive web applications with React, Next.js, TypeScript, and NestJS. I also develop WordPress websites, WooCommerce stores, and cross-platform mobile apps with Flutter.",
  languages: ["English", "Urdu (Native)"],
};

export const contact = {
  email: "umairamjad970@gmail.com",
  whatsapp: "+92 347 3249678", // include the country code; the chat link is built from this
  github: "https://github.com/umairamjad2",
  linkedin: "https://www.linkedin.com/in/umair-amjad-44ab15277/",
};

export const emailLink = `mailto:${contact.email}`;
export const whatsappLink = `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`;
