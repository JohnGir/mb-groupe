// ✏️ MODIFIE ICI : textes, numéro WhatsApp, prochain événement, services. Pas besoin de toucher au reste.
export const site = {
  nom: "MB Groupe",
  slogan: "Nous créons des événements dont on se souvient",
  ville: "Abidjan, Côte d’Ivoire",
  whatsapp: "2250700000000", // indicatif + numéro, sans + ni espaces
  email: "contact@mbgroupe.com",
  // Prochain événement (compte à rebours). Format : AAAA-MM-JJTHH:MM:SS
  prochain: { titre: "Prochain événement : à annoncer", date: "2027-03-20T18:00:00" },
  chiffres: [["50+", "événements réalisés"], ["1 000+", "participants accueillis"], ["3", "ans d’expérience"]],
  services: [
    { t: "Concerts & festivals", d: "Scène, son, lumière, logistique et billetterie." },
    { t: "Événements d’entreprise", d: "Séminaires, soirées de gala, lancements de produits." },
    { t: "Mariages & cérémonies", d: "Décor, accueil, animation et coordination le jour J." },
    { t: "Conférences & salons", d: "Stands, accueil, communication et gestion des invités." },
  ],
  // Photos : mets-les dans public/images/ puis écris le nom ci-dessous
  galerie: ["/images/g1.jpg", "/images/g2.jpg", "/images/g3.jpg", "/images/g4.jpg", "/images/g5.jpg", "/images/g6.jpg"],
};
