import { StarIcon } from "./Icons";

type SiteHeaderProps = {
  onHome: () => void;
};

export default function SiteHeader({ onHome }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          className="brand"
          onClick={onHome}
          type="button"
          aria-label="24 Missions de Père Noël, revenir à l'accueil"
        >
          <span className="brand-mark" aria-hidden="true">
            24
          </span>
          <span className="brand-name">
            24 Missions
            <span>de Père Noël</span>
          </span>
        </button>
        <span className="header-credit">
          <StarIcon size={13} />
          Une idée MicroJoie
        </span>
      </div>
    </header>
  );
}
