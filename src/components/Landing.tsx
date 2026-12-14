import { useState } from "react";
import { MAX_GIFTS, MAX_MISSIONS, howItWorks, standardMissions } from "../data";
import { BASE_PRICE } from "../config";
import GiftCounter from "./GiftCounter";
import { ArrowRightIcon, GiftIcon, StarIcon } from "./Icons";

type LandingProps = {
  onStart: () => void;
  sold: number;
};

export default function Landing({ onStart, sold }: LandingProps) {
  const [revealedMissions, setRevealedMissions] = useState<Array<number | string>>([]);

  const toggleMission = (id: number | string) => {
    setRevealedMissions((current) =>
      current.includes(id)
        ? current.filter((missionId) => missionId !== id)
        : [...current, id],
    );
  };

  return (
    <div className="landing">
      <section className="container hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <StarIcon size={14} />
            Noël autrement
          </p>
          <h1 id="hero-title">
            24 Missions
            <br />
            <span>de Père Noël</span>
          </h1>
          <p className="hero-slogan">
            Le calendrier de l'Avent inversé et solidaire
          </p>
          <p className="hero-lede">
            Pas de chocolat derrière les cases : 24 actions qui font du bien et
            24 anecdotes pour briller à table. Chaque calendrier acheté finance
            des cadeaux pour des enfants orphelins.
          </p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={onStart} type="button">
              Offrir un calendrier
              <ArrowRightIcon size={18} />
            </button>
            <a className="button button-secondary" href="#comment-ca-marche">
              Comment ça marche ?
            </a>
          </div>
          <div className="hero-chips">
            <span>
              <StarIcon size={14} />
              24 missions solidaires
            </span>
            <span>
              <GiftIcon size={16} />
              Photo avec le Père Noël incluse
            </span>
          </div>
          <div className="hero-counter-block">
            <GiftCounter sold={sold} />
            <button className="button button-primary hero-counter-cta" onClick={onStart} type="button">
              Commander · {BASE_PRICE} €
            </button>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-halo" />
          <span className="hero-spark hero-spark-one">
            <StarIcon size={24} />
          </span>
          <span className="hero-spark hero-spark-two">
            <StarIcon size={15} />
          </span>

          <div className="hero-calendar">
            <div className="calendar-head">
              <div>
                <span className="calendar-kicker">Décembre</span>
                <strong>24 missions</strong>
              </div>
              <GiftIcon size={24} />
            </div>
            <div className="mini-grid">
              {Array.from({ length: MAX_MISSIONS }, (_, index) => (
                <span className="mini-cell" key={index}>
                  {index + 1}
                </span>
              ))}
            </div>
            <div className="calendar-foot">
              <StarIcon size={14} />
              Une mission chaque jour
            </div>
          </div>

          <div className="hero-note">
            <strong>Plus qu'un calendrier</strong>
            <span>un élan solidaire</span>
          </div>

          <div className="hero-sticker">
            <strong>{MAX_GIFTS}</strong>
            <span>cadeaux à offrir</span>
          </div>
        </div>
      </section>

      <section className="how-section" id="comment-ca-marche">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">
              <StarIcon size={14} />
              Comment ça marche
            </p>
            <h2>Trois petits pas, beaucoup de douceur.</h2>
            <p>
              Un calendrier de l'Avent qui se vit dans le bon sens : on reçoit
              une mission, on la réalise, et on partage un peu de chaleur.
            </p>
          </div>

          <ol className="steps-grid">
            {howItWorks.map((step, index) => (
              <li className="step-card" key={step.title}>
                <div className="step-card-top">
                  <span className="step-icon">
                    <StarIcon size={18} />
                  </span>
                  <span className="step-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container impact-wrap" aria-labelledby="impact-title">
        <div className="impact-band">
          <div className="impact-decoration" aria-hidden="true">
            <StarIcon size={240} />
          </div>
          <div className="impact-copy">
            <p className="eyebrow eyebrow-light">
              <StarIcon size={14} />
              Notre objectif
            </p>
            <h2 id="impact-title">
              Environ 1 cadeau financé tous les 3 à 4 calendriers vendus. Objectif : 100 cadeaux pour Noël.
            </h2>
            <p>
              Les bénéfices de la campagne financent des cadeaux pour des
              enfants orphelins. Un petit prix, un vrai geste, et une photo
              souvenir avec le Père Noël au stand aussi possible.
            </p>
          </div>
          <div className="impact-counter" aria-label={`${MAX_GIFTS} cadeaux à offrir`}>
            <span className="impact-number">{MAX_GIFTS}</span>
            <span className="impact-label">cadeaux à offrir</span>
          </div>
        </div>
      </section>

      <section
        className="container reveal-section"
        aria-labelledby="reveal-title"
      >
        <div className="section-heading heading-row">
          <div>
            <p className="eyebrow">
              <StarIcon size={14} />
              Un avant-goût
            </p>
            <h2 id="reveal-title">Ouvre une case, découvre une mission.</h2>
            <p>
              Actions solidaires ou anecdotes de Noël : voici des exemples de ce
              qui se cache dans les 24 cases.
            </p>
          </div>
          <p className="reveal-hint">
            <StarIcon size={14} />
            Clique sur une case pour la retourner
          </p>
        </div>

        <div className="advent-grid">
          {standardMissions.map((mission, index) => {
            const isRevealed = revealedMissions.includes(mission.id);
            const kindLabel = mission.kind === "action" ? "Action" : "Anecdote";

            return (
              <button
                aria-label={
                  isRevealed
                    ? `Case ${index + 1}, ${kindLabel} : ${mission.text}. Clique pour refermer.`
                    : `Case ${index + 1}. Clique pour découvrir la mission.`
                }
                aria-pressed={isRevealed}
                className={`advent-card${isRevealed ? " is-revealed" : ""}`}
                key={mission.id}
                onClick={() => toggleMission(mission.id)}
                type="button"
              >
                <span className="advent-inner">
                  <span
                    aria-hidden={isRevealed}
                    className="advent-face advent-front"
                  >
                    <span className="advent-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <StarIcon className="advent-star" size={14} />
                  </span>
                  <span
                    aria-hidden={!isRevealed}
                    className="advent-face advent-back"
                  >
                    <span className={`advent-kind ${mission.kind}`}>
                      {kindLabel}
                    </span>
                    <span className="advent-text">{mission.text}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="container final-wrap">
        <div className="final-cta">
          <div>
            <p className="eyebrow">
              <StarIcon size={14} />
              Prêt pour décembre ?
            </p>
            <h2>Offre 24 petits gestes et un grand sourire.</h2>
            <p>
              Un cadeau à petit prix pour un adulte, un proche ou un collègue.
              Et un peu de magie qui rayonne bien au-delà.
            </p>
          </div>
          <button className="button button-primary" onClick={onStart} type="button">
            Offrir un calendrier
            <ArrowRightIcon size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
