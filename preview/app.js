import { applyYearTheme } from "./yearThemes.js";
import { lonLatToSvg } from "./geoProjection.js";
import {
  YEAR_PAGE_IDS,
  eventsForPage,
  eventById,
} from "./historicalEvents.js";
import { VOYAGE_ROUTES } from "./voyageRoutes.js";
import { smoothPathThrough } from "./smoothPath.js";
import {
  appendVictoriaIcon,
  appendStBartholomewCandleIcon,
  appendEdictOfNantesIcon,
  appendArmadaDuelIcon,
  appendNinetyFiveThesesIcon,
  appendRoyalCrownIcon,
  appendJesuitIHSIcon,
  appendTrentCathedralIcon,
  appendAugsburgPeaceIcon,
  appendActOfUniformityIcon,
  appendHuguenotShieldIcon,
} from "./markerIcons1500.js";
import {
  appendEastIndiaGalleonIcon,
  appendMayflowerIcon,
  appendThirtyYearsWarIcon,
  appendWestphaliaTreatyIcon,
  appendFontainebleauRevocationIcon,
  appendDutchIndependenceIcon,
} from "./markerIcons1600.js";
import {
  appendAustrianSuccessionCrownIcon,
  appendSevenYearsWarShieldIcon,
} from "./markerIcons1700.js";
import { resolveEventPinPosition } from "./pinAbsoluteLayout1500.js";
import { renderTooltipLayer } from "./markerTooltipLayout.js";
import { appendReformationArchive } from "./reformationArchiveLayer.js";
import { portraitSidebarMarkup } from "./reformationPortraitIcons.js";
import {
  appendRococoMonarchIllustration,
  illustrationSidebarMarkup,
  fillIllustrationSidebarSvg,
} from "./monarchIllustrationIcons.js";
import {
  appendArtworkMapIcon,
  artworkMarkerHitRect,
  sidebarFramedImageMarkup,
} from "./artworkFrameIcons.js";
import { elPinFloat } from "./pinFloatMotion.js";
import {
  ERA_OVERVIEW_BY_YEAR,
  ERA_OVERVIEW_MAP_HINT,
  overviewOrnamentClass,
} from "./eraOverviewContent.js";
const YEARS = [1400, 1500, 1600, 1700];
const MAP_BORDER = 1.35;

let year = 1400;
let selectedEventId = null;
let hoveredEventId = null;
let mapPinPositions = [];
let mapGeoEventsById = new Map();
let wheelLock = false;
let dragStartX = null;
let dragAccum = 0;
let isDragging = false;
let mapSeaEl = null;
let mapLandEls = [];
let mapProjection = null;
let eventsLayerEl = null;

const shell = document.getElementById("app-shell");
const track = document.getElementById("timeline-track");
const yearsEl = document.getElementById("timeline-years");
const lineEl = document.getElementById("timeline-line");
const svg = document.getElementById("europe-map");
const sidebarScroll = document.getElementById("sidebar-scroll");

function clampYear(n) {
  if (n <= YEARS[0]) return YEARS[0];
  if (n >= YEARS[YEARS.length - 1]) return YEARS[YEARS.length - 1];
  return YEARS.reduce((a, b) =>
    Math.abs(b - n) < Math.abs(a - n) ? b : a
  );
}

function stepYear(current, delta) {
  const i = YEARS.indexOf(current);
  const next = Math.max(0, Math.min(YEARS.length - 1, i + delta));
  return YEARS[next];
}

function themeVars(name) {
  return getComputedStyle(shell).getPropertyValue(name).trim();
}

function syncMapColors() {
  if (!mapSeaEl) return;
  const land = themeVars("--map-land-fill");
  const sea = themeVars("--map-sea-fill");
  const stroke = themeVars("--map-border-stroke");
  mapSeaEl.setAttribute("fill", sea);
  mapLandEls.forEach((p) => {
    p.setAttribute("fill", land);
    p.setAttribute("stroke", stroke);
  });
}

function clearSelection() {
  selectedEventId = null;
  hoveredEventId = null;
  renderSidebar();
  updateMapEventsForPage();
}

function setSelectedEvent(id) {
  if (selectedEventId === id) {
    clearSelection();
    return;
  }
  selectedEventId = id;
  renderSidebar();
  updateMapEventsForPage();
  updateVoyageRouteOpacity();
}

function artworkFactsRows(work) {
  const mediumLabel =
    work.medium?.includes("청동") || work.medium?.includes("대리석") ? "제작 재료" : "제작 기법";
  return `<dl class="sidebar-artwork-facts">
    <div><dt>작가</dt><dd>${work.artistKo} <span lang="en">(${work.artistEn})</span></dd></div>
    <div><dt>제작 연도</dt><dd>${work.year}</dd></div>
    <div><dt>${mediumLabel}</dt><dd>${work.medium}</dd></div>
    ${work.style ? `<div><dt>미술 양식</dt><dd>${work.style}</dd></div>` : ""}
    ${work.location ? `<div><dt>제작 장소</dt><dd>${work.location}</dd></div>` : ""}
  </dl>`;
}

function traitTagsMarkup(tags, heading) {
  return `<h3 class="sidebar-section-heading">${heading}</h3>
  <div class="sidebar-artwork-trait-tags">${tags.map((t) => `<span class="sidebar-artwork-trait-tag">${t}</span>`).join("")}</div>`;
}

function artworkWorkCardMarkup(work, headings, variant, frameStyle = "renaissance") {
  const v = work.displayVariant ?? variant;
  const img = work.imageFile ? sidebarFramedImageMarkup(work.imageFile, v, frameStyle) : "";
  return `<article class="sidebar-artwork-work-card">
    ${img}
    <h3 class="sidebar-artwork-work-card__title">${work.titleKo}</h3>
    <p class="sidebar-artwork-work-card__title-en" lang="en">${work.titleEn}</p>
    ${artworkFactsRows(work)}
    <hr class="sidebar-gold-divider" />
    <h4 class="sidebar-section-heading">${headings.description}</h4>
    <p class="sidebar-prose">${work.description}</p>
    ${traitTagsMarkup(work.traitTags, headings.traits)}
  </article>`;
}

function eraOverviewMarkup(yearKey) {
  const content = ERA_OVERVIEW_BY_YEAR[yearKey];
  const ornament = overviewOrnamentClass(yearKey);
  const keywords = content.keywords
    .map((tag) => `<span class="sidebar-keyword-tag">${tag}</span>`)
    .join("");
  return `<div class="sidebar-panel sidebar-panel--overview">
      <p class="sidebar-eyebrow">${content.eyebrow}</p>
      <h2 class="sidebar-era-year">${yearKey}</h2>
      <h3 class="sidebar-overview-title">${content.titleKo}</h3>
      <p class="sidebar-overview-subtitle" lang="en">${content.titleEn}</p>
      <div class="${ornament}" aria-hidden="true"></div>
      <p class="sidebar-overview-lead">시대 개요</p>
      <p class="sidebar-overview-body">${content.paragraphs[0]}</p>
      <p class="sidebar-overview-body sidebar-overview-body--follow">${content.paragraphs[1]}</p>
      <hr class="sidebar-gold-divider" />
      <h4 class="sidebar-section-heading">시대의 핵심 키워드</h4>
      <div class="sidebar-keyword-tags">${keywords}</div>
      <p class="sidebar-overview-hint">${ERA_OVERVIEW_MAP_HINT}</p>
    </div>`;
}

