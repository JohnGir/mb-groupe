// ✏️ MODIFIE ICI : textes, numéro WhatsApp, prochain événement, services. Pas besoin de toucher au reste.
export const site = {
  nom: "MB Groupe",
  slogan: "Nous créons des événements dont on se souvient",
  ville: "Abidjan, Côte d’Ivoire",
  whatsapp: "2250102637461", // indicatif + numéro, sans + ni espaces
  email: "contact@mbgroupe.com",
  // Prochain événement (compte à rebours). Format : AAAA-MM-JJTHH:MM:SS
  prochain: { titre: "Prochain événement : à annoncer", date: "2027-03-20T18:00:00" },
  chiffres: [["50+", "événements réalisés"], ["10 000+", "participants accueillis"], ["3", "ans d’expérience"]],
  services: [
    { t: "Concerts & festivals", d: "Scène, son, lumière, logistique et billetterie." },
    { t: "Événements d’entreprise", d: "Séminaires, soirées de gala, lancements de produits." },
    { t: "Mariages & cérémonies", d: "Décor, accueil, animation et coordination le jour J." },
    { t: "Soirées de lumière", d: "Ambiance, décoration, sonorisation et organisation." },
  ],
  // Photos : mets-les dans public/images/ puis écris le nom ci-dessous F:\site-mb-groupe\mb-groupe\public\images\soiree-lumiere
  galerie: [
  { titre: "Concerts & festivals", images: ["/images/concert-festival/1.jpg", 
    "/images/concert-festival/2.jpg", 
    "/images/concert-festival/3.jpg",
    "/images/concert-festival/4.jpg"] },
  { titre: "Événements d’entreprise", images: ["/images/evenement-entreprise/1.jpg", 
    "/images/evenement-entreprise/2.jpg", 
    "/images/evenement-entreprise/3.jpg", 
    "/images/evenement-entreprise/4.jpg"] },
  { titre: "Mariages & cérémonies", images: ["/images/mariage-ceremonie/1.jpg", 
    "/images/mariage-ceremonie/2.jpg", 
    "/images/mariage-ceremonie/3.jpg", 
    "/images/mariage-ceremonie/4.jpg"] },
  { titre: "Soirées de lumière", images: ["/images/soiree-lumiere/1.jpg", 
    "/images/soiree-lumiere/2.jpg", 
    "/images/soiree-lumiere/3.jpg", 
    "/images/soiree-lumiere/4.jpg"] },
],
};
