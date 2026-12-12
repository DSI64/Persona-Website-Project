import { useEffect, useMemo, useState } from "react";
import {
  P3_FEMC_EXCLUSIVE_IDS,
  P3_SHARED_FEMC_IDS,
  P3_SOCIAL_LINK_GUIDES,
} from "../../data/p3SocialLinkGuideDB";
import "../../pages-css/P3SocialLinkGuide.css";

const RANKS = Array.from({ length: 10 }, (_, index) => index + 1);

function getRouteLabel(socialLink, guide) {
  if (socialLink.game === "P3") return "Persona 3 Reload · Male MC";
  if (P3_FEMC_EXCLUSIVE_IDS.has(socialLink.id)) return "Persona 3 Portable · FEMC exclusive";
  if (P3_SHARED_FEMC_IDS.has(socialLink.id)) return "Persona 3 Portable · FEMC version of shared link";
  return guide?.route || "Persona 3 Portable · Female MC";
}

function AnswerList({ answers }) {
  const numeric = answers.filter((answer) => typeof answer.points === "number");
  const highest = numeric.length ? Math.max(...numeric.map((answer) => answer.points)) : null;

  return (
    <ul className="p3-guide-answer-list">
      {answers.map((answer, index) => {
        const isBest = highest !== null && answer.points === highest;
        return (
          <li className={`p3-guide-answer${isBest ? " is-best" : ""}`} key={`${answer.text}-${index}`}>
            <div className="p3-guide-answer-main">
              <span className="p3-guide-answer-text">{answer.text}</span>
              <div className="p3-guide-answer-meta">
                {answer.route && <span className="p3-guide-route">{answer.route}</span>}
                {typeof answer.points === "number" && (
                  <span className="p3-guide-points">+{answer.points} affinity</span>
                )}
                {isBest && <span className="p3-guide-best">Best response</span>}
                {answer.points == null && !answer.route && (
                  <span className="p3-guide-no-points">Progression choice</span>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function P3SocialLinkGuide({ socialLink }) {
  const guide = P3_SOCIAL_LINK_GUIDES[socialLink.id];
  const [selectedRank, setSelectedRank] = useState(2);

  useEffect(() => setSelectedRank(2), [socialLink.id]);

  const routeLabel = getRouteLabel(socialLink, guide);
  const rankGroups = useMemo(() => guide?.ranks?.[selectedRank] || [], [guide, selectedRank]);
  const isFEMCExclusive = P3_FEMC_EXCLUSIVE_IDS.has(socialLink.id);
  const isFEMCShared = P3_SHARED_FEMC_IDS.has(socialLink.id);

  if (!guide) {
    return (
      <section className="p3-guide-wrap">
        <div className="p3-guide-header">
          <div>
            <p className="p3-guide-eyebrow">SOCIAL LINK ANSWER GUIDE</p>
            <h2>Persona 3 Social Link Guide</h2>
          </div>
        </div>
        <p className="p3-guide-notice">A guide entry has not been added for this record yet.</p>
      </section>
    );
  }

  return (
    <section className="p3-guide-wrap" aria-label={`${socialLink.name} Social Link answer guide`}>
      <div className="p3-guide-header">
        <div>
          <p className="p3-guide-eyebrow">SOCIAL LINK ANSWER GUIDE</p>
          <h2>{socialLink.name}</h2>
          <p className="p3-guide-subtitle">{routeLabel} <span>·</span> {guide.arcana} Arcana</p>
        </div>
        <span className={`p3-guide-version-tag ${socialLink.game === "P3P" ? "femc" : "reload"}`}>
          {socialLink.game === "P3P" ? "FEMC" : "RELOAD"}
        </span>
      </div>

      <div className="p3-guide-roster-note">
        {isFEMCExclusive ? (
          <strong>FEMC EXCLUSIVE:</strong>
        ) : isFEMCShared ? (
          <strong>SHARED CHARACTER · FEMC ROUTE:</strong>
        ) : (
          <strong>MALE PROTAGONIST ROUTE:</strong>
        )}{" "}
        {guide.unlock}
      </div>

      <div className="p3-guide-note-grid">
        <div className="p3-guide-note">
          <strong>Affinity tip</strong>
          <p>Carry a Persona matching this Social Link's Arcana when spending time together to receive the Arcana bonus.</p>
        </div>
        <div className="p3-guide-note">
          <strong>How to read these answers</strong>
          <p>Response descriptions are paraphrased. Listed affinity values include the matching-Arcana bonus where the source guide provides it.</p>
        </div>
      </div>

      <div className="p3-guide-option-warning">
        The linked walkthroughs identify affinity-earning responses, but do not consistently number every in-game menu option (including neutral options). This guide therefore does not invent Option 1/2/3 labels. Use the response wording to match the choice on screen.
      </div>

      <div className="p3-guide-rank-heading">
        <h3>Rank conversations</h3>
        <span>Select the rank-up scene you are viewing.</span>
      </div>
      <div className="p3-guide-rank-tabs" role="tablist" aria-label="Social Link ranks">
        {RANKS.map((rank) => (
          <button
            key={rank}
            type="button"
            role="tab"
            aria-selected={selectedRank === rank}
            className={selectedRank === rank ? "active" : ""}
            onClick={() => setSelectedRank(rank)}
          >
            {rank}
          </button>
        ))}
      </div>

      <div className="p3-guide-rank-panel" role="tabpanel">
        <div className="p3-guide-rank-panel-head">
          <h4>{selectedRank === 1 ? "Rank 1 · Link initiation" : `Rank ${selectedRank - 1} → ${selectedRank}`}</h4>
          {selectedRank === 1 && <span className="p3-guide-rank-tag">Start / unlock</span>}
        </div>
        {selectedRank === 1 ? (
          <p className="p3-guide-empty">{guide.unlock}</p>
        ) : rankGroups.length ? (
          <div className="p3-guide-groups">
            {rankGroups.map((group, index) => (
              <article className="p3-guide-question" key={`${group.prompt}-${index}`}>
                <div className="p3-guide-question-title">
                  <span>Conversation cue {index + 1}</span>
                  <h5>{group.prompt}</h5>
                </div>
                <AnswerList answers={group.answers || []} />
              </article>
            ))}
          </div>
        ) : guide.noBonusRanks?.includes(selectedRank) ? (
          <p className="p3-guide-empty">
            The walkthrough confirms that this scene has no affinity-changing answer choices. You can select any response without losing bonus points.
          </p>
        ) : (
          <p className="p3-guide-empty">
            No answer with a verified affinity value is transcribed for this rank in the local guide yet. Check the linked walkthrough for this scene; this panel does not guess at missing choices.
          </p>
        )}
      </div>

      {guide.special?.length > 0 && (
        <div className="p3-guide-special">
          <h3>Special progression notes</h3>
          <ul>{guide.special.map((note, index) => <li key={index}>{note}</li>)}</ul>
        </div>
      )}

      {guide.phoneCalls?.length > 0 && (
        <div className="p3-guide-phone-section">
          <div className="p3-guide-rank-heading">
            <h3>Phone calls / follow-ups</h3>
            <span>Separate from rank-up conversations</span>
          </div>
          <div className="p3-guide-phone-list">
            {guide.phoneCalls.map((call, index) => (
              <article className="p3-guide-phone-card" key={`${call.date}-${index}`}>
                <div className="p3-guide-phone-date">{call.date}</div>
                <h4>{call.cue}</h4>
                <AnswerList answers={call.answers || []} />
              </article>
            ))}
          </div>
        </div>
      )}

      <div className="p3-guide-source-row">
        <span>Consult the complete walkthrough for full scene context and any unlisted neutral responses.</span>
        <a href={guide.source} target="_blank" rel="noreferrer">Open detailed answer guide ↗</a>
      </div>
    </section>
  );
}
