import { useState } from "react";
import type { FormulaId, GiftDetails, GiftErrors } from "../data";
import { formulas } from "../data";
import { BASE_PRICE, FEATURES, giftsFinanced } from "../config";
import {
  ArrowRightIcon,
  CheckIcon,
  GiftIcon,
  StarIcon,
} from "./Icons";

type GiftStepProps = {
  formula: FormulaId;
  gift: GiftDetails;
  errors: GiftErrors;
  contribution: number;
  onContributionChange: (value: number) => void;
  sold: number;
  onChange: <K extends keyof GiftDetails>(field: K, value: GiftDetails[K]) => void;
  onBack: () => void;
  onNext: () => void;
};

export default function GiftStep({
  formula,
  gift,
  errors,
  contribution,
  onContributionChange,
  sold,
  onChange,
  onBack,
  onNext,
}: GiftStepProps) {
  const formulaData = formulas.find((item) => item.id === formula);
  const hasErrors = Boolean(
    errors.recipientName || errors.buyerName || errors.email,
  );
  const presetContributions = [0, 2, 5, 10];
  const [customContribution, setCustomContribution] = useState("");
  const isCustomContribution = customContribution !== "";
  const total = BASE_PRICE + (FEATURES.FREE_CONTRIBUTION ? contribution : 0);
  const financed = giftsFinanced(sold);

  return (
    <section className="order-card" aria-labelledby="gift-title">
      <div className="order-heading">
        <p className="eyebrow">
          <StarIcon size={14} />
          La touche personnelle
        </p>
        <h1 id="gift-title">Pour offrir</h1>
        <p>
          Quelques mots suffisent pour rendre ce calendrier encore plus
          spécial. Le message sera glissé avec le calendrier.
        </p>
      </div>

      <form
        className="gift-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          onNext();
        }}
      >
        <div className="gift-layout">
          <div className="gift-main">
            {hasErrors && (
              <div className="form-alert" role="alert">
                <StarIcon size={15} />
                Quelques champs sont à vérifier avant de continuer.
              </div>
            )}

            <fieldset className="form-section">
              <legend>Le destinataire</legend>
              <p className="form-section-help">
                Celle ou celui qui recevra les 24 missions.
              </p>

              <div className="form-field">
                <label htmlFor="recipient-name">
                  Prénom du destinataire <span className="required">*</span>
                </label>
                <input
                  aria-describedby={
                    errors.recipientName ? "recipient-name-error" : undefined
                  }
                  aria-invalid={Boolean(errors.recipientName)}
                  autoComplete="given-name"
                  className="form-input"
                  id="recipient-name"
                  onChange={(event) =>
                    onChange("recipientName", event.target.value)
                  }
                  placeholder="Par exemple : Mamie Jo"
                  required
                  type="text"
                  value={gift.recipientName}
                />
                {errors.recipientName && (
                  <p className="field-error" id="recipient-name-error">
                    {errors.recipientName}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="gift-message">
                  Message personnel <span className="optional">(facultatif)</span>
                </label>
                <textarea
                  className="form-input form-textarea"
                  id="gift-message"
                  maxLength={220}
                  onChange={(event) => onChange("message", event.target.value)}
                  placeholder="Un petit mot qui réchauffe le cœur..."
                  rows={4}
                  value={gift.message}
                />
                <span className="char-count">{gift.message.length}/220</span>
              </div>

              <label className="photo-option">
                <input
                  checked={gift.includePhoto}
                  onChange={(event) =>
                    onChange("includePhoto", event.target.checked)
                  }
                  type="checkbox"
                />
                <span>
                  <strong>J'ajoute la photo avec le Père Noël</strong>
                  <span>
                    Une photo offerte à retirer au stand, à glisser dans
                    l'enveloppe cadeau.
                  </span>
                </span>
              </label>
            </fieldset>

            <fieldset className="form-section">
              <legend>Toi, l'acheteur</legend>
              <p className="form-section-help">
                Pour savoir de la part de qui vient ce joli geste.
              </p>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="buyer-name">
                    Ton prénom <span className="required">*</span>
                  </label>
                  <input
                    aria-describedby={
                      errors.buyerName ? "buyer-name-error" : undefined
                    }
                    aria-invalid={Boolean(errors.buyerName)}
                    autoComplete="given-name"
                    className="form-input"
                    id="buyer-name"
                    onChange={(event) =>
                      onChange("buyerName", event.target.value)
                    }
                    placeholder="Par exemple : Camille"
                    required
                    type="text"
                    value={gift.buyerName}
                  />
                  {errors.buyerName && (
                    <p className="field-error" id="buyer-name-error">
                      {errors.buyerName}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="buyer-email">
                    Ton e-mail <span className="required">*</span>
                  </label>
                  <input
                    aria-describedby={
                      errors.email ? "buyer-email-error" : undefined
                    }
                    aria-invalid={Boolean(errors.email)}
                    autoComplete="email"
                    className="form-input"
                    id="buyer-email"
                    inputMode="email"
                    onChange={(event) => onChange("email", event.target.value)}
                    placeholder="camille@exemple.fr"
                    required
                    type="email"
                    value={gift.email}
                  />
                  {errors.email && (
                    <p className="field-error" id="buyer-email-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            {FEATURES.FREE_CONTRIBUTION && (
              <fieldset className="form-section contribution-section">
                <legend>Donner un peu plus pour les enfants ?</legend>
                <p className="form-section-help">
                  Chaque euro en plus aide à offrir des cadeaux aux enfants sans parents.
                </p>
                <div className="contribution-buttons">
                  {presetContributions.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      className={`contribution-btn${!isCustomContribution && contribution === amount ? " is-selected" : ""}`}
                      aria-pressed={!isCustomContribution && contribution === amount}
                      onClick={() => {
                        setCustomContribution("");
                        onContributionChange(amount);
                      }}
                    >
                      +{amount} €
                    </button>
                  ))}
                  <label className="contribution-custom">
                    <span>Autre montant</span>
                    <input
                      className="form-input"
                      type="text"
                      inputMode="numeric"
                      maxLength={3}
                      placeholder="€"
                      value={customContribution}
                      onChange={(event) => {
                        const digits = event.target.value.replace(/\D/g, "").slice(0, 3);
                        setCustomContribution(digits);
                        onContributionChange(digits === "" ? 0 : Number(digits));
                      }}
                      onBlur={() => {
                        if (customContribution === "") return;
                        const clamped = Math.min(500, Math.max(0, Number(customContribution)));
                        const normalized = String(clamped);
                        setCustomContribution(normalized);
                        onContributionChange(clamped);
                      }}
                    />
                  </label>
                </div>
              </fieldset>
            )}
          </div>

          <aside className="gift-aside" aria-label="Résumé de ta commande">
            <p className="eyebrow eyebrow-light">
              <StarIcon size={14} />
              Ta commande
            </p>
            <h2>{formulaData?.name ?? "Calendrier"}</h2>
            <p className="gift-aside-price">{total} €</p>
            <ul className="gift-aside-list">
              <li>
                <CheckIcon size={15} />
                1 calendrier · 24 missions{" "}
                {formula === "custom" ? "choisies par toi" : "préparées par MicroJoie"}
              </li>
              <li>
                <GiftIcon size={16} />
                Photo avec le Père Noël
              </li>
              {FEATURES.FREE_CONTRIBUTION && contribution > 0 && (
                <li>
                  <StarIcon size={15} />
                  Contribution libre : +{contribution} €
                </li>
              )}
              <li>
                <StarIcon size={15} />
                Déjà {financed} / 100 cadeaux financés.
              </li>
            </ul>
            <p className="gift-aside-note">

            </p>
          </aside>
        </div>

        <div className="order-actions">
          <button className="button button-ghost" onClick={onBack} type="button">
            Retour
          </button>
          <button className="button button-primary" type="submit">
            Suivant
            <ArrowRightIcon size={18} />
          </button>
        </div>
      </form>
    </section>
  );
}
