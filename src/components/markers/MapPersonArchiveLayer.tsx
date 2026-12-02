import { eventsForPage } from "../../data/historicalEvents";
import { MONARCH_ARCHIVE_LAYOUT } from "../../data/historicalEvents/monarchArchiveLayout";
import { REFORMATION_ARCHIVE_LAYOUT } from "../../data/historicalEvents/reformationArchiveLayout";
import { SOCIAL_CONTRACT_ARCHIVE_LAYOUT } from "../../data/historicalEvents/socialContractArchiveLayout";
import type { YearPageId } from "../../pages/yearPages";
import { MapPersonArchiveMarker } from "./MapPersonArchiveMarker";
import "./ReformationArchive.css";

interface MapPersonArchiveLayerProps {
  activePageId: YearPageId;
  selectedEventId: string | null;
  onSelectEvent: (id: string) => void;
}

const PAGE_ARCHIVE = {
  b: {
    className: "reformation-archive",
    ariaLabel: "종교개혁 인물 아카이브",
    layout: REFORMATION_ARCHIVE_LAYOUT,
    titleKo: "종교개혁",
    titleEn: "THE REFORMATION",
    ruleHalf: 58,
  },
  c: {
    className: "reformation-archive monarch-archive",
    ariaLabel: "유럽의 군주들 인물 아카이브",
    layout: MONARCH_ARCHIVE_LAYOUT,
    titleKo: "유럽의 군주들",
    titleEn: "MONARCHS OF EUROPE",
    ruleHalf: 72,
  },
  d: {
    className: "reformation-archive social-contract-archive",
    ariaLabel: "사회계약설 인물 아카이브",
    layout: SOCIAL_CONTRACT_ARCHIVE_LAYOUT,
    titleKo: "사회계약설",
    titleEn: "SOCIAL CONTRACT THEORY",
    ruleHalf: 72,
  },
} as const;

export function MapPersonArchiveLayer({
  activePageId,
  selectedEventId,
  onSelectEvent,
}: MapPersonArchiveLayerProps) {
  const config = PAGE_ARCHIVE[activePageId as keyof typeof PAGE_ARCHIVE];
  if (!config) return null;

  const { columnX, titleBlockY, portraitCenterYs } = config.layout;

  const figures = eventsForPage(activePageId)
    .filter((e) => e.markerType === "person-archive")
    .sort((a, b) => {
      const aSel = a.id === selectedEventId ? 1 : 0;
      const bSel = b.id === selectedEventId ? 1 : 0;
      if (aSel !== bSel) return aSel - bSel;
      return (a.mapSvgPosition?.y ?? 0) - (b.mapSvgPosition?.y ?? 0);
    });

  if (figures.length === 0) return null;

  const handleSelect = (id: string) => {
    if (selectedEventId === id) {
      onSelectEvent("");
    } else {
      onSelectEvent(id);
    }
  };

  return (
    <g className={config.className} aria-label={config.ariaLabel}>
      <g
        className="reformation-archive__title"
        transform={`translate(${columnX}, ${titleBlockY})`}
        pointerEvents="none"
      >
        <text className="reformation-archive__title-ko" y={0} textAnchor="middle">
          {config.titleKo}
        </text>
        <text className="reformation-archive__title-en" y={20} textAnchor="middle">
          {config.titleEn}
        </text>
        <line
          className="reformation-archive__title-rule"
          x1={-(config.ruleHalf ?? 72)}
          y1={30}
          x2={config.ruleHalf ?? 72}
          y2={30}
        />
      </g>

      {figures.map((ev, i) => {
        const y = ev.mapSvgPosition?.y ?? portraitCenterYs[i] ?? titleBlockY + 120;
        const x = ev.mapSvgPosition?.x ?? columnX;
        return (
          <MapPersonArchiveMarker
            key={ev.id}
            event={ev}
            x={x}
            y={y}
            selected={selectedEventId === ev.id}
            onSelect={handleSelect}
            onPointerHover={() => {}}
          />
        );
      })}
    </g>
  );
}

/** @deprecated use MapPersonArchiveLayer */
export const MapReformationArchiveLayer = MapPersonArchiveLayer;