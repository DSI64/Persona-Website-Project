import { useState } from "react";
import { P5R_CONFIDANT_GUIDES } from "../../data/p5rConfidantDB";
import {
  FUSION_REQUESTS,
  P5R_ANSWER_GUIDES,
  P5R_ANSWER_GUIDE_NOTES,
} from "../../data/p5rAnswerKeyDB";
import "../../pages-css/ConfidantDialogue.css";

const getRankLabel = (key) => {
  if (String(key).endsWith("A")) return "Rank 9 — Friendship";
  if (String(key).endsWith("R")) return "Rank 9 — Romance";
  if (String(key).includes(".")) return `Extra scene after Rank ${String(key).split(".")[0]}`;
  return `Rank ${key}`;
};

function AnswerSequence({ sequence, phone = false }) {
  if (!sequence) return null;

  const prompts = sequence.prompts || [];
  return (
    <div className={phone ? "p5r-answer-sequence p5r-phone-sequence" : "p5r-answer-sequence"}>
      {!phone && prompts.length > 0 && (
        <ol className="p5r-prompt-answer-list">
          {prompts.map((prompt) => (
            <li key={prompt.prompt}>
              <span className="p5r-prompt-label">Conversation prompt {prompt.prompt}</span>
              {prompt.anyOptionWorks ? (
                <strong className="p5r-any-answer">Any option works</strong>
              ) : (
                <strong className="p5r-best-answer">Choose option {prompt.recommendedOption}</strong>
              )}
            </li>
          ))}
        </ol>
      )}
      {phone && sequence.phoneOption && (
        <div className="p5r-phone-answer">
          <span>Royal phone follow-up</span>
          <strong>Choose option {sequence.phoneOption}</strong>
        </div>
      )}
    </div>
  );
}

function RankAnswerCard({ rankKey, sequence, label, description }) {
  return (
    <div className="p5r-rank-answer-card">
      <div className="p5r-rank-answer-heading">
        <div>
          <span className="p5r-guide-kicker">{label || getRankLabel(rankKey)}</span>
          {description && <p>{description}</p>}
        </div>
        <span className="p5r-answer-badge">ANSWER KEY</span>
      </div>
      {sequence?.prompts?.length ? (
        <>
          <h4>Conversation answers</h4>
          <AnswerSequence sequence={sequence} />
        </>
      ) : (
        <p className="p5r-no-answer-text">There are no affinity-critical conversation answers for this stage. Any response is fine, or the stage progresses through the story.</p>
      )}
      {sequence?.phoneOption ? (
        <>
          <h4 className="p5r-phone-title">Royal phone call</h4>
          <AnswerSequence sequence={sequence} phone />
        </>
      ) : null}
    </div>
  );
}

export default function ConfidantDialogue({ socialLink }) {
  const answerGuide = P5R_ANSWER_GUIDES[socialLink?.id];
  const characterGuide = P5R_CONFIDANT_GUIDES[socialLink?.id];
  const [activeRank, setActiveRank] = useState(1);

  if (!answerGuide) return null;

  const theme = characterGuide?.ranks?.find((item) => item.rank === activeRank)?.theme;
  const rankKey = String(activeRank);
  const activeData = answerGuide.ranks[rankKey];
  const friendshipData = answerGuide.ranks["9A"];
  const romanceData = answerGuide.ranks["9R"];
  const extraScene = answerGuide.ranks[`${activeRank}.5`];

  const isRankNine = activeRank === 9 && (friendshipData || romanceData);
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
          Full source guide ↗
        </a>
      </div>

      <div className="p5r-answer-key-notice">
        <strong>How to use this answer key</strong>
        <p>
          Each prompt is numbered in the order it appears in the game. Select the listed option number
          in that conversation. “Any option works” means the answer does not affect affinity. Phone
          answers are shown separately because they are Royal-exclusive.
        </p>
      </div>

      <div className="p5r-rank-selector">
        <div className="p5r-section-title">
          <h3>Choose a rank</h3>
          <span>View the recommended answers for each rank</span>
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
          <span className="p5r-rank-type">{answerGuide.type === "conversation" ? "ANSWER KEY" : progressionLabel.toUpperCase()}</span>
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

        {answerGuide.type === "mementos" && (
          <div className="p5r-special-answer-panel">
            <strong>Progression is tied to Mementos Requests</strong>
            <p>Mishima's rank availability is gated by completing enough requests. Dialogue response selection does not determine his rank-up route.</p>
          </div>
        )}

        {answerGuide.type === "no-points" && (
          <div className="p5r-special-answer-panel">
            <strong>Choose whichever response you prefer</strong>
            <p>Yoshida's dialogue options do not affect affinity. Attend his speeches and complete the Confidant before the November cutoff.</p>
          </div>
        )}

        {answerGuide.type === "conversation" && activeRank === 1 && !answerGuide.intro && (
          <div className="p5r-special-answer-panel">
            <strong>Initial meeting / rank introduction</strong>
            <p>The quick answer route begins at Rank 2 for this Confidant. Check the linked character guide for any affinity-relevant opening scene choices.</p>
          </div>
        )}

        {answerGuide.type === "conversation" && answerGuide.intro && activeRank === 1 && (
          <div className="p5r-special-answer-panel">
            <strong>Opening conversation</strong>
            <p>{answerGuide.intro}</p>
          </div>
        )}

        {answerGuide.type === "conversation" && !isRankNine && activeData && (
          <RankAnswerCard rankKey={rankKey} sequence={activeData} />
        )}

        {answerGuide.type === "conversation" && isRankNine && (
          <div className="p5r-romance-route-grid">
            <RankAnswerCard rankKey="9A" label="Rank 9 — Friendship route" sequence={friendshipData} description="Use this sequence to keep the relationship platonic." />
            <RankAnswerCard rankKey="9R" label="Rank 9 — Romance route" sequence={romanceData} description="Use this sequence to pursue the romantic relationship." />
          </div>
        )}

        {answerGuide.type === "conversation" && activeRank !== 1 && activeRank !== 9 && activeRank !== 10 && !activeData && (
          <div className="p5r-special-answer-panel">
            <strong>No selectable answer route for this rank</strong>
            <p>This stage is story-driven or has no affinity-critical choices in the answer route.</p>
          </div>
        )}

        {extraScene && (
          <RankAnswerCard
            rankKey={`${activeRank}.5`}
            label={`Additional scene after Rank ${activeRank}`}
            sequence={extraScene}
          />
        )}

        {activeRank === 10 && (
          <div className="p5r-special-answer-panel">
            <strong>Maximum rank</strong>
            <p>Rank 10 completes this Confidant's standard cooperation route. Any final choices that do not affect affinity can be answered freely.</p>
          </div>
        )}
      </article>

      <div className="p5r-guide-footnotes">
        <p><strong>Matching Persona:</strong> Carry one Persona of the same Arcana when spending time with the Confidant to receive the affinity bonus.</p>
        <p><strong>Important:</strong> The option numbers are the positions in the original game menu. This page uses concise labels rather than reproducing the game's copyrighted dialogue verbatim.</p>
        <p><strong>Source:</strong> The complete answer-position route is cross-checked against the updated Royal walkthrough; open the character-specific source for detailed scene wording and additional notes.</p>
      </div>
    </section>
  );
}
