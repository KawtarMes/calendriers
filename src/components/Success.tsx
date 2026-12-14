import { useEffect, useState } from "react";
import type { FormulaId, GiftDetails } from "../data";
import { formulas } from "../data";
import { GOALS } from "../config";
import GiftCounter from "./GiftCounter";
import { CheckIcon, GiftIcon, StarIcon } from "./Icons";

type SuccessProps = {
  orderNumber: string;
  formula: FormulaId;
  gift: GiftDetails;
  onRestart: () => void;
  soldBefore: number;
  soldAfter: number;
  quantity: number;
};

export default function Success({
  orderNumber,
  formula,
  gift,
  onRestart,
  soldBefore,
  soldAfter,
  quantity,
}: SuccessProps) {
  const formulaData = formulas.find((item) => item.id === formula);
  const [displaySold, setDisplaySold] = useState(soldBefore);

  useEffect(() => {
    const t = window.setTimeout(() => setDisplaySold(soldAfter), 400);
    return () => window.clearTimeout(t);
  }, [soldAfter]);

  const giftsBefore = Math.min(GOALS.giftsTarget, Math.floor((soldBefore * GOALS.giftsTarget) / GOALS.calendarsTarget));
  const giftsAfter = Math.min(GOALS.giftsTarget, Math.floor((soldAfter * GOALS.giftsTarget) / GOALS.calendarsTarget));
  const gainedGifts = Math.max(0, giftsAfter - giftsBefore);

  return (
    <section className="container success-wrap" aria-labelledby="success-title">
      <div className="success-card">
        <div className="success-stars" aria-hidden="true">
          <StarIcon size={34} />
          <StarIcon size={18} />
          <StarIcon size={24} />
        </div>

        <span className="success-icon" aria-hidden="true">
          <CheckIcon size={34} />
        </span>
        <p className="eyebrow">Commande confirmée</p>
        <h1 id="success-title">Merci !</h1>
        <p className="success-lead">
          Ta commande finance des cadeaux pour des enfants.
        </p>
        <p className="success-text">
          Le calendrier {formulaData?.name.toLowerCase()} pour{" "}
          <strong>{gift.recipientName}</strong> est bien noté. Cette commande
          participe à notre objectif de 100 cadeaux pour ces fêtes.
        </p>

        <p className="order-reference">
          <GiftIcon size={17} />
          Numéro de commande <strong>{orderNumber}</strong>
        </p>

        <p className="success-note">
          {gift.includePhoto
            ? "Pense à passer au stand pour la photo avec le Père Noël, à glisser avec ton message."
            : "La photo avec le Père Noël reste disponible au stand si tu changes d'avis."}
        </p>

        <div className="success-counter">
          <div className="success-counter-badges">
            <span className="success-badge">+{quantity} calendrier{quantity > 1 ? "s" : ""}</span>
            {gainedGifts > 0 && (
              <span className="success-badge success-badge-green">+{gainedGifts} cadeau{gainedGifts > 1 ? "x" : ""} financé{gainedGifts > 1 ? "s" : ""} !</span>
            )}
          </div>
          <GiftCounter sold={displaySold} animateNumber />
          <p className="success-counter-message">
            {gainedGifts > 0
              ? "Grâce à toi, un cadeau de plus est financé !"
              : "Merci, tu fais avancer l'objectif !"}
          </p>
        </div>

        <button className="button button-primary" onClick={onRestart} type="button">
          Revenir à l'accueil
        </button>

        <p className="success-demo">

        </p>
      </div>
    </section>
  );
}
