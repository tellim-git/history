import {
  ERA_OVERVIEW_BY_YEAR,
  ERA_OVERVIEW_MAP_HINT,
} from "../../data/eraOverviewContent";
import type { EraId } from "../../themes/yearThemes";
import type { YearKey } from "../../timeline/years";

interface EraOverviewProps {
  year: YearKey;
  era: EraId;
}

function ornamentClassForEra(era: EraId): string {
  if (era === "renaissance") return "sidebar-ornament-rule sidebar-ornament-rule--renaissance";
  if (era === "rococo") return "sidebar-ornament-rule sidebar-ornament-rule--rococo";
  return "sidebar-ornament-rule sidebar-ornament-rule--medieval";
}

export function EraOverview({ year, era }: EraOverviewProps) {
  const content = ERA_OVERVIEW_BY_YEAR[year];

  return (
    <div className="sidebar-panel sidebar-panel--overview">
      <p className="sidebar-eyebrow">{content.eyebrow}</p>
      <h2 className="sidebar-era-year">{year}</h2>
      <h3 className="sidebar-overview-title">{content.titleKo}</h3>
      <p className="sidebar-overview-subtitle" lang="en">
        {content.titleEn}
      </p>
      <div className={ornamentClassForEra(era)} aria-hidden />
      <p className="sidebar-overview-lead">시대 개요</p>
      <p className="sidebar-overview-body">{content.paragraphs[0]}</p>
      <p className="sidebar-overview-body sidebar-overview-body--follow">
        {content.paragraphs[1]}
      </p>
      <hr className="sidebar-gold-divider" />
      <h4 className="sidebar-section-heading">시대의 핵심 키워드</h4>
      <div className="sidebar-keyword-tags">
        {content.keywords.map((tag) => (
          <span key={tag} className="sidebar-keyword-tag">
            {tag}
          </span>
        ))}
      </div>
      <p className="sidebar-overview-hint">{ERA_OVERVIEW_MAP_HINT}</p>
    </div>
  );
}