function renderSidebar() {
  if (!sidebarScroll) return;
  sidebarScroll.scrollTop = 0;
  const ev = eventById(selectedEventId);
  if (ev?.markerType === "artwork" && ev.artwork) {
    const aw = ev.artwork;
    const s = ev.sidebar;
    const descH = s.descriptionHeading || "작품 설명";
    const traitsH = s.significanceHeading || "핵심 특징";
    const isMultiWork = Boolean(aw.works?.length);
    const variant = "framed";
    const frameStyle =
      aw.frameStyle ?? (ev.pageId === "d" ? "rococo" : ev.pageId === "c" ? "baroque" : "renaissance");
    const ornament =
      ev.pageId === "d"
        ? "sidebar-ornament-rule sidebar-ornament-rule--rococo"
        : ev.pageId === "b" || ev.pageId === "c"
          ? "sidebar-ornament-rule sidebar-ornament-rule--renaissance"
          : "sidebar-ornament-rule sidebar-ornament-rule--medieval";
    const titleBlock = isMultiWork
      ? `<h2 class="sidebar-event-title">${s.title}</h2><p class="sidebar-event-person">${s.personEnglish ?? ""}</p>`
      : `<h2 class="sidebar-event-title">${aw.work?.titleKo ?? s.title}</h2><p class="sidebar-event-person" lang="en">${aw.work?.titleEn ?? s.personEnglish ?? ""}</p>`;
    const body = isMultiWork
      ? `${aw.artistLifespan ? `<dl class="sidebar-artwork-facts sidebar-artwork-facts--artist"><div><dt>생몰 연도</dt><dd lang="en">${aw.artistLifespan}</dd></div></dl>` : ""}
      ${aw.artistIntro ? `<p class="sidebar-prose sidebar-artwork-artist-intro">${aw.artistIntro}</p>` : ""}
      <div class="sidebar-artwork-works-stack">${aw.works.map((w) => artworkWorkCardMarkup(w, { description: descH, traits: traitsH }, "framed", frameStyle)).join("")}</div>`
      : `${aw.work?.imageFile ? sidebarFramedImageMarkup(aw.work.imageFile, variant, frameStyle) : ""}
      ${artworkFactsRows(aw.work)}
      <hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${descH}</h3>
      <p class="sidebar-prose">${aw.work.description}</p>
      ${traitTagsMarkup(aw.work.traitTags, traitsH)}`;
    sidebarScroll.innerHTML = `
    <div class="sidebar-panel sidebar-panel--artwork">
      <p class="sidebar-event-subtitle">${s.subtitle}</p>
      ${titleBlock}
      <div class="${ornament}" aria-hidden="true"></div>
      ${body}
      <button type="button" class="sidebar-back-btn" id="sidebar-back">시대 개요로 돌아가기</button>
    </div>`;
    document.getElementById("sidebar-back")?.addEventListener("click", clearSelection);
    return;
  }
  if (
    (ev?.markerType === "person-archive" || ev?.markerType === "person-illustration") &&
    ev.personArchive
  ) {
    const pa = ev.personArchive;
    const s = ev.sidebar;
    const isMonarch = pa.kind === "monarch" || pa.kind === "rococo-ruler";
    const isSocialContract = pa.kind === "social-contract";
    const ornament =
      ev.pageId === "d"
        ? "sidebar-ornament-rule sidebar-ornament-rule--rococo"
        : ev.pageId === "b" || ev.pageId === "c"
          ? "sidebar-ornament-rule sidebar-ornament-rule--renaissance"
          : "sidebar-ornament-rule sidebar-ornament-rule--medieval";
    const metaRows = [
      `<div><dt>생몰연도</dt><dd lang="en">${pa.profile.lifespan}</dd></div>`,
      pa.profile.reignPeriod
        ? `<div><dt>재위 기간</dt><dd lang="en">${pa.profile.reignPeriod}</dd></div>`
        : "",
      pa.profile.representativeYear != null
        ? `<div><dt>대표 연도</dt><dd>${pa.profile.representativeYear}년</dd></div>`
        : "",
      pa.profile.country ? `<div><dt>국가</dt><dd>${pa.profile.country}</dd></div>` : "",
      pa.profile.dynasty ? `<div><dt>왕조</dt><dd>${pa.profile.dynasty}</dd></div>` : "",
      pa.profile.epithet ? `<div><dt>별칭</dt><dd>${pa.profile.epithet}</dd></div>` : "",
      pa.profile.region ? `<div><dt>활동 지역</dt><dd>${pa.profile.region}</dd></div>` : "",
      pa.profile.reformationType
        ? `<div><dt>종교개혁 유형</dt><dd>${pa.profile.reformationType}</dd></div>`
        : "",
      pa.profile.majorWork ? `<div><dt>대표 저서</dt><dd>${pa.profile.majorWork}</dd></div>` : "",
    ].join("");
  const policiesBlock =
      isMonarch && pa.policies
        ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${pa.policiesHeading}</h3>
      <div class="sidebar-policy-list">
        ${pa.policies
          .map(
            (policy) => `<aside class="sidebar-policy-card">
            <p class="sidebar-policy-card__title">${policy.title}${
              policy.yearLabel ? `<span class="sidebar-policy-card__year"> — ${policy.yearLabel}</span>` : ""
            }</p>
            <p class="sidebar-prose">${policy.body.replace(/\n/g, "<br />")}</p>
            ${policy.footnote ? `<p class="sidebar-policy-card__note sidebar-prose">${policy.footnote}</p>` : ""}
          </aside>`
          )
          .join("")}
      </div>`
        : "";
    const ideasBlock =
      !isMonarch && pa.ideas && (pa.ideasHeading || isSocialContract)
        ? `<hr class="sidebar-gold-divider" />
      ${pa.ideasHeading ? `<h3 class="sidebar-section-heading">${pa.ideasHeading}</h3>` : ""}
      <div class="sidebar-idea-cards${isSocialContract ? " sidebar-idea-cards--stacked" : ""}">
        ${pa.ideas
          .map(
            (idea) => `<aside class="sidebar-idea-card"><p class="sidebar-idea-card__title">${idea.title}</p><p class="sidebar-prose">${idea.body}</p></aside>`
          )
          .join("")}
      </div>`
        : "";
    const activitiesBlock =
      !isMonarch && pa.activities
        ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${pa.activitiesHeading}</h3>
      <ul class="sidebar-provisions-list">${pa.activities.map((item) => `<li class="sidebar-prose">${item}</li>`).join("")}</ul>`
        : "";
    const keywordsBlock =
      pa.keywordTags?.length
        ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">핵심 키워드</h3>
      <div class="sidebar-keyword-tags">${pa.keywordTags
        .map((tag) => `<span class="sidebar-keyword-tag">${tag}</span>`)
        .join("")}</div>`
        : "";
    const significanceBlock = ev.significance
      ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${s.significanceHeading}</h3>
      <p class="sidebar-prose">${ev.significance}</p>`
      : "";
    sidebarScroll.innerHTML = `
    <div class="sidebar-panel sidebar-panel--person-archive">
      <p class="sidebar-event-subtitle">${s.subtitle}</p>
      ${
        isMonarch
          ? `<h2 class="sidebar-event-title sidebar-person-archive-person-title">${s.title}</h2>
      <p class="sidebar-event-person">${s.personEnglish ?? ""}</p>`
          : `<h2 class="sidebar-person-archive-main-title">${pa.panel.mainTitle}</h2>
      <p class="sidebar-person-archive-main-title-en">${pa.panel.mainTitleEn}</p>`
      }
      <div class="${ornament}" aria-hidden="true"></div>
      ${
        ev.locationCallout
          ? `<aside class="sidebar-patronage-callout sidebar-location-callout">${ev.locationCallout.items
              .map(
                (row) =>
                  `<p class="sidebar-location-row"><span class="sidebar-location-label">${row.label}</span><span class="sidebar-prose">${row.value}</span></p>`
              )
              .join("")}</aside>`
          : ""
      }
      <div class="sidebar-person-archive-profile">
        <figure class="sidebar-person-archive-portrait-figure${
          pa.illustration ? " sidebar-person-archive-illustration-figure" : ""
        }" aria-hidden="true">
          ${
            pa.illustration
              ? illustrationSidebarMarkup(pa.illustration)
              : portraitSidebarMarkup(pa.portrait ?? "martin-luther")
          }
        </figure>
        <div class="sidebar-person-archive-meta">
          ${
            !isMonarch
              ? `<p class="sidebar-person-archive-name">${ev.title}</p>
          <p class="sidebar-person-archive-name-en">${ev.personEnglish}</p>`
              : ""
          }
          <dl class="sidebar-person-archive-facts">${metaRows}</dl>
        </div>
      </div>
      ${
        ev.background
          ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${s.backgroundHeading}</h3>
      <p class="sidebar-prose">${ev.background}</p>`
          : ""
      }
      ${policiesBlock}
      ${ideasBlock}
      ${activitiesBlock}
      ${keywordsBlock}
      ${significanceBlock}
      <button type="button" class="sidebar-back-btn" id="sidebar-back">시대 개요로 돌아가기</button>
    </div>`;
    document.getElementById("sidebar-back")?.addEventListener("click", clearSelection);
  if (pa.illustration) {
    const svg = sidebarScroll.querySelector(".sidebar-person-archive-illustration-svg");
    fillIllustrationSidebarSvg(svg, pa.illustration);
  }
    return;
  }
  if (!ev) {
    sidebarScroll.innerHTML = eraOverviewMarkup(year);
    return;
  }
  const s = ev.sidebar;
  const ornament =
    ev.pageId === "b"
      ? "sidebar-ornament-rule sidebar-ornament-rule--renaissance"
      : ev.pageId === "d"
        ? "sidebar-ornament-rule sidebar-ornament-rule--rococo"
        : "sidebar-ornament-rule sidebar-ornament-rule--medieval";
  sidebarScroll.innerHTML = `
    <div class="sidebar-panel sidebar-panel--event">
      <p class="sidebar-event-subtitle">${s.subtitle}</p>
      <p class="sidebar-event-year">${s.displayYear}${
        s.yearContextLabel
          ? `<span class="sidebar-event-year-context">${s.yearContextLabel}</span>`
          : ""
      }</p>
      <div class="${ornament}" aria-hidden="true"></div>
      <h2 class="sidebar-event-title">${s.title}</h2>
      ${s.secondaryTitle ? `<p class="sidebar-event-secondary-title">${s.secondaryTitle}</p>` : ""}
      ${s.personEnglish ? `<p class="sidebar-event-person">${s.personEnglish}</p>` : ""}
      ${
        s.warPeriod
          ? `<p class="sidebar-event-war-period">${s.periodLabel ?? "전쟁 기간"}: <span lang="en">${s.warPeriod}</span></p>`
          : ""
      }
      ${
        ev.locationCallout
          ? `<aside class="sidebar-patronage-callout sidebar-location-callout">${ev.locationCallout.items
              .map(
                (row) =>
                  `<p class="sidebar-location-row"><span class="sidebar-location-label">${row.label}</span><span class="sidebar-prose">${row.value}</span></p>`
              )
              .join("")}</aside>`
          : ""
      }
      ${
        ev.opposingForces
          ? `<aside class="sidebar-patronage-callout sidebar-key-figures">
        <h3 class="sidebar-section-heading">${ev.opposingForces.heading}</h3>
        <ul class="sidebar-key-figures-list">
          ${ev.opposingForces.sides
            .map(
              (side, i) => `${i > 0 ? '<hr class="sidebar-key-figures-divider" />' : ""}
            <li>
              <p class="sidebar-key-figure-name">${side.nameKo}${
                side.nameEn
                  ? `<span class="sidebar-key-figure-name-en">(${side.nameEn})</span>`
                  : ""
              }</p>
              <p class="sidebar-prose">${side.body}</p>
            </li>`
            )
            .join("")}
        </ul>
      </aside>`
          : ""
      }
      ${
        ev.keyFigures
          ? `<aside class="sidebar-patronage-callout sidebar-key-figures">
        <h3 class="sidebar-section-heading">${ev.keyFigures.heading}</h3>
        <ul class="sidebar-key-figures-list">
          ${ev.keyFigures.figures
            .map(
              (fig, i) => `${i > 0 ? '<hr class="sidebar-key-figures-divider" />' : ""}
            <li>
              <p class="sidebar-key-figure-name">${fig.nameKo}<span class="sidebar-key-figure-name-en">(${fig.nameEn})</span></p>
              <p class="sidebar-prose">${fig.description}</p>
            </li>`
            )
            .join("")}
        </ul>
      </aside>`
          : ""
      }
      ${
        ev.rivalHouses
          ? `<h3 class="sidebar-section-heading">${ev.rivalHouses.heading}</h3>
      <div class="sidebar-rival-houses">
        <div class="sidebar-house-card sidebar-house-card--lancaster">
          ${sidebarRoseMarkup("lancaster")}
          <p class="sidebar-house-name">${ev.rivalHouses.lancaster.nameKo}</p>
          <p class="sidebar-house-name-en">${ev.rivalHouses.lancaster.nameEn}</p>
        </div>
        <div class="sidebar-house-card sidebar-house-card--york">
          ${sidebarRoseMarkup("york")}
          <p class="sidebar-house-name">${ev.rivalHouses.york.nameKo}</p>
          <p class="sidebar-house-name-en">${ev.rivalHouses.york.nameEn}</p>
        </div>
      </div>`
          : ""
      }
      ${
        ev.patronage
          ? `<aside class="sidebar-patronage-callout">
        <h3 class="sidebar-section-heading">${ev.patronage.heading}</h3>
        <p class="sidebar-prose">${ev.patronage.body}</p>
      </aside>`
          : ""
      }
      ${
        ev.principleCallout
          ? `<aside class="sidebar-patronage-callout sidebar-key-figures">
        <h3 class="sidebar-section-heading">${ev.principleCallout.heading}</h3>
        <p class="sidebar-prose sidebar-principle-emphasis">${ev.principleCallout.body.replace(/\n/g, "<br />")}</p>
      </aside>`
          : ""
      }
      <hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${s.backgroundHeading}</h3>
      <p class="sidebar-prose">${ev.background}</p>
      ${
        ev.incident
          ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${ev.incident.heading}</h3>
      <p class="sidebar-prose">${ev.incident.body.replace(/\n/g, "<br />")}</p>`
          : ""
      }
      ${
        ev.warFactionCards
          ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${ev.warFactionCards.heading}</h3>
      <div class="sidebar-war-factions">
        ${ev.warFactionCards.sides
          .map(
            (side) => `<div class="sidebar-faction-card sidebar-faction-card--${side.variant ?? "primary"}">
          <p class="sidebar-faction-name">${side.nameKo}${
              side.nameEn
                ? `<span class="sidebar-faction-name-en" lang="en">${side.nameEn}</span>`
                : ""
            }</p>
          <ul class="sidebar-faction-nations">${side.nations.map((n) => `<li>${n}</li>`).join("")}</ul>
        </div>`
          )
          .join("")}
      </div>
      ${ev.warFactionCards.note ? `<p class="sidebar-prose sidebar-faction-note">${ev.warFactionCards.note}</p>` : ""}`
          : ""
      }
      ${
        (ev.development || ev.warChronology) && s.developmentHeading
          ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${s.developmentHeading}</h3>
      ${
        ev.warChronology
          ? `<div class="sidebar-war-chronology${
              ev.warChronology.layout === "vertical" ? " sidebar-war-chronology--vertical" : ""
            }" role="list">${ev.warChronology.phases
              .map(
                (phase) =>
                  `<article class="sidebar-war-chronology__item" role="listitem"><p class="sidebar-war-chronology__period">${phase.period}</p><p class="sidebar-prose sidebar-war-chronology__label">${phase.label}</p></article>`
              )
              .join("")}</div>`
          : ""
      }
      ${ev.development ? `<p class="sidebar-prose">${ev.development}</p>` : ""}`
          : ""
      }
      ${
        ev.description
          ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${s.descriptionHeading}</h3>
      <p class="sidebar-prose">${ev.description}</p>`
          : ""
      }
      ${
        ev.eraRelevance
          ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${ev.eraRelevance.heading}</h3>
      <p class="sidebar-prose">${ev.eraRelevance.body}</p>`
          : ""
      }
      ${
        ev.provisions
          ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${ev.provisions.heading}</h3>
      <ul class="sidebar-provisions-list">
        ${ev.provisions.items.map((item) => `<li class="sidebar-prose">${item}</li>`).join("")}
      </ul>`
          : ""
      }
      ${
        (ev.outcome || ev.treatyHighlights) && s.outcomeHeading
          ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${s.outcomeHeading}</h3>
      ${
        ev.treatyHighlights
          ? `<div class="sidebar-treaty-highlights">${ev.treatyHighlights.treaties
              .map(
                (treaty) => `<aside class="sidebar-patronage-callout sidebar-treaty-card">
          <h4 class="sidebar-treaty-title">${treaty.title}</h4>
          <ul class="sidebar-provisions-list">${treaty.items
            .map((item) => `<li class="sidebar-prose">${item}</li>`)
            .join("")}</ul>
        </aside>`
              )
              .join("")}</div>`
          : ""
      }
      ${ev.outcome ? `<p class="sidebar-prose">${ev.outcome.replace(/\n/g, "<br />")}</p>` : ""}`
          : ""
      }
      ${
        ev.aftermath
          ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${ev.aftermath.heading}</h3>
      <p class="sidebar-prose">${ev.aftermath.body}</p>`
          : ""
      }
      ${
        ev.significance
          ? `<hr class="sidebar-gold-divider" />
      <h3 class="sidebar-section-heading">${s.significanceHeading}</h3>
      ${
        ev.highlightCallout
          ? `<aside class="sidebar-patronage-callout sidebar-key-figures">
        <h3 class="sidebar-section-heading">${ev.highlightCallout.heading}</h3>
        <p class="sidebar-prose sidebar-principle-emphasis">${ev.highlightCallout.body}</p>
      </aside>`
          : ""
      }
      <p class="sidebar-prose">${ev.significance.replace(/\n/g, "<br />")}</p>
      ${
        ev.conceptCallout
          ? `<aside class="sidebar-patronage-callout sidebar-key-figures">
        <h3 class="sidebar-section-heading">${ev.conceptCallout.heading}</h3>
        <ul class="sidebar-provisions-list sidebar-concept-callout">
          ${ev.conceptCallout.items.map((item) => `<li class="sidebar-prose">${item}</li>`).join("")}
        </ul>
      </aside>`
          : ""
      }`
          : ""
      }
      <button type="button" class="sidebar-back-btn" id="sidebar-back">시대 개요로 돌아가기</button>
    </div>`;
  const back = document.getElementById("sidebar-back");
  back?.addEventListener("click", clearSelection);
}

const ROSE_PETALS =
  "M0 -4.2 C-1.1 -2.6 -2.2 -2.2 -2.5 -0.8 C-3.4 -1.6 -4.5 -0.6 -3.4 0.6 C-4.2 1.8 -2.8 2.8 -1.4 2.2 " +
  "C-0.3 4.2 0.3 4.2 1.4 2.2 C2.8 2.8 4.2 1.8 3.4 0.6 C4.5 -0.6 3.4 -1.6 2.5 -0.8 C2.2 -2.2 1.1 -2.6 0 -4.2 Z";

function sidebarRoseMarkup(variant) {
  const fill = variant === "lancaster" ? "#8B2E3A" : "#F3EDE0";
  const accent = variant === "lancaster" ? "#6B1828" : "#E5D9C8";
  return `<svg class="sidebar-house-rose" viewBox="-6 -6 12 12" aria-hidden="true"><g transform="scale(1.15)"><path fill="${fill}" stroke="#5C4033" stroke-width="0.4" d="${ROSE_PETALS}"/><path fill="${accent}" opacity="0.35" d="M0 -2.8 L0 -0.5 L-1.8 0.8 L0 1 L1.8 0.8 Z"/><circle cx="0" cy="0" r="1.15" fill="#C9A15B" stroke="#5C4033" stroke-width="0.32"/></g></svg>`;
}

const CARAVEL_SIZE = 70;
const SEAL_R = 35;
const STANDARD_ICON_SIZE = 46;
const STANDARD_SEAL_R = 35;

function markerMetrics(pageId) {
  if (pageId === "a") return { sealR: SEAL_R, iconSize: CARAVEL_SIZE };
  return { sealR: STANDARD_SEAL_R, iconSize: STANDARD_ICON_SIZE };
}

const COMPACT_1600_EVENT_ICON_PX = {
  "netherlands-independence-1648": 42,
  "peace-of-westphalia-1648": 42,
  "revocation-edict-nantes-1685": 42,
};

function iconSizeForEvent(ev) {
  const { iconSize } = markerMetrics(ev.pageId);
  if (ev.pageId === "c" && COMPACT_1600_EVENT_ICON_PX[ev.id] != null) {
    return COMPACT_1600_EVENT_ICON_PX[ev.id];
  }
  if (ev.pageId === "b" && ev.markerType === "ship" && ev.shipStyle === "victoria") return 52;
  if (ev.pageId === "c" && ev.markerType === "ship") return 52;
  return iconSize;
}
const CARAVEL_SCALE = CARAVEL_SIZE / 24;
const CARAVEL_CX = 16.5;
const CARAVEL_CY = 14.4;
const CARAVEL_TRANSFORM = `translate(${-CARAVEL_CX * CARAVEL_SCALE},${-CARAVEL_CY * CARAVEL_SCALE}) scale(${CARAVEL_SCALE})`;

function iconWrapClass(ev) {
  if (ev.markerType === "point") {
    const style = ev.pointStyle || "dot";
    return `map-event-marker__icon-wrap map-event-marker__icon-wrap--${style}`;
  }
  const style = ev.shipStyle || "caravel";
  return `map-event-marker__icon-wrap map-event-marker__icon-wrap--${style}`;
}

function appendCaravelIcon(parent) {
  const wrap = document.createElementNS("http://www.w3.org/2000/svg", "g");
  wrap.setAttribute("class", iconWrapClass({ shipStyle: "caravel" }));
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "g");
  icon.setAttribute("transform", CARAVEL_TRANSFORM);
  const paths = [
    "M6 18.2 L7.2 14.6 L24.8 14.6 L26 18.2 Q16 22.2 6 18.2 Z",
    "M8.5 14.5 L9.8 12 L22.2 12 L23.5 14.5 L8.5 14.5 Z",
    "M16 6.5 L23 12.5 L16.4 13.2 Z",
  ];
  paths.forEach((d) => {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("fill", "currentColor");
    p.setAttribute("d", d);
    icon.appendChild(p);
  });
  const mast = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  mast.setAttribute("x", "15.35");
  mast.setAttribute("y", "5.2");
  mast.setAttribute("width", "0.75");
  mast.setAttribute("height", "9.2");
  mast.setAttribute("fill", "currentColor");
  icon.appendChild(mast);
  const wave = document.createElementNS("http://www.w3.org/2000/svg", "path");
  wave.setAttribute("fill", "none");
  wave.setAttribute("stroke", "currentColor");
  wave.setAttribute("stroke-width", "0.75");
  wave.setAttribute("stroke-linecap", "round");
  wave.setAttribute("opacity", "0.75");
  wave.setAttribute("d", "M4.5 23.2 Q8.5 21.2 12.5 22.8 T20.5 22.8 T28.5 23.2");
  icon.appendChild(wave);
  wrap.appendChild(icon);
  parent.appendChild(wrap);
}

const NAOS_SCALE = CARAVEL_SIZE / 28;
const NAOS_CX = 14;
const NAOS_CY = 14.5;
const NAOS_TRANSFORM = `translate(${-NAOS_CX * NAOS_SCALE},${-NAOS_CY * NAOS_SCALE}) scale(${NAOS_SCALE})`;

function el(name, attrs = {}, parent) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent?.appendChild(node);
  return node;
}

function appendSantaMariaIcon(parent) {
  const wrap = el("g", { class: iconWrapClass({ shipStyle: "santa-maria" }) }, parent);
  const icon = el("g", { transform: NAOS_TRANSFORM }, wrap);
  el(
    "path",
    {
      fill: "#8B5A3C",
      stroke: "#C9A15B",
      "stroke-width": "0.45",
      d: "M3 19.5 L5 15.5 L23 15.5 L25 19.5 Q14 22.8 3 19.5 Z",
    },
    icon
  );
  el("path", { fill: "#C9A15B", opacity: "0.35", d: "M6 17.5 L22 17.5 L23 19 L5 19 Z" }, icon);
  el("rect", { x: "7.85", y: "7.5", width: "0.55", height: "9", fill: "#5C4033" }, icon);
  el(
    "rect",
    { x: "6.2", y: "9", width: "3.8", height: "3.2", fill: "#F3EDE0", stroke: "#D8CFC0", "stroke-width": "0.25" },
    icon
  );
  el("rect", { x: "13.75", y: "3.8", width: "0.6", height: "12.8", fill: "#5C4033" }, icon);
  el(
    "rect",
    { x: "10.8", y: "5.2", width: "6.8", height: "6.2", fill: "#F3EDE0", stroke: "#D8CFC0", "stroke-width": "0.28" },
    icon
  );
  el("rect", { x: "13.55", y: "5.4", width: "1.3", height: "5.8", fill: "#9B2D30", opacity: "0.95" }, icon);
  el("rect", { x: "11.1", y: "7.5", width: "6.2", height: "0.95", fill: "#9B2D30", opacity: "0.95" }, icon);
  el("rect", { x: "19.6", y: "9", width: "0.5", height: "7.2", fill: "#5C4033" }, icon);
  el(
    "rect",
    { x: "18.1", y: "10", width: "3.2", height: "2.8", fill: "#F3EDE0", stroke: "#D8CFC0", "stroke-width": "0.22" },
    icon
  );
  el("path", { stroke: "#C9A15B", "stroke-width": "0.4", d: "M25 16.5 L27.5 15.8" }, icon);
  el(
    "path",
    {
      fill: "none",
      stroke: "#C9A15B",
      "stroke-width": "0.65",
      "stroke-linecap": "round",
      opacity: "0.8",
      d: "M2 21.8 Q7 20 12 21.4 T22 21.4 T27 21.8",
    },
    icon
  );
}

const GABRIEL_SCALE = CARAVEL_SIZE / 26;
const GABRIEL_CX = 16.5;
const GABRIEL_CY = 15.2;
const GABRIEL_TRANSFORM = `translate(${-GABRIEL_CX * GABRIEL_SCALE},${-GABRIEL_CY * GABRIEL_SCALE}) scale(${GABRIEL_SCALE})`;

function appendSaoGabrielIcon(parent) {
  const wrap = el("g", { class: iconWrapClass({ shipStyle: "sao-gabriel" }) }, parent);
  const icon = el("g", { transform: GABRIEL_TRANSFORM }, wrap);
  const paths = [
    ["path", { fill: "currentColor", d: "M3.5 19.5 L5.2 14.8 L24.8 14.8 L26.5 19.5 Q16 23.2 3.5 19.5 Z" }],
    ["path", { fill: "currentColor", opacity: "0.88", d: "M6 16.2 L7.5 14.9 L23.5 14.9 L25 16.2 L24.2 17.8 L5.8 17.8 Z" }],
    ["rect", { x: "7.5", y: "7.8", width: "0.65", height: "8.2", fill: "currentColor" }],
    ["path", { fill: "currentColor", d: "M7.9 8.8 L7.9 14.8 L11.8 15.1 L7.9 8.8 Z" }],
    ["rect", { x: "14.2", y: "3.5", width: "0.7", height: "12.8", fill: "currentColor" }],
    ["path", { fill: "currentColor", d: "M14.6 5 L14.6 15.2 Q18.5 13.8 21.2 11.2 L14.6 5 Z" }],
    ["path", { fill: "currentColor", opacity: "0.92", d: "M14.7 5.4 L20.5 10.5 L14.8 12.8 L14.7 5.4 Z" }],
    ["rect", { x: "20.5", y: "8.5", width: "0.55", height: "7.8", fill: "currentColor" }],
    ["path", { fill: "currentColor", d: "M20.85 9.5 L20.85 14.2 L23.8 14.5 L20.85 9.5 Z" }],
    ["path", { fill: "none", stroke: "currentColor", "stroke-width": "0.55", "stroke-linecap": "round", opacity: "0.85", d: "M21 10.2 Q22.8 11.6 23.6 13.4" }],
    ["path", { stroke: "currentColor", "stroke-width": "0.4", d: "M26.5 16.8 L28.8 16" }],
    ["path", { fill: "none", stroke: "currentColor", "stroke-width": "0.7", "stroke-linecap": "round", "stroke-linejoin": "round", opacity: "0.72", d: "M3 23.2 Q8 21.2 13 22.4 T23 22.4 T29 23.2" }],
    ["path", { fill: "none", stroke: "currentColor", "stroke-width": "0.5", "stroke-linecap": "round", opacity: "0.48", d: "M5 24.8 Q11 23.4 16.5 24.3 Q22 25.2 27.5 24.5" }],
  ];
  paths.forEach(([name, attrs]) => el(name, attrs, icon));
}

const SWORDS_SCALE = CARAVEL_SIZE / 24;
const SWORDS_CX = 12;
const SWORDS_CY = 12.5;
const SWORDS_TRANSFORM = `translate(${-SWORDS_CX * SWORDS_SCALE},${-SWORDS_CY * SWORDS_SCALE}) scale(${SWORDS_SCALE})`;

function swordBlade(icon, rot) {
  const g = el("g", { transform: rot }, icon);
  el(
    "path",
    {
      fill: "#E8E4DC",
      stroke: "#3D2818",
      "stroke-width": "0.45",
      "stroke-linejoin": "round",
      d: "M11.55 3.2 L12.45 3.2 L12.65 16.8 L11.35 16.8 Z",
    },
    g
  );
  el("path", { fill: "#F5F2EA", opacity: "0.55", d: "M11.7 4 L12.1 4 L12.2 14 L11.65 14 Z" }, g);
  el(
    "path",
    {
      fill: "#C9A15B",
      stroke: "#3D2818",
      "stroke-width": "0.35",
      d: "M10.4 16.6 L13.6 16.6 L13.2 18.4 L10.8 18.4 Z",
    },
    g
  );
  el(
    "rect",
    {
      x: "11.15",
      y: "18.2",
      width: "1.7",
      height: "2.4",
      rx: "0.2",
      fill: "#6B4423",
      stroke: "#3D2818",
      "stroke-width": "0.3",
    },
    g
  );
  el("circle", { cx: "12", cy: "21.1", r: "1.05", fill: "#C9A15B", stroke: "#3D2818", "stroke-width": "0.35" }, g);
}

function appendCrossedSwordsIcon(parent) {
  const wrap = el("g", { class: iconWrapClass({ markerType: "point", pointStyle: "crossed-swords" }) }, parent);
  const icon = el("g", { transform: SWORDS_TRANSFORM }, wrap);
  swordBlade(icon, "rotate(-38 12 12)");
  swordBlade(icon, "rotate(38 12 12)");
}

function heraldicRose(icon, fill, accent, x, y, scale) {
  const g = el("g", { transform: `translate(${x},${y}) scale(${scale})` }, icon);
  el("path", { fill, stroke: "#5C4033", "stroke-width": "0.35", d: ROSE_PETALS }, g);
  el("path", { fill: accent, opacity: "0.35", d: "M0 -2.8 L0 -0.5 L-1.8 0.8 L0 1 L1.8 0.8 Z" }, g);
  el("circle", { cx: "0", cy: "0", r: "1.15", fill: "#C9A15B", stroke: "#5C4033", "stroke-width": "0.3" }, g);
}

const ROSES_TRANSFORM = `translate(${-12 * (CARAVEL_SIZE / 24)},${-12.5 * (CARAVEL_SIZE / 24)}) scale(${CARAVEL_SIZE / 24})`;

function appendWarsOfRosesIcon(parent) {
  const wrap = el("g", { class: iconWrapClass({ markerType: "point", pointStyle: "wars-of-roses" }) }, parent);
  const icon = el("g", { transform: ROSES_TRANSFORM }, wrap);
  heraldicRose(icon, "#8B2E3A", "#6B1828", 7.2, 7.8, 1.05);
  heraldicRose(icon, "#F3EDE0", "#E5D9C8", 16.2, 16.4, 1.05);
}

const CATHEDRAL_TRANSFORM = `translate(${-12 * (CARAVEL_SIZE / 24)},${-13 * (CARAVEL_SIZE / 24)}) scale(${CARAVEL_SIZE / 24})`;

function appendGothicCathedralIcon(parent) {
  const wrap = el("g", { class: iconWrapClass({ markerType: "point", pointStyle: "gothic-cathedral" }) }, parent);
  const icon = el("g", { transform: CATHEDRAL_TRANSFORM }, wrap);
  el(
    "path",
    { fill: "#F3EDE0", stroke: "#4A3228", "stroke-width": "0.4", d: "M8 14.5 L12 10.5 L16 14.5 L16 17.5 L8 17.5 Z" },
    icon
  );
  el("path", { fill: "#D7B777", stroke: "#4A3228", "stroke-width": "0.38", d: "M4.5 18 L6.2 7.5 L7.8 18 Z" }, icon);
  el("path", { fill: "#F3EDE0", stroke: "#4A3228", "stroke-width": "0.32", d: "M5.6 9.5 L6.4 7.8 L7.2 9.5 Z" }, icon);
  el("path", { fill: "#D7B777", stroke: "#4A3228", "stroke-width": "0.38", d: "M16.2 18 L17.8 7.2 L19.5 18 Z" }, icon);
  el("path", { fill: "#F3EDE0", stroke: "#4A3228", "stroke-width": "0.32", d: "M17.4 9.2 L18.2 7.5 L19 9.2 Z" }, icon);
  el("path", { stroke: "#D7B777", "stroke-width": "0.45", d: "M12 9.8 L12 7.2 M11.2 8.2 L12.8 8.2" }, icon);
  el("circle", { cx: "12", cy: "13.2", r: "1.55", fill: "#3D2818", stroke: "#4A3228", "stroke-width": "0.35" }, icon);
  el("circle", { cx: "12", cy: "13.2", r: "0.55", fill: "#D7B777" }, icon);
  el(
    "path",
    { fill: "#3D2818", stroke: "#4A3228", "stroke-width": "0.32", d: "M10.6 17.5 L10.6 15.6 Q12 14.6 13.4 15.6 L13.4 17.5 Z" },
    icon
  );
  el("rect", { x: "7.5", y: "17.5", width: "9", height: "1.4", rx: "0.2", fill: "#D7B777", stroke: "#4A3228", "stroke-width": "0.3" }, icon);
}

function appendMarkerIcon(parent, ev, iconSize) {
  if (ev.markerType === "ship") {
    if (ev.shipStyle === "santa-maria") appendSantaMariaIcon(parent);
    else if (ev.shipStyle === "sao-gabriel") appendSaoGabrielIcon(parent);
    else if (ev.shipStyle === "victoria") appendVictoriaIcon(parent, iconSize);
    else if (ev.shipStyle === "east-india-galleon") appendEastIndiaGalleonIcon(parent, iconSize);
    else if (ev.shipStyle === "mayflower") appendMayflowerIcon(parent, iconSize);
    else appendCaravelIcon(parent);
    return;
  }
  switch (ev.pointStyle) {
    case "crossed-swords":
      appendCrossedSwordsIcon(parent);
      break;
    case "wars-of-roses":
      appendWarsOfRosesIcon(parent);
      break;
    case "gothic-cathedral":
      appendGothicCathedralIcon(parent);
      break;
    case "st-bartholomew-candle":
      appendStBartholomewCandleIcon(parent, iconSize);
      break;
    case "edict-of-nantes":
      appendEdictOfNantesIcon(parent, iconSize);
      break;
    case "armada-duel":
      appendArmadaDuelIcon(parent, iconSize);
      break;
    case "ninety-five-theses":
      appendNinetyFiveThesesIcon(parent, iconSize);
      break;
    case "royal-supremacy-crown":
      appendRoyalCrownIcon(parent, iconSize);
      break;
    case "jesuit-ihs":
      appendJesuitIHSIcon(parent, iconSize);
      break;
    case "trent-cathedral":
      appendTrentCathedralIcon(parent, iconSize);
      break;
    case "augsburg-peace":
      appendAugsburgPeaceIcon(parent, iconSize);
      break;
    case "act-of-uniformity":
      appendActOfUniformityIcon(parent, iconSize);
      break;
    case "huguenot-shield-swords":
      appendHuguenotShieldIcon(parent, iconSize);
      break;
    case "thirty-years-war":
      appendThirtyYearsWarIcon(parent, iconSize);
      break;
    case "westphalia-treaty":
      appendWestphaliaTreatyIcon(parent, iconSize);
      break;
    case "fontainebleau-revocation":
      appendFontainebleauRevocationIcon(parent, iconSize);
      break;
    case "dutch-independence":
      appendDutchIndependenceIcon(parent, iconSize);
      break;
    case "austrian-succession-crown":
      appendAustrianSuccessionCrownIcon(parent, iconSize);
      break;
    case "seven-years-war-shield":
      appendSevenYearsWarShieldIcon(parent, iconSize);
      break;
    default:
      break;
  }
}

function createArtworkMarker(ev, x, y) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  const selected = selectedEventId === ev.id;
  g.setAttribute("class", `map-artwork-marker${selected ? " map-artwork-marker--selected" : ""}`);
  g.setAttribute("transform", `translate(${x},${y})`);
  g.setAttribute("role", "button");
  g.setAttribute("tabindex", "0");
  g.setAttribute("aria-label", ev.title);
  const pinId = ev.artwork?.pinId ?? "botticelli-venus";
  const hitBox = artworkMarkerHitRect(pinId);
  const hit = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  hit.setAttribute("class", "map-event-marker__hit");
  hit.setAttribute("x", String(hitBox.x));
  hit.setAttribute("y", String(hitBox.y));
  hit.setAttribute("width", String(hitBox.width));
  hit.setAttribute("height", String(hitBox.height));
  const float = elPinFloat(g, ev.id);
  float.appendChild(hit);
  const stack = document.createElementNS("http://www.w3.org/2000/svg", "g");
  stack.setAttribute("class", "map-artwork-marker__stack");
  appendArtworkMapIcon(stack, pinId);
  float.appendChild(stack);
  const activate = (e) => {
    e.stopPropagation();
    setSelectedEvent(ev.id);
  };
  g.addEventListener("mouseenter", () => {
    hoveredEventId = ev.id;
    updateVoyageRouteOpacity();
    updateMapTooltips();
  });
  g.addEventListener("mouseleave", () => {
    if (hoveredEventId === ev.id) hoveredEventId = null;
    updateVoyageRouteOpacity();
    updateMapTooltips();
  });
  g.addEventListener("click", activate);
  g.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedEvent(ev.id);
    }
  });
  return g;
}

function createPersonIllustrationMarker(ev, x, y) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  const selected = selectedEventId === ev.id;
  g.setAttribute(
    "class",
    `map-person-illustration-marker${selected ? " map-person-illustration-marker--selected" : ""}`
  );
  g.setAttribute("transform", `translate(${x},${y})`);
  g.setAttribute("role", "button");
  g.setAttribute("tabindex", "0");
  g.setAttribute("aria-label", ev.title);

  const hit = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  hit.setAttribute("class", "map-event-marker__hit");
  hit.setAttribute("r", "30");
  const floatPI = elPinFloat(g, ev.id);
  floatPI.appendChild(hit);

  const stack = document.createElementNS("http://www.w3.org/2000/svg", "g");
  stack.setAttribute("class", "map-person-illustration-marker__stack");
  const illustration = ev.personArchive?.illustration ?? "peter-the-great";
  appendRococoMonarchIllustration(stack, illustration, 56);
  floatPI.appendChild(stack);

  const activate = (e) => {
    e.stopPropagation();
    setSelectedEvent(ev.id);
  };
  g.addEventListener("mouseenter", () => {
    hoveredEventId = ev.id;
    updateVoyageRouteOpacity();
    updateMapTooltips();
  });
  g.addEventListener("mouseleave", () => {
    if (hoveredEventId === ev.id) hoveredEventId = null;
    updateVoyageRouteOpacity();
    updateMapTooltips();
  });
  g.addEventListener("click", activate);
  g.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate(e);
    }
  });
  return g;
}

function createEventMarker(ev, x, y) {
  const { sealR } = markerMetrics(ev.pageId);
  const iconSize = iconSizeForEvent(ev);
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  const selected = selectedEventId === ev.id;
  g.setAttribute("class", `map-event-marker${selected ? " map-event-marker--selected" : ""}`);
  g.setAttribute("transform", `translate(${x},${y})`);
  g.setAttribute("role", "button");
  g.setAttribute("tabindex", "0");
  g.setAttribute("aria-label", ev.title);

  const hit = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  hit.setAttribute("class", "map-event-marker__hit");
  hit.setAttribute("r", String(sealR + 4));
  const floatEv = elPinFloat(g, ev.id);
  floatEv.appendChild(hit);

  const stack = document.createElementNS("http://www.w3.org/2000/svg", "g");
  stack.setAttribute("class", "map-event-marker__stack");

  appendMarkerIcon(stack, ev, iconSize);

  floatEv.appendChild(stack);

  const activate = (e) => {
    e.stopPropagation();
    setSelectedEvent(ev.id);
  };
  g.addEventListener("mouseenter", () => {
    hoveredEventId = ev.id;
    updateVoyageRouteOpacity();
    updateMapTooltips();
  });
  g.addEventListener("mouseleave", () => {
    if (hoveredEventId === ev.id) hoveredEventId = null;
    updateVoyageRouteOpacity();
    updateMapTooltips();
  });
  g.addEventListener("click", activate);
  g.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate(e);
    }
  });
  return g;
}

let voyageRoutesLayerEl = null;

function routeOpacity(routeId) {
  if (selectedEventId) return selectedEventId === routeId ? 1 : 0.2;
  if (hoveredEventId === routeId) return 1;
  return 0.6;
}

function updateVoyageRouteOpacity() {
  if (!voyageRoutesLayerEl) return;
  voyageRoutesLayerEl.querySelectorAll(".map-voyage-route").forEach((path) => {
    const id = path.getAttribute("data-event-id");
    path.style.opacity = String(routeOpacity(id));
  });
}

function appendVoyageRoutes(eventsLayer, events, pageId) {
  if (!mapProjection) return;
  const routesForPage = VOYAGE_ROUTES.filter((r) => r.pageId === pageId);
  if (routesForPage.length === 0) return;
  const byId = new Map(events.map((e) => [e.id, e]));
  const routesG = document.createElementNS("http://www.w3.org/2000/svg", "g");
  routesG.setAttribute("class", "map-voyage-routes");
  routesForPage.forEach((route) => {
    const ev = byId.get(route.eventId);
    if (!ev) return;
    const pts = [
      lonLatToSvg(ev.longitude, ev.latitude, mapProjection),
      ...(route.outward?.map((v) => lonLatToSvg(v.lon, v.lat, mapProjection)) ?? []),
    ];
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("class", "map-voyage-route");
    path.setAttribute("data-event-id", route.eventId);
    path.setAttribute("d", smoothPathThrough(pts));
    path.style.opacity = String(routeOpacity(route.eventId));
    routesG.appendChild(path);
  });
  voyageRoutesLayerEl = routesG;
  eventsLayer.appendChild(routesG);
}

function updateMapTooltips() {
  if (!eventsLayerEl) return;
  renderTooltipLayer(eventsLayerEl, hoveredEventId, mapGeoEventsById, mapPinPositions);
}

function updateMapEventsForPage() {
  if (!svg || !mapProjection) return;
  if (eventsLayerEl) {
    eventsLayerEl.remove();
    eventsLayerEl = null;
  }
  const pageId = YEAR_PAGE_IDS[year];
  const events = eventsForPage(pageId);
  if (events.length === 0) return;

  eventsLayerEl = document.createElementNS("http://www.w3.org/2000/svg", "g");
  eventsLayerEl.setAttribute("class", "map-events-layer");
  voyageRoutesLayerEl = null;
  appendVoyageRoutes(eventsLayerEl, events, pageId);
  appendReformationArchive(eventsLayerEl, events, pageId, selectedEventId, setSelectedEvent);
  const geoEvents = events.filter((ev) => ev.markerType !== "person-archive");
  mapPinPositions = [];
  mapGeoEventsById = new Map(geoEvents.map((ev) => [ev.id, ev]));
  [...geoEvents]
    .sort((a, b) => {
      const aSel = a.id === selectedEventId ? 1 : 0;
      const bSel = b.id === selectedEventId ? 1 : 0;
      return aSel - bSel;
    })
    .forEach((ev) => {
      const projected = lonLatToSvg(ev.longitude, ev.latitude, mapProjection);
      const { x, y } = resolveEventPinPosition(ev.id, projected.x, projected.y);
      mapPinPositions.push({ id: ev.id, x, y });
      if (ev.markerType === "artwork") {
        eventsLayerEl.appendChild(createArtworkMarker(ev, x, y));
      } else if (ev.markerType === "person-illustration") {
        eventsLayerEl.appendChild(createPersonIllustrationMarker(ev, x, y));
      } else {
        eventsLayerEl.appendChild(createEventMarker(ev, x, y));
      }
    });
  updateMapTooltips();
  svg.appendChild(eventsLayerEl);
}

function renderTimeline() {
  yearsEl.style.gridTemplateColumns = `repeat(${YEARS.length}, minmax(0, 1fr))`;
  yearsEl.innerHTML = "";
  YEARS.forEach((y) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `timeline-year-btn${y === year ? " is-active" : ""}`;
    btn.innerHTML = `<span class="timeline-year-label">${y}</span><span class="timeline-year-mark" aria-hidden></span>`;
    btn.addEventListener("click", () => setYear(y));
    yearsEl.appendChild(btn);
  });
}

function setYear(y) {
  year = clampYear(y);
  selectedEventId = null;
  hoveredEventId = null;
  applyYearTheme(shell, year);
  renderTimeline();
  renderSidebar();
  updateMapEventsForPage();
  requestAnimationFrame(syncMapColors);
}

function dragOffset() {
  return isDragging ? dragAccum * 0.15 : 0;
}

function applyDragVisual() {
  const o = `${dragOffset()}px`;
  yearsEl.style.transform = `translateX(${o})`;
  lineEl.style.transform = `translateY(-50%) translateX(${o})`;
}

track.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    if (wheelLock) return;
    wheelLock = true;
    const delta = e.deltaY > 0 || e.deltaX > 0 ? 1 : -1;
    setYear(stepYear(year, delta));
    setTimeout(() => {
      wheelLock = false;
    }, 320);
  },
  { passive: false }
);

track.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".timeline-year-btn")) return;
  dragStartX = e.clientX;
  dragAccum = 0;
  isDragging = true;
  track.classList.add("is-dragging");
  track.setPointerCapture(e.pointerId);
});

track.addEventListener("pointermove", (e) => {
  if (!isDragging || dragStartX === null) return;
  dragAccum = e.clientX - dragStartX;
  applyDragVisual();
});

function endDrag(e) {
  if (dragStartX !== null) {
    const steps = Math.round(-dragAccum / 64);
    if (steps !== 0) setYear(stepYear(year, steps));
  }
  dragStartX = null;
  dragAccum = 0;
  isDragging = false;
  track.classList.remove("is-dragging");
  applyDragVisual();
  if (e.pointerId !== undefined) track.releasePointerCapture(e.pointerId);
}

track.addEventListener("pointerup", endDrag);
track.addEventListener("pointercancel", endDrag);

async function loadMap() {
  let res = await fetch("./data/territoryPaths.json");
  if (!res.ok) {
    res = await fetch("../src/data/map/territoryPaths.json");
  }
  if (!res.ok) throw new Error(`Map load failed (${res.status})`);
  const data = await res.json();
  applyMapData(data);
}

function applyMapData(data) {
  const { meta, territories } = data;
  const wrap = svg.parentElement;
  if (wrap) {
    wrap.style.aspectRatio = `${meta.width} / ${meta.height}`;
  }
  svg.setAttribute("viewBox", meta.viewBox);
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");

  mapSeaEl = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  mapSeaEl.setAttribute("class", "map-sea");
  mapSeaEl.setAttribute("width", meta.width);
  mapSeaEl.setAttribute("height", meta.height);
  mapSeaEl.addEventListener("click", clearSelection);
  svg.appendChild(mapSeaEl);

  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("pointer-events", "none");
  mapLandEls = [];
  territories.forEach((t) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", t.path);
    path.setAttribute("stroke-width", MAP_BORDER);
    path.setAttribute("vector-effect", "non-scaling-stroke");
    path.setAttribute("class", "territory-land");
    mapLandEls.push(path);
    g.appendChild(path);
  });
  svg.appendChild(g);

  mapProjection = data.meta.projection ?? null;
  try {
    updateMapEventsForPage();
  } catch (err) {
    console.error("Map events layer failed", err);
  }
  syncMapColors();
}

applyYearTheme(shell, year);
renderTimeline();
renderSidebar();
loadMap().catch((err) => {
  console.error(err);
  if (svg) {
    svg.innerHTML = `<text x="20" y="40" fill="#333">지도 데이터 로드 실패</text>`;
  }
});