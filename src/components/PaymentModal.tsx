import { useEffect, useRef, useState } from "react";

type PaymentModalProps = {
  amount: number;
  formulaName: string;
  buyerName: string;
  onClose: () => void;
  onSuccess: () => void;
};

export default function PaymentModal({
  amount,
  formulaName,
  buyerName,
  onClose,
  onSuccess,
}: PaymentModalProps) {
  const [cardName, setCardName] = useState(buyerName);
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [expiry, setExpiry] = useState("12/28");
  const [cvc, setCvc] = useState("123");
  const [loading, setLoading] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input, [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [loading, onClose]);

  const handlePay = () => {
    if (loading) return;
    setLoading(true);
    window.setTimeout(() => {
      onSuccess();
    }, 1500);
  };

  return (
    <div className="modal-overlay" role="presentation" onMouseDown={(e) => {
      if (e.target === e.currentTarget && !loading) onClose();
    }}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-title"
        ref={dialogRef}
      >
        <div className="modal-header">
          <div>
            <p className="eyebrow">Paiement sécurisé )</p>
            <h2 id="payment-title" className="modal-title">Payer ta commande</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Fermer"
            disabled={loading}
          >
            ×
          </button>
        </div>

        <div className="modal-recap">
          <span>Formule {formulaName}</span>
          <strong>{amount} €</strong>
        </div>

        <div className="modal-form">
          <label className="modal-field">
            <span>Titulaire de la carte</span>
            <input
              className="form-input"
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              autoComplete="cc-name"
            />
          </label>
          <label className="modal-field">
            <span>Numéro de carte</span>
            <input
              className="form-input"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="4242 4242 4242 4242"
            />
          </label>
          <div className="modal-row">
            <label className="modal-field">
              <span>Expiration</span>
              <input
                className="form-input"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                autoComplete="cc-exp"
                placeholder="MM/AA"
              />
            </label>
            <label className="modal-field">
              <span>CVC</span>
              <input
                className="form-input"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="123"
              />
            </label>
          </div>
        </div>

        <p className="modal-note">Démo : aucun paiement réel ne sera effectué.</p>

        <button
          type="button"
          className="button button-primary modal-pay"
          onClick={handlePay}
          disabled={loading}
        >
          {loading ? "Paiement en cours…" : `Payer ${amount} €`}
        </button>
      </div>
    </div>
  );
}
