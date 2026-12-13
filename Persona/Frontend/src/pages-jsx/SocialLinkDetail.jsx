import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiFetch } from "../api/api";
import { P5R_LOCAL_ROSTER } from "../data/p5rLocalRoster";
import ConfidantDialogue from "./components/ConfidantDialogue";
import P3SocialLinkGuide from "./components/P3SocialLinkGuide";
import P4GSocialLinkGuide from "./components/P4GSocialLinkGuide";
import { P3_SHARED_RELOAD_IDS } from "../data/p3RouteMap";
import "../pages-css/SocialLinkDetail.css";

export default function SocialLinkDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [socialLink, setSocialLink] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadSocialLink() {
      try {
        setLoading(true);
        setError("");
        const data = await apiFetch(`/api/social-links/${encodeURIComponent(id)}`);
        const localFallback = P5R_LOCAL_ROSTER.find((link) => link.id === id);
        const resolved = data || localFallback || null;
        if (!cancelled) {
          setSocialLink(resolved);
          if (!resolved) setError("Social link could not be found.");
        }
      } catch (err) {
        const localFallback = P5R_LOCAL_ROSTER.find((link) => link.id === id);
        if (!cancelled) {
          setSocialLink(localFallback || null);
          setError(localFallback ? "" : err.message || "Social link could not be loaded.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadSocialLink();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="not-found-page">
        <h2>Loading social link...</h2>
      </div>
    );
  }

  if (!socialLink) {
    return (
      <div className="not-found-page">
        <h2>Social Link not found!</h2>
        {error && <p>{error}</p>}
        <button onClick={() => navigate("/social-links")}>Back to Roster</button>
      </div>
    );
  }

  const isP5R = socialLink.game === "P5" || socialLink.game === "P5R";
  const isP3 = socialLink.game === "P3" || socialLink.game === "P3P";
  const isP4G = socialLink.game === "P4G";
  const isSharedP3Character = P3_SHARED_RELOAD_IDS.has(socialLink.id);
  const gameLabel = isP3
    ? isSharedP3Character
      ? "Persona 3 Reload (Male MC) + Persona 3 Portable (FEMC)"
      : socialLink.game === "P3P"
        ? "Persona 3 Portable (FEMC exclusive)"
        : "Persona 3 Reload (Male MC)"
    : isP5R
      ? "Persona 5 Royal"
      : isP4G
        ? "Persona 4 Golden"
        : socialLink.game;

  return (
    <div className="detail-page" data-game={socialLink.game}>
      <div className="detail-nav-bar">
        <button className="back-btn" onClick={() => navigate("/social-links")}>
          ← Back to Roster
        </button>
      </div>
      <div className="detail-container">
        <div className="detail-left-column">
          <div className="detail-image-box">
            {socialLink.image?.includes("/") || socialLink.image?.includes(".") ? (
              <img src={socialLink.image} alt={socialLink.name} />
            ) : (
              <span>{socialLink.image || socialLink.name}</span>
            )}
          </div>
        </div>
        <div className="detail-right-column">
          <div className="ranks-header-wrap">
            <span className="detail-arcana-tag">{socialLink.arcana} Arcana</span>
            <h1 className="detail-name">{socialLink.name}</h1>
            <p className="detail-subtitle">{socialLink.title}</p>
          </div>
          <div className="detail-bio-box">
            <ul className="detail-meta-list">
              <li><strong>Game:</strong> {gameLabel}</li>
              <li><strong>Availability:</strong> {socialLink.availability}</li>
              <li><strong>Requirements:</strong> {socialLink.requirements}</li>
            </ul>
            <hr className="detail-divider" />
            <div className="detail-bio-block">
              <h3>Biography</h3>
              <p>{socialLink.bio}</p>
            </div>
          </div>
        </div>
      </div>
      {isP3 && <P3SocialLinkGuide socialLink={socialLink} />}
      {isP4G && <P4GSocialLinkGuide socialLink={socialLink} />}
      {isP5R && <ConfidantDialogue socialLink={socialLink} />}
    </div>
  );
}
