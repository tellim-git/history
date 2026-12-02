import type { ArtworkWorkEntry, HistoricalEvent } from "../../data/historicalEvents/types";
import type { EraId } from "../../themes/yearThemes";
import { SidebarArtworkImage } from "./SidebarArtworkImage";
import "./ArtworkPanels.css";
import "./SidebarPanels.css";

interface ArtworkDetailViewProps {
  event: HistoricalEvent;
  era: EraId;
  onBackToOverview: () => void;
}

function ArtworkFacts({ work }: { work: ArtworkWorkEntry }) {
  const mediumLabel =
    work.medium.includes("청동") || work.medium.includes("대리석") ? "제작 재료" : "제작 기법";
  return (
    <dl className="sidebar-artwork-facts">
      <div>
        <dt>작가</dt>
        <dd>
          {work.artistKo} <span lang="en">({work.artistEn})</span>
        </dd>
      </div>
      <div>
        <dt>제작 연도</dt>
        <dd>{work.year}</dd>
      </div>
      <div>
        <dt>{mediumLabel}</dt>
        <dd>{work.medium}</dd>
      </div>
      {work.style && (
        <div>
          <dt>미술 양식</dt>
          <dd>{work.style}</dd>
        </div>
      )}
      {work.location && (
        <div>
          <dt>제작 장소</dt>
          <dd>{work.location}</dd>
        </div>
      )}
    </dl>
  );
}

function TraitTagsBlock({ tags, heading }: { tags: string[]; heading: string }) {
  return (
    <>
      <h3 className="sidebar-section-heading">{heading}</h3>
      <div className="sidebar-artwork-trait-tags">
        {tags.map((tag) => (
          <span key={tag} className="sidebar-artwork-trait-tag">
            {tag}
          </span>
        ))}
      </div>
    </>
  );
}

function WorkCard({
  work,
  headings,
  variant,
  frameStyle,
}: {
  work: ArtworkWorkEntry;
  headings: { description: string; traits: string };
  variant: "framed" | "sculpture";
  frameStyle: "renaissance" | "baroque" | "rococo";
}) {
  const file = work.imageFile ?? "";
  return (
    <article className="sidebar-artwork-work-card">
      {file && (
        <SidebarArtworkImage
          fileName={file}
          variant={work.displayVariant ?? variant}
          frameStyle={frameStyle}
          alt={work.titleKo}
        />
      )}
      <h3 className="sidebar-artwork-work-card__title">{work.titleKo}</h3>
      <p className="sidebar-artwork-work-card__title-en" lang="en">
        {work.titleEn}
      </p>
      <ArtworkFacts work={work} />
      <hr className="sidebar-gold-divider" />
      <h4 className="sidebar-section-heading sidebar-section-heading--inset">{headings.description}</h4>
      <p className="sidebar-prose">{work.description}</p>
      <TraitTagsBlock tags={work.traitTags} heading={headings.traits} />
    </article>
  );
}

export function ArtworkDetailView({ event, era, onBackToOverview }: ArtworkDetailViewProps) {
  const { sidebar, artwork } = event;
  if (!artwork) return null;

  const frameStyle =
    artwork.frameStyle ??
    (event.pageId === "d" ? "rococo" : event.pageId === "c" ? "baroque" : "renaissance");
  const ornamentClass =
    event.pageId === "d"
      ? "sidebar-ornament-rule sidebar-ornament-rule--rococo"
      : event.pageId === "c"
        ? "sidebar-ornament-rule sidebar-ornament-rule--renaissance"
        : era === "renaissance" || era === "baroque" || event.pageId === "b"
          ? "sidebar-ornament-rule sidebar-ornament-rule--renaissance"
          : "sidebar-ornament-rule sidebar-ornament-rule--medieval";
  const descHeading = sidebar.descriptionHeading || "작품 설명";
  const traitsHeading = sidebar.significanceHeading || "핵심 특징";
  const isMultiWork = Boolean(artwork.works?.length);
  const visualVariant = "framed";

  return (
    <div className="sidebar-panel sidebar-panel--artwork">
      <p className="sidebar-event-subtitle">{sidebar.subtitle}</p>
      {isMultiWork ? (
        <>
          <h2 className="sidebar-event-title">{sidebar.title}</h2>
          {sidebar.personEnglish && <p className="sidebar-event-person">{sidebar.personEnglish}</p>}
        </>
      ) : (
        <>
          <h2 className="sidebar-event-title">{artwork.work?.titleKo ?? sidebar.title}</h2>
          {artwork.work?.titleEn && (
            <p className="sidebar-event-person" lang="en">
              {artwork.work.titleEn}
            </p>
          )}
        </>
      )}

      <div className={ornamentClass} aria-hidden />

      {isMultiWork ? (
        <>
          {artwork.artistLifespan && (
            <dl className="sidebar-artwork-facts sidebar-artwork-facts--artist">
              <div>
                <dt>생몰 연도</dt>
                <dd lang="en">{artwork.artistLifespan}</dd>
              </div>
            </dl>
          )}
          {artwork.artistIntro && <p className="sidebar-prose sidebar-artwork-artist-intro">{artwork.artistIntro}</p>}
          <div className="sidebar-artwork-works-stack">
            {artwork.works?.map((work) => (
              <WorkCard
                key={work.titleEn}
                work={work}
                headings={{ description: descHeading, traits: traitsHeading }}
                variant="framed"
                frameStyle={frameStyle}
              />
            ))}
          </div>
        </>
      ) : (
        artwork.work && (
          <>
        <SidebarArtworkImage
          fileName={artwork.work.imageFile ?? ""}
          variant={visualVariant}
          frameStyle={frameStyle}
          alt={artwork.work.titleKo}
        />
            <ArtworkFacts work={artwork.work} />
            <hr className="sidebar-gold-divider" />
            <h3 className="sidebar-section-heading">{descHeading}</h3>
            <p className="sidebar-prose">{artwork.work.description}</p>
            <TraitTagsBlock tags={artwork.work.traitTags} heading={traitsHeading} />
          </>
        )
      )}

      <button type="button" className="sidebar-back-btn" onClick={onBackToOverview}>
        시대 개요로 돌아가기
      </button>
    </div>
  );
}