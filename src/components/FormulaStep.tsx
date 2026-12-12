import type { FormulaId } from "../data";
import { formulas } from "../data";
import { ArrowRightIcon, CheckIcon, StarIcon } from "./Icons";

type FormulaStepProps = {
  formula: FormulaId | null;
  onSelect: (formula: FormulaId) => void;
  onBack: () => void;
  onNext: () => void;
};

export default function FormulaStep({
  formula,
  onSelect,
  onBack,
  onNext,
}: FormulaStepProps) {
  return (
    <section className="order-card" aria-labelledby="formula-title">
      <div className="order-heading">
        <p className="eyebrow">
          <StarIcon size={14} />
          Ta commande
        </p>
        <h1 id="formula-title">Choisis ta formule</h1>
        <p>
          Deux façons d'offrir un décembre qui fait du bien. Dans les deux cas,
          la photo avec le Père Noël est incluse.
        </p>
      </div>

      <fieldset className="formula-fieldset">
        <legend className="sr-only">Formules disponibles</legend>
        <div className="formula-grid">
          {formulas.map((formulaOption) => {
            const isSelected = formula === formulaOption.id;

            return (
              <label
                className={`formula-card${isSelected ? " is-selected" : ""}`}
                key={formulaOption.id}
              >
                <input
                  checked={isSelected}
                  className="sr-only"
                  name="formula"
                  onChange={() => onSelect(formulaOption.id)}
                  type="radio"
                  value={formulaOption.id}
                />
                <span className="formula-check" aria-hidden="true">
                  {isSelected && <CheckIcon size={15} />}
                </span>
                <span className="formula-card-top">
                  <span className="formula-name">{formulaOption.name}</span>
                  <span className="formula-badge">{formulaOption.badge}</span>
                </span>
                <span className="formula-price">
                  {formulaOption.price} €
                </span>
                <span className="formula-tagline">{formulaOption.tagline}</span>
                <span className="formula-description">
                  {formulaOption.description}
                </span>
                <span className="formula-features">
                  {formulaOption.features.map((feature) => (
                    <span className="formula-feature" key={feature}>
                      <CheckIcon size={15} />
                      {feature}
                    </span>
                  ))}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <p className="formula-footnote">
        <StarIcon size={15} />
        Les bénéfices de chaque commande financent des cadeaux pour des enfants
        orphelins
      </p>

      <div className="order-actions">
        <button className="button button-ghost" onClick={onBack} type="button">
          Retour
        </button>
        <div className="order-actions-right">
          {!formula && (
            <p className="order-hint">Choisis une formule pour continuer.</p>
          )}
          <button
            className="button button-primary"
            disabled={!formula}
            onClick={onNext}
            type="button"
          >
            Suivant
            <ArrowRightIcon size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
