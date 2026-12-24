// LES SEULS RÉGLAGES À CHANGER, WALTER
window.CONFIG = {
  // Places offertes qu'il reste. À chaque projet offert accepté, enlève 1.
  // À 0, le site n'affiche plus « Offert ».
  placesRestantes: 5,
  placesTotal: 5,

  // Mets true le jour où tu es inscrit et où tu peux te faire payer.
  // Tant que c'est false, le site affiche « Complet, laisse ta demande » quand les places sont prises.
  payant: false,

  // Tes réseaux. Tant qu'un lien est vide (""), son logo est affiché avec « bientôt ».
  tiktok: "https://www.tiktok.com/@walter.service2",
  instagram: "https://www.instagram.com/walter.service2/",

  // Ton numéro, affiché dans les mentions légales seulement si tu le remplis. Exemple : "06 12 34 56 78"
  telephone: "",

  // Envoi des demandes par mail (ton compte EmailJS). Ne pas toucher.
  emailjs: { service: "service_h6kbbbf", modele: "template_jxk6iua", cle: "GEvSixFVZKzIuSEWV" }
};
