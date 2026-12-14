import { useEffect, useState } from "react";
import type {
  FormulaId,
  GiftDetails,
  GiftErrors,
  Mission,
  OrderStepId,
} from "./data";
import { MAX_MISSIONS, missionPool, standardMissions } from "./data";
import { BASE_PRICE, FEATURES, GOALS } from "./config";
import FormulaStep from "./components/FormulaStep";
import GiftStep from "./components/GiftStep";
import Landing from "./components/Landing";
import MissionsStep from "./components/MissionsStep";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import Stepper, { type Step } from "./components/Stepper";
import Success from "./components/Success";
import SummaryStep from "./components/SummaryStep";

type Screen = "home" | OrderStepId | "success";

const emptyGift: GiftDetails = {
  recipientName: "",
  message: "",
  includePhoto: true,
  buyerName: "",
  email: "",
};

const allSteps: Step[] = [
  { id: "formula", label: "Formule" },
  { id: "missions", label: "Missions" },
  { id: "gift", label: "Pour offrir" },
  { id: "summary", label: "Récapitulatif" },
];

const standardSteps = allSteps.filter((step) => step.id !== "missions");
const noFormulaSteps = allSteps.filter((step) => step.id !== "formula" && step.id !== "missions");

function validateGift(gift: GiftDetails): GiftErrors {
  const errors: GiftErrors = {};

  if (!gift.recipientName.trim()) {
    errors.recipientName = "Indique le prénom du destinataire.";
  }

  if (!gift.buyerName.trim()) {
    errors.buyerName = "Indique ton prénom.";
  }

  const email = gift.email.trim();
  if (!email) {
    errors.email = "Indique ton e-mail.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Cet e-mail ne semble pas valide.";
  }

  return errors;
}

function createOrderNumber() {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `MJ-${new Date().getFullYear()}-${suffix}`;
}

