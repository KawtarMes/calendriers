// Active ou désactive des fonctionnalités sans supprimer le code existant.
// Passe la valeur à true ou false pour activer / désactiver.
export const FEATURES = {
  // Calendrier personnalisable (choix des 24 missions par l'acheteur)
  PERSONALIZED_CALENDAR: false,
  // Contribution libre en plus du prix du calendrier
  FREE_CONTRIBUTION: true,
  // Sélecteur de quantité de calendriers dans le parcours de commande
  QUANTITY_SELECTOR: true,
};

// Prix de base du calendrier (en euros)
export const BASE_PRICE = 8;

// Objectifs de la campagne (utilisés pour le compteur de progression)
export const GOALS = {
  calendarsTarget: 366,
  giftsTarget: 100,
  // Nombre de calendriers vendus affiché au départ de la démo
  calendarsSoldDemo: 219,
};
