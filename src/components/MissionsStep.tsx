import { useState } from "react";
import type { Mission, MissionKind } from "../data";
import { MAX_MISSIONS, missionPool } from "../data";
import { StarIcon } from "./Icons";

type MissionsStepProps = {
  missions: Mission[];
  onChangeMission: (index: number, mission: Mission) => void;
  onBack: () => void;
  onNext: () => void;
};

function pickRandomMission(excludeTexts: string[]): Mission {
  const available = missionPool.filter((m) => !excludeTexts.includes(m.text));
  const source = available.length > 0 ? available : missionPool;
  const picked = source[Math.floor(Math.random() * source.length)];
  return { ...picked };
}

export default function MissionsStep({
  missions,
  onChangeMission,
  onBack,
  onNext,
}: MissionsStepProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draftText, setDraftText] = useState("");
  const [draftKind, setDraftKind] = useState<MissionKind>("action");

  const startEdit = (index: number, mission: Mission) => {
    setEditingIndex(index);
    setDraftText(mission.text);
    setDraftKind(mission.kind);
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setDraftText("");
  };

  const confirmEdit = (index: number) => {
    const text = draftText.trim();
    if (!text) return;
    onChangeMission(index, {
      id: `custom-${Date.now()}-${index}`,
      kind: draftKind,
      text,
      custom: true,
    });
    setEditingIndex(null);
    setDraftText("");
  };

  const handleChange = (index: number) => {
    const exclude = missions.map((m) => m.text);
    const next = pickRandomMission(exclude);
    onChangeMission(index, { ...next, id: `pool-${next.id}-${index}` });
  };

  return (
    <section className="order-card" aria-labelledby="missions-title">
      <div className="order-heading">
        <p className="eyebrow">
          <StarIcon size={14} />
          Personnalisé
        </p>
        <h1 id="missions-title">Compose ton calendrier</h1>
        <p>
          Ton calendrier est déjà prêt avec {MAX_MISSIONS} missions. Tu peux changer une case
          ou écrire la tienne avant de valider.
        </p>
      </div>

      <div className="calendar-editor" aria-label="Calendrier personnalisé">
        {missions.map((mission, index) => {
          const isEditing = editingIndex === index;
          const kindLabel = mission.kind === "action" ? "Action" : "Anecdote";
          return (
            <article
              className={`editor-card${mission.custom ? " is-custom" : ""}`}
              key={`${index}-${mission.id}`}
            >
              <div className="editor-card-top">
                <span className="editor-day" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`mission-kind ${mission.kind}`}>{kindLabel}</span>
              </div>

              {!isEditing ? (
                <>
                  <p className="editor-text">{mission.text}</p>
                  <div className="editor-actions">
                    <button
                      type="button"
                      className="editor-btn"
                      onClick={() => handleChange(index)}
                      aria-label={`Changer la mission de la case ${index + 1}`}
                    >
                      <span aria-hidden="true">🔄</span> Changer
                    </button>
                    <button
                      type="button"
                      className="editor-btn"
                      onClick={() => startEdit(index, mission)}
                      aria-label={`Écrire ma mission pour la case ${index + 1}`}
                    >
                      <span aria-hidden="true">✏️</span> Écrire la mienne
                    </button>
                  </div>
                </>
              ) : (
                <div className="editor-form">
                  <label className="editor-field">
                    <span className="editor-label">Ta mission</span>
                    <textarea
                      className="editor-textarea"
                      value={draftText}
                      maxLength={120}
                      rows={3}
                      onChange={(e) => setDraftText(e.target.value)}
                      aria-label={`Texte de la case ${index + 1}`}
                    />
                  </label>
                  <div className="editor-form-row">
                    <div className="editor-radios" role="radiogroup" aria-label="Type">
                      <label className="editor-radio">
                        <input
                          type="radio"
                          name={`kind-${index}`}
                          checked={draftKind === "action"}
                          onChange={() => setDraftKind("action")}
                        />
                        <span>Action</span>
                      </label>
                      <label className="editor-radio">
                        <input
                          type="radio"
                          name={`kind-${index}`}
                          checked={draftKind === "anecdote"}
                          onChange={() => setDraftKind("anecdote")}
                        />
                        <span>Anecdote</span>
                      </label>
                    </div>
                    <div className="editor-form-actions">
                      <button type="button" className="editor-btn editor-btn-muted" onClick={cancelEdit}>
                        Annuler
                      </button>
                      <button
                        type="button"
                        className="editor-btn editor-btn-ok"
                        onClick={() => confirmEdit(index)}
                        disabled={!draftText.trim()}
                      >
                        OK
                      </button>
                    </div>
                  </div>
                  <p className="editor-char-count">{draftText.length}/120</p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="order-actions">
        <button className="button button-ghost" onClick={onBack} type="button">
          Retour
        </button>
        <button className="button button-primary" onClick={onNext} type="button">
          Valider mon calendrier
        </button>
      </div>
    </section>
  );
}
