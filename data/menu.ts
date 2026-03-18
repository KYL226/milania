export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tags?: string[];
};

export const menu = {
  plats: [
    {
      name: "Tartare de saumon au yuzu",
      description: "Pickles croquants, huile de sésame, pointe de piment doux.",
      price: "18€",
      tags: ["Frais", "Signature"],
    },
    {
      name: "Bao bun effiloché",
      description: "Bœuf confit, mayo miso, herbes, oignons crispy.",
      price: "16€",
      tags: ["Fusion"],
    },
    {
      name: "Ceviche tropical",
      description: "Dorade, lait de coco, mangue, citron vert, coriandre.",
      price: "19€",
      tags: ["Léger"],
    },
    {
      name: "Filet de bœuf & truffe",
      description: "Jus réduit, purée soyeuse, copeaux de truffe.",
      price: "34€",
      tags: ["Premium"],
    },
    {
      name: "Risotto noir & gambas",
      description: "Encre de seiche, citron, beurre noisette.",
      price: "28€",
      tags: ["Luxe"],
    },
    {
      name: "Assiette lounge à partager",
      description: "Tapas fusion, sauces maison, assortiment du chef.",
      price: "29€",
      tags: ["À partager"],
    },
  ] satisfies MenuItem[],
  cocktails: [
    {
      name: "Milania Night",
      description: "Vodka infusée, fruit de la passion, vanille, citron.",
      price: "14€",
      tags: ["Signature", "Fruité"],
    },
    {
      name: "Golden Negroni",
      description: "Gin, vermouth blanc, bitter, zeste d’orange.",
      price: "15€",
      tags: ["Classique"],
    },
    {
      name: "Violet Spark",
      description: "Rhum blanc, sirop violette, ginger beer, lime.",
      price: "13€",
      tags: ["Neon"],
    },
    {
      name: "Espresso Martini",
      description: "Vodka, café, liqueur, crème légère.",
      price: "14€",
      tags: ["Intense"],
    },
    {
      name: "Mocktail Aura",
      description: "Berries, basilic, citron, tonic premium.",
      price: "10€",
      tags: ["Sans alcool"],
    },
  ] satisfies MenuItem[],
} as const;

