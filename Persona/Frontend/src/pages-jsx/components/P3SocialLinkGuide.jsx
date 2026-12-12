import { useEffect, useState } from "react";
import {
  P3_FEMC_EXCLUSIVE_IDS,
  P3_SOCIAL_LINK_GUIDES,
} from "../../data/p3SocialLinkGuideDB";
import { P3_SHARED_FEMC_GUIDE_MAP } from "../../data/p3RouteMap";
import "../../pages-css/P3SocialLinkGuide.css";

const RANKS = Array.from({ length: 10 }, (_, index) => index + 1);

function AnswerList({ answers = [] }) {
  if (!answers.length) return null;

  const scoredAnswers = answers.filter(
    (answer) => typeof answer.points === "number",
  );
  const highestPoints = scoredAnswers.length
    ? Math.max(...scoredAnswers.map((answer) => answer.points))
    : null;

  return (
    <ul className="p3-guide-answer-list">
      {answers.map((answer, index) => {
        const isBest =
          highestPoints !== null && answer.points === highestPoints;

        return (
          <li
            className={`p3-guide-answer${isBest ? " is-best" : ""}`}
            key={`${answer.text}-${index}`}
          >
            <div className="p3-guide-answer-main">
              <span className="p3-guide-answer-text">{answer.text}</span>
              <div className="p3-guide-answer-meta">
                {answer.route && (
                  <span className="p3-guide-route">{answer.route}</span>
                )}
                {typeof answer.points === "number" && (
                  <span className="p3-guide-points">
                    +{answer.points} affinity
                  </span>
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

function RouteGuideColumn({ guide, routeKind, selectedRank }) {
  if (!guide) return null;

  const isFEMC = routeKind === "femc";
  const rankGroups = guide.ranks?.[selectedRank] || [];
  const hasRankAnswers = rankGroups.some(
    (group) => Array.isArray(group.answers) && group.answers.length > 0,
  );
  const routeTitle = isFEMC
    ? "Persona 3 Portable"
    : "Persona 3 Reload";
  const protagonistLabel = isFEMC ? "Female MC · FEMC" : "Male MC";

  return (
    <section
      className={`p3-guide-route-column ${isFEMC ? "is-femc" : "is-reload"}`}
      aria-label={`${routeTitle} ${protagonistLabel} answer guide`}
    >
      <header className="p3-guide-route-header">
        <div>
          <p className="p3-guide-route-kicker">{routeTitle}</p>
          <h3>{protagonistLabel}</h3>
        </div>
        <span className="p3-guide-version-tag">
          {isFEMC ? "FEMC ROUTE" : "RELOAD ROUTE"}
        </span>
      </header>

      <div className="p3-guide-roster-note">
        <strong>{isFEMC ? "FEMC route:" : "Male protagonist route:"}</strong>{" "}
        {guide.unlock}
      </div>

      <div className="p3-guide-rank-panel">
        <div className="p3-guide-rank-panel-head">
          <h4>
            {selectedRank === 1
              ? "Rank 1 · Link initiation"
              : `Rank ${selectedRank - 1} → ${selectedRank}`}
          </h4>
          {selectedRank === 1 && (
            <span className="p3-guide-rank-tag">START / UNLOCK</span>
          )}
        </div>

        {selectedRank === 1 ? (
          <p className="p3-guide-empty">{guide.unlock}</p>
        ) : hasRankAnswers ? (
          <div className="p3-guide-groups">
            {rankGroups.map((group, index) => (
              <article
                className="p3-guide-question"
                key={`${group.prompt}-${index}`}
              >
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
            This stage has no affinity-changing answer choices listed. You can
            choose any response without losing bonus points.
          </p>
        ) : (
          <p className="p3-guide-empty">
            No affinity-earning response is listed for this rank in the local
            guide. Use the linked walkthrough for any additional scene details;
            this panel does not guess at missing answers.
          </p>
        )}
      </div>

      {guide.special?.length > 0 && (
        <div className="p3-guide-special">
          <h4>Special progression notes</h4>
          <ul>
            {guide.special.map((note, index) => (
              <li key={`${note}-${index}`}>{note}</li>
            ))}
          </ul>
        </div>
      )}

      {guide.phoneCalls?.length > 0 && (
        <div className="p3-guide-phone-section">
          <div className="p3-guide-section-heading">
            <h4>Phone calls / follow-ups</h4>
            <span>Separate from rank-up conversations</span>
          </div>
          <div className="p3-guide-phone-list">
            {guide.phoneCalls.map((call, index) => (
              <article
                className="p3-guide-phone-card"
                key={`${call.date}-${index}`}
              >
                <span className="p3-guide-phone-date">{call.date}</span>
                <h5>{call.cue}</h5>
                <AnswerList answers={call.answers || []} />
              </article>
            ))}
          </div>
        </div>
      )}

      <a
        className="p3-guide-source-link"
        href={guide.source}
        target="_blank"
        rel="noreferrer"
      >
        Open detailed {isFEMC ? "FEMC" : "Reload"} answer guide ↗
      </a>
    </section>
  );
}

export default function P3SocialLinkGuide({ socialLink }) {
  const [selectedRank, setSelectedRank] = useState(1);
  const isFEMCExclusive = P3_FEMC_EXCLUSIVE_IDS.has(socialLink.id);

  // Normalize any old duplicated p3p-* shared profile URL back to its one
  // canonical p3-* roster record. This keeps old bookmarks working after the
  // duplicate records are removed from the database.
  const legacySharedEntry = Object.entries(P3_SHARED_FEMC_GUIDE_MAP).find(
    ([, femcGuideId]) => femcGuideId === socialLink.id,
  );
  const canonicalCharacterId = legacySharedEntry?.[0] || socialLink.id;

  // Shared characters use their one existing roster record and show both
  // protagonist routes side by side. FEMC-exclusive characters show one panel.
  const reloadGuide = isFEMCExclusive
    ? null
    : P3_SOCIAL_LINK_GUIDES[canonicalCharacterId] || null;
  const femcGuideId = isFEMCExclusive
    ? socialLink.id
    : P3_SHARED_FEMC_GUIDE_MAP[canonicalCharacterId] ||
      (legacySharedEntry ? socialLink.id : null);
  const femcGuide = femcGuideId
    ? P3_SOCIAL_LINK_GUIDES[femcGuideId] || null
    : null;

  useEffect(() => {
    setSelectedRank(1);
  }, [socialLink.id]);

  if (!reloadGuide && !femcGuide) return null;

  const isSharedCharacter = Boolean(reloadGuide && femcGuide);
  const headingLabel = isSharedCharacter
    ? "SHARED CHARACTER · TWO PROTAGONIST ROUTES"
    : isFEMCExclusive
      ? "FEMC EXCLUSIVE SOCIAL LINK"
      : "PERSONA 3 RELOAD · MALE MC";

  return (
    <section
      className="p3-guide-wrap"
      aria-label={`${socialLink.name} Persona 3 Social Link answer guide`}
    >
      <div className="p3-guide-header">
        <div>
          <p className="p3-guide-eyebrow">PERSONA 3 · SOCIAL LINK ANSWER GUIDE</p>
          <h2>{socialLink.name}</h2>
          <p className="p3-guide-subtitle">
            {socialLink.arcana} Arcana <span>·</span> {headingLabel}
          </p>
        </div>
        <span className="p3-guide-main-tag">
          {isSharedCharacter ? "RELOAD + FEMC" : isFEMCExclusive ? "FEMC" : "RELOAD"}
        </span>
      </div>

      {isSharedCharacter && (
        <div className="p3-guide-shared-note">
          This character appears in both routes. The character is listed once;
          use the two columns below to compare the Male MC / Reload answers
          with the Female MC / Portable answers.
        </div>
      )}
      {isFEMCExclusive && (
        <div className="p3-guide-shared-note is-exclusive">
          This Social Link is exclusive to the Female Protagonist in Persona 3
          Portable. There is no matching Male MC / Reload route for this character.
        </div>
      )}

      <div className="p3-guide-note-grid">
        <div className="p3-guide-note">
          <strong>Affinity tip</strong>
          <p>
            Carry a Persona matching this Social Link&apos;s Arcana when spending
            time together to receive the matching-Arcana bonus.
          </p>
        </div>
        <div className="p3-guide-note">
          <strong>How to read these answers</strong>
          <p>
            Response descriptions are paraphrased. Listed affinity values
            include the matching-Arcana bonus where the source guide provides
            it. Each route has its own answer list.
          </p>
        </div>
      </div>

      <div className="p3-guide-rank-heading">
        <h3>Choose a rank</h3>
        <span>The same rank is selected for both route columns.</span>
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

      <div className={`p3-guide-route-grid${isSharedCharacter ? " is-shared" : " is-single"}`}>
        {reloadGuide && (
          <RouteGuideColumn
            guide={reloadGuide}
            routeKind="reload"
            selectedRank={selectedRank}
          />
        )}
        {femcGuide && (
          <RouteGuideColumn
            guide={femcGuide}
            routeKind="femc"
            selectedRank={selectedRank}
          />
        )}
      </div>

      <div className="p3-guide-footnote">
        <strong>Note:</strong> Rank panels show the answers recorded for that
        route. Phone calls and special progression requirements are kept inside
        their matching route column so the two versions never get mixed up.
      </div>
    </section>
  );
}
