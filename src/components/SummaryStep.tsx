import { useState } from "react";
import type { FormulaId, GiftDetails, Mission } from "../data";
import { formulas } from "../data";
import { FEATURES } from "../config";
import PaymentModal from "./PaymentModal";
import { CheckIcon, StarIcon } from "./Icons";

type SummaryStepProps = {
  formula: FormulaId;
  missions: Mission[];
  gift: GiftDetails;
  contribution: number;
  quantity: number;
  total: number;
  onBack: () => void;
  onConfirm: () => void;
};

export default function SummaryStep({
  formula,
  missions,
  gift,
  contribution,
  quantity,
  total,
  onBack,
  onConfirm,
}: SummaryStepProps) {
  const [showPayment, setShowPayment] = useState(false);
  const formulaData = formulas.find((item) => item.id === formula);
  const price = formulaData?.price ?? 0;
  const isCustom = formula === "custom";
  const showContribution = FEATURES.FREE_CONTRIBUTION && contribution > 0;

  return (
    <section className="order-card" aria-labelledby="summary-title">
      <div className="order-heading">
        <p className="eyebrow">
          <StarIcon size={14} />
          Dernière vérification
        </p>
        <h1 id="summary-title">Récapitulatif</h1>
        <p>
          Un dernier coup d'œil avant de confirmer. Chaque commande finance des cadeaux pour des
          enfants.
        </p>
      </div>

      <div className="summary-layout">
        <div className="summary-main">
          <article className="recap-card" aria-labelledby="recipient-recap-title">
            <div className="recap-title">
              <h2 id="recipient-recap-title">Le cadeau</h2>
              <span className="recap-pill">Pour offrir</span>
            </div>
            <dl className="recap-list">
              <div className="recap-row">
                <dt>Destinataire</dt>
                <dd>{gift.recipientName}</dd>
              </div>
              <div className="recap-row">
                <dt>Message personnel</dt>
                <dd className={gift.message ? "" : "recap-muted"}>
                  {gift.message || "Aucun message ajouté"}
                </dd>
              </div>
              <div className="recap-row">
                <dt>Photo avec le Père Noël</dt>
                <dd>
                  {gift.includePhoto ? (
                    <span className="recap-success">
                      <CheckIcon size={14} />
                      Ajoutée
                    </span>
                  ) : (
                    <span className="recap-muted">Non ajoutée</span>
                  )}
                </dd>
              </div>
            </dl>
          </article>

          <article className="recap-card" aria-labelledby="buyer-recap-title">
            <div className="recap-title">
              <h2 id="buyer-recap-title">L'acheteur</h2>
              <span className="recap-pill">C'est toi</span>
            </div>
            <dl className="recap-list">
              <div className="recap-row">
                <dt>Prénom</dt>
                <dd>{gift.buyerName}</dd>
              </div>
              <div className="recap-row">
                <dt>E-mail</dt>
                <dd>{gift.email}</dd>
              </div>
            </dl>
          </article>

          <details className="missions-preview">
            <summary>
              <span>
                Voir les {missions.length} missions{" "}
                {isCustom ? "choisies" : "de la formule Standard"}
              </span>
              <span className="missions-preview-count">{missions.length}</span>
            </summary>
            <ol>
              {missions.map((mission, index) => (
                <li key={mission.id}>
                  <span className="missions-preview-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{mission.text}</span>
                </li>
              ))}
            </ol>
          </details>
        </div>

        <aside className="total-card" aria-label="Total de la commande">
          <p className="eyebrow eyebrow-light">
            <StarIcon size={14} />
            Total
          </p>
          <div className="total-line">
            <span>Calendrier {formulaData?.name}{quantity > 1 ? ` × ${quantity}` : ""}</span>
            <span>{price * quantity} €</span>
          </div>
          <div className="total-line">
            <span>Missions</span>
            <span>{missions.length}</span>
          </div>
          <div className="total-line">
            <span>Photo au stand</span>
            <span>{gift.includePhoto ? "Ajoutée" : "Non ajoutée"}</span>
          </div>
          {showContribution && (
            <div className="total-line">
              <span>Contribution libre</span>
              <span>+{contribution} €</span>
            </div>
          )}
          <div className="total-divider" />
          <p className="total-label">À régler</p>
          <p className="total-price">{total} €</p>
          <p className="total-note">

          </p>
        </aside>
      </div>

      <div className="order-actions">
        <button className="button button-ghost" onClick={onBack} type="button">
          Retour
        </button>
        <button className="button button-primary" onClick={() => setShowPayment(true)} type="button">
          Payer {total} €
        </button>
      </div>

      {showPayment && (
        <PaymentModal
          amount={total}
          formulaName={formulaData?.name ?? ""}
          buyerName={gift.buyerName}
          onClose={() => setShowPayment(false)}
          onSuccess={() => {
            setShowPayment(false);
            onConfirm();
          }}
        />
      )}
    </section>
  );
}
