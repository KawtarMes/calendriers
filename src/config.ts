// Active ou désactive des fonctionnalités sans supprimer le code existant.
// Passe la valeur à true ou false pour activer / désactiver.
export const FEATURES = {
  // Calendrier personnalisable (choix des 24 missions par l'acheteur)
  PERSONALIZED_CALENDAR: false,
  // Contribution libre en plus du prix du calendrier
  FREE_CONTRIBUTION: true,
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

// Logique unique (compteur basé uniquement sur les calendriers vendus, jamais la contribution)
export function giftsFinanced(sold: number): number {
  const safeSold = Math.max(0, Math.floor(sold));
  return Math.min(GOALS.giftsTarget, Math.floor((safeSold * GOALS.giftsTarget) / GOALS.calendarsTarget));
}

export function calendarsUntilNextGift(sold: number): number {
  const financed = giftsFinanced(sold);
  if (financed >= GOALS.giftsTarget) return 0;
  const nextGiftIndex = financed + 1;
  const neededSold = Math.ceil((nextGiftIndex * GOALS.calendarsTarget) / GOALS.giftsTarget);
  return Math.max(1, neededSold - Math.max(0, Math.floor(sold)));
}
