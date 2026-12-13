import { useState } from "react";
import { P4G_SOCIAL_LINK_GUIDES } from "../../data/p4gSocialLinkGuideDB";
import "../../pages-css/P4GSocialLinkGuide.css";

const RANKS = Array.from({ length: 10 }, (_, index) => index + 1);

function AnswerGroups({ groups = [] }) {
  if (!groups.length) return null;

  return (
    <div className="p4g-choice-groups">
      {groups.map((item, groupIndex) => {
        const choices = item.choices || [];
        const scored = choices.filter((choice) => typeof choice.points === "number");
        const highest = scored.length
          ? Math.max(...scored.map((choice) => choice.points))
          : null;

        return (
          <section className="p4g-choice-group" key={`${item.prompt}-${groupIndex}`}>
            <div className="p4g-choice-group-heading">{item.prompt}</div>
            <ul className="p4g-choice-list">
              {choices.map((choice, choiceIndex) => {
                const isBest = highest !== null && choice.points === highest;
                return (
                  <li
                    className={`p4g-choice-option${isBest ? " is-best" : ""}`}
                    key={`${choice.text}-${choiceIndex}`}
                  >
                    <div className="p4g-choice-main">
                      <span className="p4g-choice-text">{choice.text}</span>
                      <span className="p4g-choice-meta">
                        {typeof choice.points === "number" && (
                          <span className="p4g-affinity">+{choice.points} affinity</span>
                        )}
                        {choice.route && <span className="p4g-route">{choice.route}</span>}
                        {choice.requirement && (
                          <span className="p4g-requirement">Requires {choice.requirement}</span>
                        )}
                        {isBest && <span className="p4g-best-tag">BEST</span>}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

const TYPE_LABELS = {
  conversation: "CONVERSATION ANSWERS",
  automatic: "STORY PROGRESSION",
  quest: "SHRINE REQUESTS",
  fusion: "PERSONA FUSION REQUESTS",
};

export default function P4GSocialLinkGuide({ socialLink }) {
  const guide = P4G_SOCIAL_LINK_GUIDES[socialLink?.id];
  const [activeRank, setActiveRank] = useState(1);

  if (!guide) return null;

  const rankData = guide.ranks?.[activeRank] || {};
  const hasAnswers = Array.isArray(rankData.groups) && rankData.groups.length > 0;
  const isSpecial = guide.type !== "conversation";

  return (
    <section className="p4g-social-guide" aria-label={`${guide.name} Social Link guide`}>
      <header className="p4g-guide-heading">
        <div>
          <span className="p4g-guide-kicker">PERSONA 4 GOLDEN · SOCIAL LINK GUIDE</span>
          <h2>{guide.name}</h2>
          <p className="p4g-guide-summary">
            {guide.arcana} Arcana · {TYPE_LABELS[guide.type] || "SOCIAL LINK"}
          </p>
        </div>
        <a className="p4g-source-link" href={guide.source} target="_blank" rel="noreferrer">
          Full walkthrough ↗
        </a>
      </header>

      <div className="p4g-guide-notice">
        <strong>How to use this guide</strong>
        <p>
          The listed affinity values assume you have a Persona matching this Social Link's Arcana.
          The source guide does not consistently give in-game option numbers, so answers are shown
          as concise recommendations without invented numbers. Best-scoring responses are highlighted.
        </p>
      </div>

      <div className="p4g-guide-details">
        <p><strong>Availability:</strong> {guide.availability}</p>
        <p><strong>How to start:</strong> {guide.unlock}</p>
        {guide.romance && <p><strong>Relationship route:</strong> {guide.romance}</p>}
        {guide.note && <p><strong>Special notes:</strong> {guide.note}</p>}
      </div>

      <div className="p4g-rank-selector">
        <div className="p4g-section-title">
          <h3>Choose a rank</h3>
          <span>View the rank-specific guide notes and answer choices</span>
        </div>
        <div className="p4g-rank-grid">
          {RANKS.map((rank) => (
            <button
              type="button"
              key={rank}
              className={`p4g-rank-button${activeRank === rank ? " is-active" : ""}`}
              onClick={() => setActiveRank(rank)}
              aria-pressed={activeRank === rank}
            >
              {rank}
            </button>
          ))}
        </div>
      </div>

      <article className="p4g-rank-panel">
        <div className="p4g-rank-panel-head">
          <div>
            <span className="p4g-guide-kicker">{activeRank === 1 ? "LINK INITIATION" : `RANK ${activeRank - 1} → ${activeRank}`}</span>
            <h3>{guide.name} · Rank {activeRank}</h3>
          </div>
          <span className="p4g-rank-type">{TYPE_LABELS[guide.type]}</span>
        </div>

        {rankData.note && <p className="p4g-rank-note">{rankData.note}</p>}
        {rankData.routeNote && <p className="p4g-route-note">{rankData.routeNote}</p>}
        <AnswerGroups groups={rankData.groups} />

        {!hasAnswers && (
          <div className="p4g-special-panel">
            <strong>
              {guide.type === "automatic"
                ? "No selectable hangout answers"
                : guide.type === "quest"
                  ? "Quest-based rank progression"
                  : guide.type === "fusion"
                    ? "Fusion request progression"
                    : "More rank details in the full walkthrough"}
            </strong>
            <p>
              {guide.type === "automatic"
                ? "This Social Link advances through story events. Follow the main story to receive this rank."
                : guide.type === "quest"
                  ? "Complete the Fox's current ema request, then return to the shrine to advance the link."
                  : guide.type === "fusion"
                    ? "Bring Margaret the requested Persona with the required skill. The source walkthrough contains the specific fusion solution for this rank."
                    : "This rank's full dialogue and any additional affinity-critical responses are in the linked walkthrough. The local guide does not guess missing choices."}
            </p>
            <a href={guide.source} target="_blank" rel="noreferrer">Open this rank's source walkthrough ↗</a>
          </div>
        )}
      </article>

      <p className="p4g-guide-footnote">
        Answer summaries are paraphrased from the linked walkthrough. Some route decisions,
        social-stat requirements, and optional scenes may affect progression beyond affinity points.
      </p>
    </section>
  );
}
