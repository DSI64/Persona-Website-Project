import { useEffect, useMemo, useState } from "react";
import { P5R_CONFIDANT_GUIDES } from "../../data/p5rConfidantDB";
import "../../pages-css/ConfidantDialogue.css";

const makeEmptyProgress = () => ({
  completedRank: 0,
  selectedResponses: {},
  relationshipPath: "undecided",
});

function readProgress(storageKey) {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return makeEmptyProgress();
    const parsed = JSON.parse(raw);
    return {
      ...makeEmptyProgress(),
      ...parsed,
      selectedResponses:
        parsed.selectedResponses && typeof parsed.selectedResponses === "object"
          ? parsed.selectedResponses
          : {},
    };
  } catch {
    return makeEmptyProgress();
  }
}

export default function ConfidantDialogue({ socialLink }) {
  const guide = P5R_CONFIDANT_GUIDES[socialLink?.id];

  const storageKey = useMemo(
    () => `persona-p5r-confidant-progress-v1:${socialLink?.id || "unknown"}`,
    [socialLink?.id],
  );

  const [progress, setProgress] = useState(() => readProgress(storageKey));
  const [activeRank, setActiveRank] = useState(
    () => Math.max(1, readProgress(storageKey).completedRank || 1),
  );

  useEffect(() => {
    setProgress(readProgress(storageKey));
    setActiveRank(Math.max(1, readProgress(storageKey).completedRank || 1));
  }, [storageKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      // Progress remains usable for this session if storage is unavailable.
    }
  }, [storageKey, progress]);

  if (!guide) return null;

  const rank = guide.ranks.find((item) => item.rank === activeRank) || guide.ranks[0];
  const responseForRank = progress.selectedResponses?.[activeRank];
  const progressPercent = Math.round((progress.completedRank / guide.maxRank) * 100);

  function chooseResponse(choiceId) {
    setProgress((current) => ({
      ...current,
      selectedResponses: {
        ...current.selectedResponses,
        [activeRank]: choiceId,
      },
    }));
  }

  function completeRank() {
    setProgress((current) => ({
      ...current,
      completedRank: Math.max(current.completedRank, activeRank),
    }));
    if (activeRank < guide.maxRank) {
      setActiveRank(activeRank + 1);
    }
  }

  function resetProgress() {
    setProgress(makeEmptyProgress());
    setActiveRank(1);
  }

  function chooseRelationshipPath(path) {
    setProgress((current) => ({ ...current, relationshipPath: path }));
  }

  return (
    <section className="p5r-confidant-guide" aria-label={`${guide.name} Confidant guide`}>
      <div className="p5r-guide-heading">
        <div>
          <span className="p5r-guide-kicker">PERSONA 5 ROYAL</span>
          <h2>Confidant Progress</h2>
          <p className="p5r-guide-summary">{guide.summary}</p>
        </div>
        <div className="p5r-rank-counter">
          <strong>{progress.completedRank}/10</strong>
          <span>Ranks completed</span>
        </div>
      </div>

      <div className="p5r-progress-track" aria-label={`${progressPercent}% complete`}>
        <span style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="p5r-guide-meta">
        <div>
          <span>Availability</span>
          <strong>{guide.availability}</strong>
        </div>
        <div>
          <span>Unlock requirements</span>
          <strong>{guide.requirements}</strong>
        </div>
        <div>
          <span>Progression type</span>
          <strong>
            {guide.kind === "automatic" ? "Automatic story progression" :
              guide.kind === "fusion" ? "Velvet Room fusion requests" :
              guide.kind === "mementos" ? "Hangouts + Mementos requests" :
              guide.kind === "hangout-story" ? "Hangouts + story ranks" : "Hangout conversations"}
          </strong>
        </div>
      </div>

      {guide.note && <p className="p5r-special-note">{guide.note}</p>}

      <div className="p5r-rank-selector">
        <div className="p5r-section-title">
          <h3>Rank Select</h3>
          <span>Select a rank to view its guide</span>
        </div>
        <div className="p5r-rank-grid">
          {guide.ranks.map((item) => (
            <button
              type="button"
              key={item.rank}
              className={[
                "p5r-rank-button",
                activeRank === item.rank ? "is-active" : "",
                item.rank <= progress.completedRank ? "is-complete" : "",
              ].filter(Boolean).join(" ")}
              onClick={() => setActiveRank(item.rank)}
              aria-pressed={activeRank === item.rank}
            >
              {item.rank}
              {item.rank <= progress.completedRank && <span aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      </div>

      <article className="p5r-rank-panel">
        <div className="p5r-rank-panel-head">
          <div>
            <span className="p5r-guide-kicker">CONFIDANT RANK {rank.rank}</span>
            <h3>{rank.theme}</h3>
          </div>
          <span className={`p5r-rank-type p5r-rank-type-${rank.mode}`}>
            {rank.mode === "story" ? "STORY EVENT" :
              rank.mode === "fusion" ? "FUSION TASK" :
              rank.mode === "mementos" ? "MEMENTOS" : "CONVERSATION"}
          </span>
        </div>

        <p className="p5r-rank-prompt">{rank.prompt}</p>

        {rank.choices.length > 0 ? (
          <div className="p5r-choice-list">
            <div className="p5r-section-title">
              <h4>Practice Dialogue Options</h4>
              <span>Original paraphrased response approaches</span>
            </div>
            <p className="p5r-content-note">
              These are original practice options for this website, not verbatim in-game dialogue
              or a claim about the game's hidden relationship-point values.
            </p>
            {rank.choices.map((choice, index) => (
              <button
                type="button"
                key={choice.id}
                className={`p5r-choice-card ${responseForRank === choice.id ? "is-selected" : ""}`}
                onClick={() => chooseResponse(choice.id)}
                aria-pressed={responseForRank === choice.id}
              >
                <span className="p5r-choice-number">{String.fromCharCode(65 + index)}</span>
                <span className="p5r-choice-copy">
                  <strong>{choice.label}</strong>
                  <small>{choice.detail}</small>
                </span>
                <span className="p5r-choice-style">{choice.style}</span>
              </button>
            ))}
            {responseForRank && (
              <p className="p5r-saved-choice" role="status">Response saved for Rank {activeRank}.</p>
            )}
          </div>
        ) : (
          <div className="p5r-story-event">
            <strong>
              {rank.mode === "fusion" ? "Fusion request" : "Story progression"}
            </strong>
            <p>
              {rank.mode === "fusion"
                ? "Use the in-game request and the linked fusion reference to check the exact Persona, skill, and inheritance requirements."
                : "This rank is advanced by the main story rather than a selectable hangout answer."}
            </p>
          </div>
        )}

        {guide.royalPhoneCalls && rank.mode === "conversation" && rank.rank >= 2 && rank.rank <= 9 && (
          <div className="p5r-phone-call">
            <span className="p5r-guide-kicker">ROYAL EXCLUSIVE</span>
            <strong>Post-hangout phone follow-up</strong>
            <p>
              Persona 5 Royal can add a short phone conversation after this hangout.
              The linked reference includes the relevant call response notes where applicable.
            </p>
          </div>
        )}

        {guide.romanceable && rank.rank === guide.romanceRank && (
          <div className="p5r-romance-panel">
            <span className="p5r-guide-kicker">RELATIONSHIP DECISION</span>
            <h4>Choose a relationship route</h4>
            <p>This is a player-tracked preference. It does not alter the original game.</p>
            <div className="p5r-romance-actions">
              <button
                type="button"
                className={progress.relationshipPath === "romance" ? "is-selected" : ""}
                onClick={() => chooseRelationshipPath("romance")}
              >
                Romance route
              </button>
              <button
                type="button"
                className={progress.relationshipPath === "friendship" ? "is-selected" : ""}
                onClick={() => chooseRelationshipPath("friendship")}
              >
                Friendship route
              </button>
            </div>
            <small>Saved route: {progress.relationshipPath === "undecided" ? "Not selected" : progress.relationshipPath}</small>
          </div>
        )}
      </article>

      <div className="p5r-guide-actions">
        <button type="button" className="p5r-complete-button" onClick={completeRank}>
          Mark Rank {activeRank} complete
        </button>
        <button type="button" className="p5r-reset-button" onClick={resetProgress}>
          Reset this Confidant
        </button>
      </div>

      <div className="p5r-reference-row">
        <div>
          <strong>Full answer reference</strong>
          <p>Open the specialist guide for the in-game conversation answers and rank-specific details.</p>
        </div>
        <a href={guide.source} target="_blank" rel="noreferrer">
          Open reference ↗
        </a>
      </div>
    </section>
  );
}

