import type { HistoricalEvent } from "../../data/historicalEvents/types";
import type { EraId } from "../../themes/yearThemes";
import { SidebarHeraldicRose } from "./SidebarHeraldicRose";
import "./SidebarPanels.css";

interface EventDetailViewProps {
  event: HistoricalEvent;
  era: EraId;
  onBackToOverview: () => void;
}

export function EventDetailView({ event, era, onBackToOverview }: EventDetailViewProps) {
  const { sidebar } = event;
  const ornamentClass =
    era === "renaissance"
      ? "sidebar-ornament-rule sidebar-ornament-rule--renaissance"
      : era === "rococo"
        ? "sidebar-ornament-rule sidebar-ornament-rule--rococo"
        : "sidebar-ornament-rule sidebar-ornament-rule--medieval";

  return (
    <div className="sidebar-panel sidebar-panel--event">
      <p className="sidebar-event-subtitle">{sidebar.subtitle}</p>
      <p className="sidebar-event-year">
        {sidebar.displayYear}
        {sidebar.yearContextLabel && (
          <span className="sidebar-event-year-context">{sidebar.yearContextLabel}</span>
        )}
      </p>
      <div className={ornamentClass} aria-hidden />
      <h2 className="sidebar-event-title">{sidebar.title}</h2>
      {sidebar.secondaryTitle && (
        <p className="sidebar-event-secondary-title">{sidebar.secondaryTitle}</p>
      )}
      {sidebar.personEnglish && (
        <p className="sidebar-event-person">{sidebar.personEnglish}</p>
      )}
      {sidebar.warPeriod && (
        <p className="sidebar-event-war-period">
          {sidebar.periodLabel ?? "전쟁 기간"}: <span lang="en">{sidebar.warPeriod}</span>
        </p>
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

      {event.opposingForces && (
        <aside className="sidebar-patronage-callout sidebar-key-figures">
          <h3 className="sidebar-section-heading">{event.opposingForces.heading}</h3>
          <ul className="sidebar-key-figures-list">
            {event.opposingForces.sides.map((side, i) => (
              <li key={side.nameKo}>
                {i > 0 && <hr className="sidebar-key-figures-divider" />}
                <p className="sidebar-key-figure-name">
                  {side.nameKo}
                  {side.nameEn && (
                    <span className="sidebar-key-figure-name-en">({side.nameEn})</span>
                  )}
                </p>
                <p className="sidebar-prose">{side.body}</p>
              </li>
            ))}
          </ul>
        </aside>
      )}

      {event.keyFigures && (
        <aside className="sidebar-patronage-callout sidebar-key-figures">
          <h3 className="sidebar-section-heading">{event.keyFigures.heading}</h3>
          <ul className="sidebar-key-figures-list">
            {event.keyFigures.figures.map((fig, i) => (
              <li key={fig.nameEn}>
                {i > 0 && <hr className="sidebar-key-figures-divider" />}
                <p className="sidebar-key-figure-name">
                  {fig.nameKo}
                  <span className="sidebar-key-figure-name-en">({fig.nameEn})</span>
                </p>
                <p className="sidebar-prose">{fig.description}</p>
              </li>
            ))}
          </ul>
        </aside>
      )}

      {event.rivalHouses && (
        <>
          <h3 className="sidebar-section-heading">{event.rivalHouses.heading}</h3>
          <div className="sidebar-rival-houses">
            <div className="sidebar-house-card sidebar-house-card--lancaster">
              <SidebarHeraldicRose variant="lancaster" />
              <p className="sidebar-house-name">{event.rivalHouses.lancaster.nameKo}</p>
              <p className="sidebar-house-name-en">{event.rivalHouses.lancaster.nameEn}</p>
            </div>
            <div className="sidebar-house-card sidebar-house-card--york">
              <SidebarHeraldicRose variant="york" />
              <p className="sidebar-house-name">{event.rivalHouses.york.nameKo}</p>
              <p className="sidebar-house-name-en">{event.rivalHouses.york.nameEn}</p>
            </div>
          </div>
        </>
      )}

      {event.patronage && (
        <aside className="sidebar-patronage-callout">
          <h3 className="sidebar-section-heading">{event.patronage.heading}</h3>
          <p className="sidebar-prose">{event.patronage.body}</p>
        </aside>
      )}

      {event.principleCallout && (
        <aside className="sidebar-patronage-callout sidebar-key-figures">
          <h3 className="sidebar-section-heading">{event.principleCallout.heading}</h3>
          <p className="sidebar-prose sidebar-principle-emphasis">{event.principleCallout.body}</p>
        </aside>
      )}

      <hr className="sidebar-gold-divider" />
      <h3 className="sidebar-section-heading">{sidebar.backgroundHeading}</h3>
      <p className="sidebar-prose">{event.background}</p>

      {event.incident && (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{event.incident.heading}</h3>
          <p className="sidebar-prose">{event.incident.body}</p>
        </>
      )}

      {event.warFactionCards && (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{event.warFactionCards.heading}</h3>
          <div className="sidebar-war-factions">
            {event.warFactionCards.sides.map((side) => (
              <div
                key={side.nameKo}
                className={`sidebar-faction-card sidebar-faction-card--${side.variant ?? "primary"}`}
              >
                <p className="sidebar-faction-name">
                  {side.nameKo}
                  {side.nameEn && (
                    <span className="sidebar-faction-name-en" lang="en">
                      {side.nameEn}
                    </span>
                  )}
                </p>
                <ul className="sidebar-faction-nations">
                  {side.nations.map((nation) => (
                    <li key={nation}>{nation}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {event.warFactionCards.note && (
            <p className="sidebar-prose sidebar-faction-note">{event.warFactionCards.note}</p>
          )}
        </>
      )}

      {(event.development || event.warChronology) && sidebar.developmentHeading && (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{sidebar.developmentHeading}</h3>
          {event.warChronology && (
            <div
              className={`sidebar-war-chronology${
                event.warChronology.layout === "vertical" ? " sidebar-war-chronology--vertical" : ""
              }`}
              role="list"
            >
              {event.warChronology.phases.map((phase) => (
                <article key={phase.period} className="sidebar-war-chronology__item" role="listitem">
                  <p className="sidebar-war-chronology__period">{phase.period}</p>
                  <p className="sidebar-prose sidebar-war-chronology__label">{phase.label}</p>
                </article>
              ))}
            </div>
          )}
          {event.development ? <p className="sidebar-prose">{event.development}</p> : null}
        </>
      )}

      {event.description ? (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{sidebar.descriptionHeading}</h3>
          <p className="sidebar-prose">{event.description}</p>
        </>
      ) : null}

      {event.eraRelevance && (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{event.eraRelevance.heading}</h3>
          <p className="sidebar-prose">{event.eraRelevance.body}</p>
        </>
      )}

      {event.provisions && (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{event.provisions.heading}</h3>
          <ul className="sidebar-provisions-list">
            {event.provisions.items.map((item) => (
              <li key={item} className="sidebar-prose">
                {item}
              </li>
            ))}
          </ul>
        </>
      )}

      {(event.outcome || event.treatyHighlights) && sidebar.outcomeHeading && (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{sidebar.outcomeHeading}</h3>
          {event.treatyHighlights && (
            <div className="sidebar-treaty-highlights">
              {event.treatyHighlights.treaties.map((treaty) => (
                <aside
                  key={treaty.title}
                  className="sidebar-patronage-callout sidebar-treaty-card"
                >
                  <h4 className="sidebar-treaty-title">{treaty.title}</h4>
                  <ul className="sidebar-provisions-list">
                    {treaty.items.map((item) => (
                      <li key={item} className="sidebar-prose">
                        {item}
                      </li>
                    ))}
                  </ul>
                </aside>
              ))}
            </div>
          )}
          {event.outcome ? <p className="sidebar-prose">{event.outcome}</p> : null}
        </>
      )}

      {event.aftermath && (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{event.aftermath.heading}</h3>
          <p className="sidebar-prose">{event.aftermath.body}</p>
        </>
      )}

      {event.significance ? (
        <>
          <hr className="sidebar-gold-divider" />
          <h3 className="sidebar-section-heading">{sidebar.significanceHeading}</h3>
          {event.highlightCallout && (
            <aside className="sidebar-patronage-callout sidebar-key-figures">
              <h3 className="sidebar-section-heading">{event.highlightCallout.heading}</h3>
              <p className="sidebar-prose sidebar-principle-emphasis">{event.highlightCallout.body}</p>
            </aside>
          )}
          <p className="sidebar-prose">{event.significance}</p>
          {event.conceptCallout && (
            <aside className="sidebar-patronage-callout sidebar-key-figures">
              <h3 className="sidebar-section-heading">{event.conceptCallout.heading}</h3>
              <ul className="sidebar-provisions-list sidebar-concept-callout">
                {event.conceptCallout.items.map((item) => (
                  <li key={item} className="sidebar-prose">
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </>
      ) : null}

      <button type="button" className="sidebar-back-btn" onClick={onBackToOverview}>
        시대 개요로 돌아가기
      </button>
    </div>
  );
}