function loadSold(): number {
  try {
    const raw = sessionStorage.getItem("microjoie_sold");
    if (raw !== null) {
      const n = Number(raw);
      if (Number.isFinite(n) && n >= 0) return Math.floor(n);
    }
  } catch {
    // ignore
  }
  return GOALS.calendarsSoldDemo;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [formula, setFormula] = useState<FormulaId | null>(FEATURES.PERSONALIZED_CALENDAR ? null : "standard");
  const [customMissions, setCustomMissions] = useState<Mission[]>(
    () => missionPool.slice(0, MAX_MISSIONS).map((m) => ({ ...m })),
  );
  const [gift, setGift] = useState<GiftDetails>(emptyGift);
  const [giftErrors, setGiftErrors] = useState<GiftErrors>({});
  const [orderNumber, setOrderNumber] = useState("");
  const [contribution, setContribution] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [sold, setSold] = useState<number>(loadSold);
  const [soldBeforeOrder, setSoldBeforeOrder] = useState<number>(GOALS.calendarsSoldDemo);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [screen]);

  const resetOrder = () => {
    setScreen("home");
    setFormula(FEATURES.PERSONALIZED_CALENDAR ? null : "standard");
    setCustomMissions(missionPool.slice(0, MAX_MISSIONS).map((m) => ({ ...m })));
    setGift(emptyGift);
    setGiftErrors({});
    setOrderNumber("");
    setContribution(0);
    setQuantity(1);
  };

  const startOrder = () => {
    setFormula(FEATURES.PERSONALIZED_CALENDAR ? null : "standard");
    setContribution(0);
    setQuantity(1);
    setScreen(FEATURES.PERSONALIZED_CALENDAR ? "formula" : "gift");
  };

  const handleChangeMission = (index: number, mission: Mission) => {
    setCustomMissions((current) =>
      current.map((item, i) => (i === index ? mission : item)),
    );
  };

  const updateGift = <K extends keyof GiftDetails>(
    field: K,
    value: GiftDetails[K],
  ) => {
    setGift((current) => ({ ...current, [field]: value }));
    setGiftErrors((current) => {
      if (
        field !== "recipientName" &&
        field !== "buyerName" &&
        field !== "email"
      ) {
        return current;
      }

      const next = { ...current };
      if (field === "recipientName") {
        delete next.recipientName;
      } else if (field === "buyerName") {
        delete next.buyerName;
      } else if (field === "email") {
        delete next.email;
      }
      return next;
    });
  };

  const goToGift = () => {
    setScreen("gift");
  };

  const handleFormulaNext = () => {
    if (!formula) {
      return;
    }

    setScreen(formula === "custom" ? "missions" : "gift");
  };

  const handleMissionsNext = () => {
    goToGift();
  };

  const handleGiftNext = () => {
    const errors = validateGift(gift);
    setGiftErrors(errors);

    if (Object.keys(errors).length === 0) {
      setScreen("summary");
    }
  };

  const handleConfirm = () => {
    const qty = FEATURES.QUANTITY_SELECTOR ? quantity : 1;
    setSoldBeforeOrder(sold);
    setSold((prev) => {
      const nextSold = prev + qty;
      try {
        sessionStorage.setItem("microjoie_sold", String(nextSold));
      } catch {
        // ignore
      }
      return nextSold;
    });
    setOrderNumber(createOrderNumber());
    setScreen("success");
  };

  const handleResetDemo = () => {
    try {
      sessionStorage.removeItem("microjoie_sold");
    } catch {
      // ignore
    }
    setSold(GOALS.calendarsSoldDemo);
    setSoldBeforeOrder(GOALS.calendarsSoldDemo);
    resetOrder();
  };

  const steps = !FEATURES.PERSONALIZED_CALENDAR
    ? noFormulaSteps
    : formula === "standard"
      ? standardSteps
      : allSteps;
  const currentStepId: OrderStepId =
    screen === "home" || screen === "success" ? (FEATURES.PERSONALIZED_CALENDAR ? "formula" : "gift") : screen;
  const currentStepIndex = Math.max(
    0,
    steps.findIndex((step) => step.id === currentStepId),
  );

  const selectedMissions = formula === "custom" ? customMissions : standardMissions;
  const qty = FEATURES.QUANTITY_SELECTOR ? quantity : 1;
  const total = BASE_PRICE * qty + (FEATURES.FREE_CONTRIBUTION ? contribution : 0);

  const isOrderScreen = screen !== "home" && screen !== "success";

  return (
    <div className="site-shell">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <SiteHeader onHome={resetOrder} />

      <main id="contenu">
        {screen === "home" && (
          <Landing onStart={startOrder} sold={sold} />
        )}

        {isOrderScreen && (
          <div className="order-shell container">
            <Stepper currentIndex={currentStepIndex} steps={steps} />

            {screen === "formula" && (
              <FormulaStep
                formula={formula}
                onBack={resetOrder}
                onNext={handleFormulaNext}
                onSelect={setFormula}
              />
            )}

            {screen === "missions" && formula === "custom" && (
              <MissionsStep
                missions={customMissions}
                onBack={() => setScreen("formula")}
                onNext={handleMissionsNext}
                onChangeMission={handleChangeMission}
              />
            )}

            {screen === "gift" && formula && (
              <GiftStep
                errors={giftErrors}
                formula={formula}
                gift={gift}
                contribution={contribution}
                onContributionChange={setContribution}
                quantity={qty}
                onQuantityChange={setQuantity}
                onBack={() =>
                  FEATURES.PERSONALIZED_CALENDAR
                    ? setScreen(formula === "custom" ? "missions" : "formula")
                    : resetOrder()
                }
                onChange={updateGift}
                onNext={handleGiftNext}
              />
            )}

            {screen === "summary" && formula && (
              <SummaryStep
                formula={formula}
                gift={gift}
                missions={selectedMissions}
                contribution={contribution}
                quantity={qty}
                total={total}
                onBack={() => setScreen("gift")}
                onConfirm={handleConfirm}
              />
            )}
          </div>
        )}

        {screen === "success" && formula && (
          <Success
            formula={formula}
            gift={gift}
            onRestart={resetOrder}
            orderNumber={orderNumber}
            soldBefore={soldBeforeOrder}
            soldAfter={sold}
            quantity={qty}
          />
        )}
      </main>

      <SiteFooter onResetDemo={handleResetDemo} />
    </div>
  );
}
