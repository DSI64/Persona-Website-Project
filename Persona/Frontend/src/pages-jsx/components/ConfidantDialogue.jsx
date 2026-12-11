import { useState } from "react";
import { P5R_CONFIDANT_GUIDES } from "../../data/p5rConfidantDB";
import {
  FUSION_REQUESTS,
  P5R_ANSWER_GUIDES,
  P5R_ANSWER_GUIDE_NOTES,
} from "../../data/p5rAnswerKeyDB";
import {
  P5R_BEST_ANSWER_TEXT,
  P5R_ANSWER_TEXT_NOTES,
} from "../../data/p5rAnswerTextDB";
import "../../pages-css/ConfidantDialogue.css";

const getRankLabel = (key) => {
  if (String(key) === "10A") return "Rank 10 — Friendship route";
  if (String(key) === "10R") return "Rank 10 — Romance route";
  if (String(key).endsWith("A")) return "Rank 9 — Friendship";
  if (String(key).endsWith("R")) return "Rank 9 — Romance";
  if (String(key).includes(".")) return `Additional scene after Rank ${String(key).split(".")[0]}`;
  return `Rank ${key}`;
};

function ChoiceList({ groups = [], phone = false }) {
  if (!groups.length) return null;

  return (
    <div className={phone ? "p5r-choice-groups is-phone" : "p5r-choice-groups"}>
      {groups.map((group, index) => {
        const choices = group?.choices || [];
        const scored = choices.filter((choice) => Number.isFinite(choice.points));
        const bestPoints = scored.length ? Math.max(...scored.map((choice) => choice.points)) : null;

        return (
          <section className="p5r-choice-group" key={`${phone ? "phone" : "scene"}-${index}`}>
            <div className="p5r-choice-group-heading">
              <span>{phone ? "Phone response" : `Conversation choice ${index + 1}`}</span>
              {phone && <span className="p5r-royal-tag">ROYAL</span>}
            </div>
            <ul className="p5r-choice-list">
              {choices.map((choice, choiceIndex) => {
                const isBest = choice.points !== null && choice.points !== undefined && choice.points === bestPoints;
                const routeLabel = choice.route === "romance"
                  ? "Romance route"
                  : choice.route === "friendship"
                    ? "Friendship route"
                    : null;

                return (
                  <li className={`p5r-choice-option ${isBest ? "is-best" : ""}`} key={`${choice.option}-${choiceIndex}`}>
                    <div className="p5r-choice-main">
                      <span className="p5r-choice-quote">“{choice.text}”</span>
                      <span className="p5r-choice-meta">
                        <span className="p5r-option-number">Option {choice.option}</span>
                        {choice.points !== null && choice.points !== undefined && (
                          <span className={isBest ? "p5r-affinity-score is-best" : "p5r-affinity-score"}>
                            +{choice.points} affinity
                          </span>
                        )}
                        {routeLabel && <span className="p5r-route-label">{routeLabel}</span>}
                        {choice.points === null && !routeLabel && <span className="p5r-any-choice">No score listed</span>}
                      </span>
                    </div>
                    {isBest && <span className="p5r-best-tag">BEST</span>}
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

function RankAnswerCard({ rankKey, textEntry, label, description }) {
  const conversationGroups = textEntry?.conversation || [];
  const phoneGroups = textEntry?.phone?.choices ? [textEntry.phone] : [];
  const hasContent = conversationGroups.length > 0 || phoneGroups.length > 0;

  return (
    <div className="p5r-rank-answer-card">
      <div className="p5r-rank-answer-heading">
        <div>
          <span className="p5r-guide-kicker">{label || getRankLabel(rankKey)}</span>
          {description && <p>{description}</p>}
        </div>
        <span className="p5r-answer-badge">ANSWER GUIDE</span>
      </div>

      {conversationGroups.length > 0 && (
        <>
          <h4>Conversation choices</h4>
          <ChoiceList groups={conversationGroups} />
        </>
      )}

      {phoneGroups.length > 0 && (
        <>
          <h4 className="p5r-phone-title">Royal phone follow-up</h4>
          <ChoiceList groups={phoneGroups} phone />
        </>
      )}

      {!hasContent && (
        <div className="p5r-special-answer-panel">
          <strong>No affinity-critical response to select</strong>
          <p>
            This stage does not have a listed answer that changes Confidant affinity. Follow the story
            requirement or choose the response you prefer.
          </p>
        </div>
      )}
    </div>
  );
}

function getRouteEntry(textGuide, routeKey) {
  const entry = textGuide?.[routeKey];
  if (!entry) return null;
  if (entry.conversation || entry.phone) return entry;
  if (routeKey.endsWith("A")) return entry.friendship || null;
  if (routeKey.endsWith("R")) return entry.romance || null;
  return null;
}

export default function ConfidantDialogue({ socialLink }) {
  const socialLinkId = socialLink?.id;
  const answerGuide = P5R_ANSWER_GUIDES[socialLinkId];
  const characterGuide = P5R_CONFIDANT_GUIDES[socialLinkId];
  const answerText = P5R_BEST_ANSWER_TEXT[socialLinkId] || {};
  const [activeRank, setActiveRank] = useState(1);

  if (!answerGuide) return null;

  const theme = characterGuide?.ranks?.find((item) => Number(item.rank) === activeRank)?.theme;
  const rankKey = String(activeRank);
  const activeData = answerGuide.ranks[rankKey];
  const activeText = getRouteEntry(answerText, rankKey);

  const nineFriendship = getRouteEntry(answerText, "9A");
  const nineRomance = getRouteEntry(answerText, "9R");
  const tenFriendship = getRouteEntry(answerText, "10A");
  const tenRomance = getRouteEntry(answerText, "10R");

  const isRankNineSplit = activeRank === 9 && (nineFriendship || nineRomance);
  const isRankTenSplit = activeRank === 10 && (tenFriendship || tenRomance);
  const progressionLabel = {
    automatic: "Automatic story progression",
    fusion: "Velvet Room fusion requests",
    mementos: "Mementos request progression",
    "no-points": "Dialogue has no affinity effect",
    conversation: "Conversation answer guide",
  }[answerGuide.type] || "Conversation answer guide";

  return (
    <section className="p5r-confidant-guide" aria-label={`${answerGuide.name} answer guide`}>
      <div className="p5r-guide-heading">
        <div>
          <span className="p5r-guide-kicker">PERSONA 5 ROYAL · CONFIDANT ANSWER GUIDE</span>
          <h2>{answerGuide.name}</h2>
          <p className="p5r-guide-summary">{answerGuide.arcana} Arcana · {progressionLabel}</p>
        </div>
        <a className="p5r-full-guide-link" href={answerGuide.source} target="_blank" rel="noreferrer">
          Detailed source ↗
        </a>
      </div>

      <div className="p5r-answer-key-notice">
        <strong>How to use this guide</strong>
        <p>
          Each answer is written as a concise paraphrase of the in-game response. The number beside it
          is the exact option position to select. Green-highlighted answers give the highest affinity
          for that question. Royal phone-call answers are shown separately.
        </p>
      </div>

      <div className="p5r-rank-selector">
        <div className="p5r-section-title">
          <h3>Choose a rank</h3>
          <span>View the recommended responses for each rank</span>
        </div>
        <div className="p5r-rank-grid">
          {Array.from({ length: 10 }, (_, index) => index + 1).map((rank) => (
            <button
              type="button"
              key={rank}
              className={`p5r-rank-button ${activeRank === rank ? "is-active" : ""}`}
              onClick={() => setActiveRank(rank)}
              aria-pressed={activeRank === rank}
            >
              {rank}
            </button>
          ))}
        </div>
      </div>

      <article className="p5r-rank-panel">
        <div className="p5r-rank-panel-head">
          <div>
            <span className="p5r-guide-kicker">{getRankLabel(rankKey)}</span>
            <h3>{theme || (activeRank === 10 ? "Maximum Confidant Rank" : "Confidant story progression")}</h3>
          </div>
          <span className="p5r-rank-type">{answerGuide.type === "conversation" ? "ANSWER GUIDE" : progressionLabel.toUpperCase()}</span>
        </div>

        {answerGuide.note && <p className="p5r-rank-prompt">{answerGuide.note}</p>}

        {answerGuide.type === "automatic" && (
          <div className="p5r-special-answer-panel">
            <strong>No selectable answer route</strong>
            <p>This Confidant advances automatically through story events. Follow the main story to reach the next rank.</p>
          </div>
        )}

        {answerGuide.type === "fusion" && (
          <div className="p5r-special-answer-panel">
            <strong>Velvet Room fusion request — rank {activeRank}</strong>
            <p>Bring the requested Persona with the specified skill. These requests replace normal hangout dialogue.</p>
            <div className="p5r-fusion-request">
              <span>Required Persona</span>
              <strong>{FUSION_REQUESTS[activeRank - 1]?.persona}</strong>
              <span>Required skill</span>
              <strong>{FUSION_REQUESTS[activeRank - 1]?.skill}</strong>
            </div>
          </div>
        )}

        {answerGuide.type === "no-points" && (
          <div className="p5r-special-answer-panel">
            <strong>Choose whichever response you prefer</strong>
            <p>This stage has no affinity-critical answer. Follow the availability and story requirements in the character guide.</p>
          </div>
        )}

        {answerGuide.type === "conversation" && isRankNineSplit && (
          <div className="p5r-romance-route-grid">
            {nineFriendship && (
              <RankAnswerCard
                rankKey="9A"
                textEntry={nineFriendship}
                label="Rank 9 — Friendship route"
                description="Follow these choices to keep the relationship platonic."
              />
            )}
            {nineRomance && (
              <RankAnswerCard
                rankKey="9R"
                textEntry={nineRomance}
                label="Rank 9 — Romance route"
                description="Follow these choices to pursue the romantic relationship."
              />
            )}
          </div>
        )}

        {answerGuide.type === "conversation" && isRankTenSplit && (
          <div className="p5r-romance-route-grid">
            {tenFriendship && <RankAnswerCard rankKey="10A" textEntry={tenFriendship} label="Rank 10 — Friendship route" />}
            {tenRomance && <RankAnswerCard rankKey="10R" textEntry={tenRomance} label="Rank 10 — Romance route" />}
          </div>
        )}

        {answerGuide.type === "conversation" && !isRankNineSplit && !isRankTenSplit && (activeText || activeData) && (
          <RankAnswerCard rankKey={rankKey} textEntry={activeText} />
        )}

        {answerGuide.type === "conversation" && !isRankNineSplit && !isRankTenSplit && !activeText && !activeData && (
          <div className="p5r-special-answer-panel">
            <strong>
              {socialLinkId === "p5-akechi" && activeRank >= 9
                ? "Story-triggered progression"
                : activeRank === 10
                  ? "Maximum Confidant rank"
                  : activeRank === 1
                    ? "Opening story stage"
                    : "No affinity-critical response to select"}
            </strong>
            <p>
              {socialLinkId === "p5-akechi" && activeRank >= 9
                ? "Akechi's final ranks advance through story events. Preserve the promise after the Cruiser Palace and choose to stop Maruki during the February 2 event to keep the intended Royal route."
                : activeRank === 10
                  ? "There is no further affinity rank to earn. Any remaining story responses can be selected freely."
                  : activeRank === 1
                    ? "This introduction does not have an affinity-critical answer. The guide begins with the first relevant Confidant conversation."
                    : "This stage does not have a listed answer that changes Confidant affinity. Continue the story or choose the response you prefer."}
            </p>
          </div>
        )}
      </article>

      <div className="p5r-guide-footnotes">
        <p><strong>Affinity points:</strong> {P5R_ANSWER_TEXT_NOTES.points}</p>
        <p><strong>Matching Persona:</strong> {P5R_ANSWER_GUIDE_NOTES.matchingArcana}</p>
        <p><strong>Wording:</strong> {P5R_ANSWER_TEXT_NOTES.wording}</p>
        <p><strong>Coverage:</strong> {P5R_ANSWER_TEXT_NOTES.coverage}</p>
        <p><strong>Phone calls:</strong> {P5R_ANSWER_TEXT_NOTES.phone}</p>
      </div>
    </section>
  );
}
