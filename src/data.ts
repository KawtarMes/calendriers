export type FormulaId = "standard" | "custom";
export type MissionKind = "action" | "anecdote";

export type Mission = {
  id: number | string;
  kind: MissionKind;
  text: string;
  custom?: boolean;
};

export type Formula = {
  id: FormulaId;
  name: string;
  price: number;
  badge: string;
  tagline: string;
  description: string;
  features: string[];
};

export type GiftDetails = {
  recipientName: string;
  message: string;
  includePhoto: boolean;
  buyerName: string;
  email: string;
};

export type GiftErrors = Partial<
  Record<"recipientName" | "buyerName" | "email", string>
>;

export type OrderStepId = "formula" | "missions" | "gift" | "summary";

export const MAX_MISSIONS = 24;
export const MAX_GIFTS = 100;

export const formulas: Formula[] = [
  {
    id: "standard",
    name: "Standard",
    price: 8,
    badge: "Prêt à offrir",
    tagline: "La formule douce, sans prise de tête",
    description:
      "MicroJoie a préparé 24 missions pour rythmer le mois de décembre et faire du bien autour de soi.",
    features: [
      "24 missions prêtes à l'emploi",
      "La photo avec le Père Noël incluse",
      "Une surprise à ouvrir chaque jour",
    ],
  },
  {
    id: "custom",
    name: "Personnalisé",
    price: 10,
    badge: "À composer",
    tagline: "Un calendrier vraiment à ton image",
    description:
      "Tu choisis les 24 missions qui te ressemblent, entre actions solidaires et anecdotes de Noël.",
    features: [
      "Tes 24 missions choisies à la main",
      "La photo avec le Père Noël incluse",
      "Une attention unique pour la personne offerte",
    ],
  },
];

export const missionPool: Mission[] = [
  {
    id: 1,
    kind: "action",
    text: "Envoyer un message gentil à un proche",
  },
  {
    id: 2,
    kind: "anecdote",
    text: "Anecdote : les premiers calendriers de l'Avent viennent d'Allemagne",
  },
  {
    id: 3,
    kind: "action",
    text: "Donner un vêtement chaud à une association",
  },
  {
    id: 4,
    kind: "action",
    text: "Rendre service à un voisin",
  },
  {
    id: 5,
    kind: "action",
    text: "Déposer un produit dans une collecte alimentaire",
  },
  {
    id: 6,
    kind: "action",
    text: "Écrire une carte de vœux pour un enfant",
  },
  {
    id: 7,
    kind: "action",
    text: "Appeler une personne qui vit seule",
  },
  {
    id: 8,
    kind: "anecdote",
    text: "Anecdote : la tradition de la bûche remonte au Moyen Âge",
  },
  {
    id: 9,
    kind: "action",
    text: "Décorer une fenêtre pour les voisins",
  },
  {
    id: 10,
    kind: "action",
    text: "Aider à porter les courses",
  },
  {
    id: 11,
    kind: "action",
    text: "Faire un compliment sincère",
  },
  {
    id: 12,
    kind: "action",
    text: "Donner des jouets en bon état",
  },
  {
    id: 13,
    kind: "action",
    text: "Préparer un goûter pour un proche",
  },
  {
    id: 14,
    kind: "anecdote",
    text: "Anecdote : le sapin de Noël serait né en Alsace",
  },
  {
    id: 15,
    kind: "action",
    text: "Écrire à un ancien professeur",
  },
  {
    id: 16,
    kind: "action",
    text: "Laisser un mot gentil dans une boîte aux lettres",
  },
  {
    id: 17,
    kind: "anecdote",
    text: "Anecdote : le Père Noël rouge vient d'une publicité de 1931",
  },
  {
    id: 18,
    kind: "action",
    text: "Cuisiner un plat et le partager",
  },
  {
    id: 19,
    kind: "action",
    text: "Proposer de garder un enfant pour souffler",
  },
  {
    id: 20,
    kind: "action",
    text: "Rejoindre une action bénévole près de chez soi",
  },
  {
    id: 21,
    kind: "action",
    text: "Offrir un café à quelqu'un",
  },
  {
    id: 22,
    kind: "anecdote",
    text: "Anecdote : en Italie, la Befana apporte des cadeaux en janvier",
  },
  {
    id: 23,
    kind: "action",
    text: "Trier des vêtements pour les donner",
  },
  {
    id: 24,
    kind: "action",
    text: "Envoyer une photo souvenir à un ami",
  },
  {
    id: 25,
    kind: "action",
    text: "Faire une place dans son agenda pour un proche",
  },
  {
    id: 26,
    kind: "anecdote",
    text: "Anecdote : les rennes du Père Noël apparaissent au XIXe siècle",
  },
  {
    id: 27,
    kind: "action",
    text: "Écrire trois choses positives dans un carnet",
  },
  {
    id: 28,
    kind: "action",
    text: "Sourire à cinq personnes dans la rue",
  },
  {
    id: 29,
    kind: "action",
    text: "Préparer une surprise pour un voisin",
  },
  {
    id: 30,
    kind: "anecdote",
    text: "Anecdote : les cartes de vœux se répandent au XIXe siècle",
  },
  {
    id: 31,
    kind: "action",
    text: "Offrir un livre déjà lu",
  },
  {
    id: 32,
    kind: "action",
    text: "Partager un repas avec quelqu'un",
  },
  {
    id: 33,
    kind: "action",
    text: "Offrir une boisson chaude à quelqu'un dans le froid",
  },
  {
    id: 34,
    kind: "anecdote",
    text: "Anecdote : le houx était un symbole de protection en hiver",
  },
  {
    id: 35,
    kind: "action",
    text: "Écrire un mot de remerciement à un commerçant du quartier",
  },
  {
    id: 36,
    kind: "anecdote",
    text: "Anecdote : en Islande, on s'offre des livres pour Noël",
  },
  {
    id: 37,
    kind: "action",
    text: "Faire un dessin pour décorer la maison",
  },
  {
    id: 38,
    kind: "action",
    text: "Proposer son aide pour installer des décorations",
  },
  {
    id: 39,
    kind: "anecdote",
    text: "Anecdote : le marché de Noël de Strasbourg date de 1570",
  },
  {
    id: 40,
    kind: "action",
    text: "Préparer une petite surprise pour la personne qui livre le courrier",
  },
];

export const standardMissions = missionPool.slice(0, MAX_MISSIONS);

export const howItWorks = [
  {
    title: "On achète",
    text: "Choisis la formule Standard ou compose un calendrier Personnalisé. Dès 8 €, la magie est lancée.",
  },
  {
    title: "On réalise 24 missions",
    text: "Chaque jour de décembre, une case se dévoile : une action solidaire ou une anecdote à partager.",
  },
  {
    title: "On finance des cadeaux",
    text: "Les bénéfices de la campagne financent des cadeaux pour des enfants orphelins.",
  },
];
