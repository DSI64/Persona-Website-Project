import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api/api";
import { P5R_LOCAL_ROSTER } from "../data/p5rLocalRoster";
import { P3_FEMC_EXCLUSIVE_IDS } from "../data/p3SocialLinkGuideDB";
import {
  P3_DUPLICATE_FEMC_PROFILE_IDS,
  P3_SHARED_RELOAD_IDS,
} from "../data/p3RouteMap";
import "../pages-css/SocialLinks.css";
import "../pages-css/SocialLinksFemcBadges.css";

export default function SocialLinks() {
  const [socialLinks, setSocialLinks] = useState([]);
  const [filterGame, setFilterGame] = useState("All");
  const [filterArcana, setFilterArcana] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;

    async function loadSocialLinks() {
      try {
        setLoading(true);
        setError("");
        const data = await apiFetch("/api/social-links");
        const apiRecords = Array.isArray(data) ? data : [];

        // The earlier P3 setup seeded alternate FEMC profiles for shared
        // characters. Hide those duplicate records; their FEMC guide now lives
        // beside the existing character's Reload guide on the detail page.
        const visibleApiRecords = apiRecords.filter(
          (link) => !P3_DUPLICATE_FEMC_PROFILE_IDS.has(link.id),
        );
        const apiIds = new Set(visibleApiRecords.map((link) => link.id));
        const localAdditions = P5R_LOCAL_ROSTER.filter(
          (link) => !apiIds.has(link.id),
        );

        if (!cancelled) {
          setSocialLinks([...visibleApiRecords, ...localAdditions]);
        }
      } catch (err) {
        if (!cancelled) {
          setSocialLinks(P5R_LOCAL_ROSTER);
          setError(
            err.message ||
              "The Social Links API could not be reached. Showing local P5R entries only.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadSocialLinks();
    return () => {
      cancelled = true;
    };
  }, []);

  const allArcanas = useMemo(
    () =>
      [...new Set(socialLinks.map((link) => link.arcana).filter(Boolean))].sort(),
    [socialLinks],
  );

  const filteredLinks = useMemo(
    () =>
      socialLinks.filter((link) => {
        const matchGame =
          filterGame === "All" ||
          (filterGame === "P3P"
            ? link.game === "P3P" || P3_SHARED_RELOAD_IDS.has(link.id)
            : link.game === filterGame);
        const matchArcana = filterArcana === "All" || link.arcana === filterArcana;
        return matchGame && matchArcana;
      }),
    [socialLinks, filterGame, filterArcana],
  );

  if (loading) {
    return (
      <div className="roster-page">
        <div className="roster-header">
          <h1>Social Links &amp; Confidants</h1>
          <p>Loading social link records...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="roster-page">
      <div className="roster-header">
        <h1>Social Links &amp; Confidants</h1>
        {error && <p role="status">{error}</p>}
        <div className="filters">
          <div className="filter-group">
            <label htmlFor="social-game-filter">Title:</label>
            <select
              id="social-game-filter"
              value={filterGame}
              onChange={(event) => setFilterGame(event.target.value)}
            >
              <option value="All">All Games</option>
              <option value="P3">Persona 3 Reload · Male MC</option>
              <option value="P3P">Persona 3 Portable · Female MC</option>
              <option value="P4G">Persona 4 Golden</option>
              <option value="P5">Persona 5 Royal</option>
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="social-arcana-filter">Arcana:</label>
            <select
              id="social-arcana-filter"
              value={filterArcana}
              onChange={(event) => setFilterArcana(event.target.value)}
            >
              <option value="All">All Arcanas</option>
              {allArcanas.map((arcana) => (
                <option key={arcana} value={arcana}>
                  {arcana}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="roster-grid">
        {filteredLinks.length > 0 ? (
          filteredLinks.map((link) => {
            const isFEMCExclusive = P3_FEMC_EXCLUSIVE_IDS.has(link.id);
            const isSharedP3Character = P3_SHARED_RELOAD_IDS.has(link.id);
            const femcLabel = isFEMCExclusive
              ? "FEMC Exclusive"
              : isSharedP3Character
                ? "Reload + FEMC routes"
                : null;

            return (
              <div
                role="button"
                tabIndex={0}
                key={link.id}
                className="roster-card"
                data-game={link.game}
                onClick={() => navigate(`/social-links/${link.id}`)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigate(`/social-links/${link.id}`);
                  }
                }}
              >
                <div className="card-image-placeholder">
                  {link.image?.includes("/") || link.image?.includes(".") ? (
                    <img src={link.image} alt={link.name} />
                  ) : (
                    <span>{link.image || link.name}</span>
                  )}
                </div>
                <div className="card-info">
                  <span className="card-arcana">{link.arcana}</span>
                  <h3 className="card-name">{link.name}</h3>
                  {femcLabel && (
                    <span className="femc-roster-badge">{femcLabel}</span>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="no-results">No social links match this filter.</div>
        )}
      </div>
    </div>
  );
}
