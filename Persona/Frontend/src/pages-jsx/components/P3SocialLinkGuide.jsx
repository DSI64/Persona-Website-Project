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
              <span className="p3-guide-answer-text">“{answer.text}”</span>
              <div className="p3-guide-answer-meta">
                {answer.option != null && (
                  <span className="p3-guide-option">Option {answer.option}</span>
                )}
                {answer.route && (
                  <span className="p3-guide-route">{answer.route}</span>
                )}
                {typeof answer.points === "number" && (
                  <span className="p3-guide-points">
                    +{answer.points} affinity
                  </span>
                )}
                {isBest && <span className="p3-guide-best">BEST</span>}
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

  return (
    <section
      className={`p3-guide-route-column ${isFEMC ? "is-femc" : "is-reload"}`}
      aria-label={`${isFEMC ? "Persona 3 Portable Female MC" : "Persona 3 Reload Male MC"} answer guide`}
    >
      <header className="p3-guide-route-header">
        <div>
          <span className="p3-guide-route-kicker">
            {isFEMC ? "PERSONA 3 PORTABLE" : "PERSONA 3 RELOAD"}
          </span>
          <h3>{isFEMC ? "Female MC · FEMC" : "Male MC"}</h3>
        </div>
      </header>

      <div className="p3-guide-roster-note">
        <strong>{isFEMC ? "FEMC route" : "Male MC route"}:</strong>{" "}
        {guide.unlock}
      </div>

      <article className="p3-guide-rank-panel">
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
              <section
                className="p3-guide-question"
                key={`${group.prompt}-${index}`}
              >
                <div className="p3-guide-question-title">
                  <span>Conversation choice {index + 1}</span>
                  <h5>{group.prompt}</h5>
                </div>
                <AnswerList answers={group.answers || []} />
              </section>
            ))}
          </div>
        ) : guide.noBonusRanks?.includes(selectedRank) ? (
          <div className="p3-guide-special-answer">
            <strong>No affinity-critical choice</strong>
            <p>
              This stage has no affinity-changing answer choices listed. You can
              choose any response without losing bonus points.
            </p>
          </div>
        ) : (
          <div className="p3-guide-special-answer">
            <strong>No verified answer listed</strong>
            <p>
              No affinity-earning response is listed for this rank in the local
              guide. Check the linked walkthrough for additional scene details;
              this panel does not guess at missing answers.
            </p>
          </div>
        )}
      </article>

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
        Open {isFEMC ? "FEMC" : "Reload"} answer guide ↗
      </a>
    </section>
  );
}

export default function P3SocialLinkGuide({ socialLink }) {
  const [selectedRank, setSelectedRank] = useState(1);
  const isFEMCExclusive = P3_FEMC_EXCLUSIVE_IDS.has(socialLink.id);

  // Old duplicate P3P profile IDs are normalized to their one canonical P3
  // character record, so existing bookmarks still show both routes together.
  const legacySharedEntry = Object.entries(P3_SHARED_FEMC_GUIDE_MAP).find(
    ([, femcGuideId]) => femcGuideId === socialLink.id,
  );
  const canonicalCharacterId = legacySharedEntry?.[0] || socialLink.id;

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

  return (
    <section
      className="p3-guide-wrap"
      aria-label={`${socialLink.name} Persona 3 Social Link answer guide`}
    >
      <div className="p3-guide-header">
        <div>
          <span className="p3-guide-eyebrow">
            PERSONA 3 · SOCIAL LINK ANSWER GUIDE
          </span>
          <h2>{socialLink.name}</h2>
        </div>
      </div>

      {isSharedCharacter && (
        <div className="p3-guide-shared-note">
          This character appears in both games. Select a rank once to compare
          the Male MC and FEMC answers side by side.
        </div>
      )}
      {isFEMCExclusive && (
        <div className="p3-guide-shared-note is-exclusive">
          This Social Link is exclusive to the Female Protagonist in Persona 3
          Portable. There is no matching Male MC / Reload route.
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

      <div className="p3-guide-rank-selector">
        <div className="p3-guide-section-heading">
          <h3>Choose a rank</h3>
          <span>The selected rank applies to both route columns.</span>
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
      </div>

      <div
        className={`p3-guide-route-grid${isSharedCharacter ? " is-shared" : " is-single"}`}
      >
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
    </section>
  );
}
