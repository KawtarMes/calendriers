import { StarIcon } from "./Icons";

type SiteFooterProps = {
  onResetDemo?: () => void;
};

export default function SiteFooter({ onResetDemo }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          <StarIcon size={12} />
          24 Missions de Père Noël · MicroJoie
        </p>
        <p>
          {onResetDemo && (
            <button type="button" className="footer-reset" onClick={onResetDemo}>
              Réinitialiser la démo
            </button>
          )}
        </p>
      </div>
    </footer>
  );
}
