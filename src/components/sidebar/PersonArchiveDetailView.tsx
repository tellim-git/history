import type { HistoricalEvent } from "../../data/historicalEvents/types";
import type { EraId } from "../../themes/yearThemes";
import { SidebarPersonVisual } from "./SidebarPersonVisual";
import "./PersonArchivePanels.css";
import "./SidebarPanels.css";

interface PersonArchiveDetailViewProps {
  event: HistoricalEvent;
  era: EraId;
  onBackToOverview: () => void;
}

export function PersonArchiveDetailView({ event, era, onBackToOverview }: PersonArchiveDetailViewProps) {
  const pa = event.personArchive;
  const { sidebar } = event;
  if (!pa) return null;

  const isMonarch = pa.kind === "monarch" || pa.kind === "rococo-ruler";
  const isSocialContract = pa.kind === "social-contract";
  const ornamentClass =
    era === "rococo"
      ? "sidebar-ornament-rule sidebar-ornament-rule--rococo"
      : era === "renaissance" || era === "baroque"
        ? "sidebar-ornament-rule sidebar-ornament-rule--renaissance"
        : "sidebar-ornament-rule sidebar-ornament-rule--medieval";

  return (
    <div className="sidebar-panel sidebar-panel--person-archive">
      <p className="sidebar-event-subtitle">{sidebar.subtitle}</p>
      {isMonarch ? (
        <>
          <h2 className="sidebar-event-title sidebar-person-archive-person-title">{sidebar.title}</h2>
          {sidebar.personEnglish && (
            <p className="sidebar-event-person">{sidebar.personEnglish}</p>
          )}
        </>
      ) : (
        <>
          <h2 className="sidebar-person-archive-main-title">{pa.panel.mainTitle}</h2>
          <p className="sidebar-person-archive-main-title-en">{pa.panel.mainTitleEn}</p>
        </>
      )}

      {event.locationCallout && (
        <aside className="sidebar-patronage-callout sidebar-location-callout">
          {event.locationCallout.items.map((row) => (
            <p key={row.label} className="sidebar-location-row">
              <span className="sidebar-location-label">{row.label}</span>
              <span className="sidebar-prose">{row.value}</span>
            </p>
          ))}
        </aside>
      )}

      <div className={ornamentClass} aria-hidden />

      <div className="sidebar-person-archive-profile">
        <SidebarPersonVisual personArchive={pa} />
        <div className="sidebar-person-archive-meta">
          {!isMonarch && (
            <>
              <p className="sidebar-person-archive-name">{event.title}</p>
              <p className="sidebar-person-archive-name-en">{event.personEnglish}</p>
            </>
          )}
          <dl className="sidebar-person-archive-facts">
            <div>
              <dt>생몰연도</dt>
              <dd lang="en">{pa.profile.lifespan}</dd>
            </div>
            {pa.profile.reignPeriod && (
              <div>
                <dt>재위 기간</dt>
                <dd lang="en">{pa.profile.reignPeriod}</dd>
              </div>
            )}
            {pa.profile.representativeYear != null && (
              <div>
                <dt>대표 연도</dt>
                <dd>{pa.profile.representativeYear}년</dd>
              </div>
            )}
            {pa.profile.country && (
              <div>
                <dt>국가</dt>
                <dd>{pa.profile.country}</dd>
              </div>
            )}
            {pa.profile.dynasty && (
              <div>
                <dt>왕조</dt>
                <dd>{pa.profile.dynasty}</dd>
              </div>
            )}
            {pa.profile.epithet && (
              <div>
                <dt>별칭</dt>
                <dd>{pa.profile.epithet}</dd>
              </div>
            )}
            {pa.profile.region && (
              <div>
                <dt>활동 지역</dt>
                <dd>{pa.profile.region}</dd>
              </div>
            )}
            {pa.profile.reformationType && (
              <div>
                <dt>종교개혁 유형</dt>
                <dd>{pa.profile.reformationType}</dd>
              </div>
            )}
            {pa.profile.majorWork && (
              <div>
                <dt>대표 저서</dt>
                <dd>{pa.profile.majorWork}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {event.background ? (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{sidebar.backgroundHeading}</h3>
          <p className="sidebar-prose">{event.background}</p>
        </>
      ) : null}

      {isMonarch && pa.policies && pa.policiesHeading && (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{pa.policiesHeading}</h3>
          <div className="sidebar-policy-list">
            {pa.policies.map((policy) => (
              <aside key={policy.title} className="sidebar-policy-card">
                <p className="sidebar-policy-card__title">
                  {policy.title}
                  {policy.yearLabel && (
                    <span className="sidebar-policy-card__year"> — {policy.yearLabel}</span>
                  )}
                </p>
                <p className="sidebar-prose">{policy.body}</p>
                {policy.footnote && (
                  <p className="sidebar-policy-card__note sidebar-prose">{policy.footnote}</p>
                )}
              </aside>
            ))}
          </div>
        </>
      )}

      {!isMonarch && pa.ideas && (pa.ideasHeading || isSocialContract) && (
        <>
          <hr className="sidebar-gold-divider" />
          {pa.ideasHeading ? (
            <h3 className="sidebar-section-heading">{pa.ideasHeading}</h3>
          ) : null}
          <div
            className={`sidebar-idea-cards${isSocialContract ? " sidebar-idea-cards--stacked" : ""}`}
          >
            {pa.ideas.map((idea) => (
              <aside key={idea.title} className="sidebar-idea-card">
                <p className="sidebar-idea-card__title">{idea.title}</p>
                <p className="sidebar-prose">{idea.body}</p>
              </aside>
            ))}
          </div>
        </>
      )}

      {!isMonarch && pa.activities && pa.activitiesHeading && (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{pa.activitiesHeading}</h3>
          <ul className="sidebar-provisions-list">
            {pa.activities.map((item) => (
              <li key={item} className="sidebar-prose">
                {item}
              </li>
            ))}
          </ul>
        </>
      )}

      {pa.keywordTags && pa.keywordTags.length > 0 && (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">핵심 키워드</h3>
          <div className="sidebar-keyword-tags">
            {pa.keywordTags.map((tag) => (
              <span key={tag} className="sidebar-keyword-tag">
                {tag}
              </span>
            ))}
          </div>
        </>
      )}

      {event.significance ? (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{sidebar.significanceHeading}</h3>
          <p className="sidebar-prose">{event.significance}</p>
        </>
      ) : null}

      <button type="button" className="sidebar-back-btn" onClick={onBackToOverview}>
        시대 개요로 돌아가기
      </button>
    </div>
  );
}