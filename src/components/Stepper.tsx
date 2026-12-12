import type { OrderStepId } from "../data";
import { CheckIcon } from "./Icons";

export type Step = {
  id: OrderStepId;
  label: string;
};

type StepperProps = {
  steps: Step[];
  currentIndex: number;
};

export default function Stepper({ steps, currentIndex }: StepperProps) {
  return (
    <nav className="stepper-nav" aria-label="Progression de la commande">
      <ol className="stepper">
        {steps.map((step, index) => {
          const isCurrent = index === currentIndex;
          const isComplete = index < currentIndex;

          return (
            <li
              aria-current={isCurrent ? "step" : undefined}
              className={`step${isCurrent ? " is-current" : ""}${
                isComplete ? " is-complete" : ""
              }`}
              key={step.id}
            >
              <span className="step-dot" aria-hidden="true">
                {isComplete ? <CheckIcon size={15} /> : index + 1}
              </span>
              <span className="step-label">{step.label}</span>
              {isComplete && <span className="sr-only"> (terminée)</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
