import type { HistoricalEvent } from "../../data/historicalEvents/types";
import { ActOfUniformityIconG } from "./ActOfUniformityIcon";
import { ArmadaDuelIconG } from "./ArmadaDuelIcon";
import { AugsburgPeaceIconG } from "./AugsburgPeaceIcon";
import { CaravelIconG } from "./CaravelIcon";
import { CrossedSwordsIconG } from "./CrossedSwordsIcon";
import { DutchIndependenceIconG } from "./DutchIndependenceIcon";
import { GothicCathedralIconG } from "./GothicCathedralIcon";
import { HuguenotShieldSwordsIconG } from "./HuguenotShieldSwordsIcon";
import { EdictOfNantesIconG } from "./EdictOfNantesIcon";
import { FontainebleauRevocationIconG } from "./FontainebleauRevocationIcon";
import { JesuitIHSIconG } from "./JesuitIHSIcon";
import { StBartholomewCandleIconG } from "./StBartholomewCandleIcon";
import { TrentCathedralIconG } from "./TrentCathedralIcon";
import { iconDisplaySizeForEvent } from "./iconDisplaySize";
import { markerMetricsForPage } from "./markerMetrics";
import { NinetyFiveThesesIconG } from "./NinetyFiveThesesIcon";
import { PointMarkerIcon } from "./PointMarkerIcon";
import { RoyalSupremacyCrownIconG } from "./RoyalSupremacyCrownIcon";
import { SantaMariaIconG } from "./SantaMariaIcon";
import { SaoGabrielIconG } from "./SaoGabrielIcon";
import { EastIndiaGalleonIconG } from "./EastIndiaGalleonIcon";
import { MayflowerIconG } from "./MayflowerIcon";
import { ThirtyYearsWarIconG } from "./ThirtyYearsWarIcon";
import { VictoriaIconG } from "./VictoriaIcon";
import { WarsOfRosesIconG } from "./WarsOfRosesIcon";
import { WestphaliaTreatyIconG } from "./WestphaliaTreatyIcon";
import { AustrianSuccessionCrownIconG } from "./AustrianSuccessionCrownIcon";
import { SevenYearsWarShieldIconG } from "./SevenYearsWarShieldIcon";
import { pinFloatMotionStyle } from "./pinFloatMotion";

function ShipIcon({ event, iconSize }: { event: HistoricalEvent; iconSize: number }) {
  switch (event.shipStyle) {
    case "santa-maria":
      return <SantaMariaIconG />;
    case "sao-gabriel":
      return <SaoGabrielIconG />;
    case "victoria":
      return <VictoriaIconG size={iconSize} />;
    case "east-india-galleon":
      return <EastIndiaGalleonIconG size={iconSize} />;
    case "mayflower":
      return <MayflowerIconG size={iconSize} />;
    default:
      return <CaravelIconG />;
  }
}

function PointIcon({ event, iconSize }: { event: HistoricalEvent; iconSize: number }) {
  if (event.pointStyle === "crossed-swords") {
    return <CrossedSwordsIconG />;
  }
  if (event.pointStyle === "wars-of-roses") {
    return <WarsOfRosesIconG />;
  }
  if (event.pointStyle === "gothic-cathedral") {
    return <GothicCathedralIconG />;
  }
  if (event.pointStyle === "st-bartholomew-candle") {
    return <StBartholomewCandleIconG size={iconSize} />;
  }
  if (event.pointStyle === "edict-of-nantes") {
    return <EdictOfNantesIconG size={iconSize} />;
  }
  if (event.pointStyle === "armada-duel") {
    return <ArmadaDuelIconG size={iconSize} />;
  }
  if (event.pointStyle === "ninety-five-theses") {
    return <NinetyFiveThesesIconG size={iconSize} />;
  }
  if (event.pointStyle === "royal-supremacy-crown") {
    return <RoyalSupremacyCrownIconG size={iconSize} />;
  }
  if (event.pointStyle === "jesuit-ihs") {
    return <JesuitIHSIconG size={iconSize} />;
  }
  if (event.pointStyle === "trent-cathedral") {
    return <TrentCathedralIconG size={iconSize} />;
  }
  if (event.pointStyle === "augsburg-peace") {
    return <AugsburgPeaceIconG size={iconSize} />;
  }
  if (event.pointStyle === "act-of-uniformity") {
    return <ActOfUniformityIconG size={iconSize} />;
  }
  if (event.pointStyle === "huguenot-shield-swords") {
    return <HuguenotShieldSwordsIconG size={iconSize} />;
  }
  if (event.pointStyle === "thirty-years-war") {
    return <ThirtyYearsWarIconG size={iconSize} />;
  }
  if (event.pointStyle === "westphalia-treaty") {
    return <WestphaliaTreatyIconG size={iconSize} />;
  }
  if (event.pointStyle === "fontainebleau-revocation") {
    return <FontainebleauRevocationIconG size={iconSize} />;
  }
  if (event.pointStyle === "dutch-independence") {
    return <DutchIndependenceIconG size={iconSize} />;
  }
  if (event.pointStyle === "austrian-succession-crown") {
    return <AustrianSuccessionCrownIconG size={iconSize} />;
  }
  if (event.pointStyle === "seven-years-war-shield") {
    return <SevenYearsWarShieldIconG size={iconSize} />;
  }
  return (
    <g className="map-event-marker__point">
      <PointMarkerIcon />
    </g>
  );
}

function iconWrapClass(event: HistoricalEvent): string {
  const base = "map-event-marker__icon-wrap";
  if (event.markerType === "ship") {
    const style = event.shipStyle ?? "caravel";
    return `${base} map-event-marker__icon-wrap--${style}`;
  }
  const style = event.pointStyle ?? "dot";
  return `${base} map-event-marker__icon-wrap--${style}`;
}

function markerHitRadius(event: HistoricalEvent, sealR: number): number {
  if (event.markerType === "ship" || (event.pointStyle && event.pointStyle !== "dot")) {
    return sealR + 4;
  }
  return 14;
}

interface MapEventMarkerProps {
  event: HistoricalEvent;
  x: number;
  y: number;
  selected: boolean;
  onSelect: (id: string) => void;
  onPointerHover?: (active: boolean) => void;
}

export function MapEventMarker({
  event,
  x,
  y,
  selected,
  onSelect,
  onPointerHover,
}: MapEventMarkerProps) {
  const { sealR } = markerMetricsForPage(event.pageId);
  const iconSize = iconDisplaySizeForEvent(event);
  const hitR = markerHitRadius(event, sealR);

  return (
    <g
      className={`map-event-marker${selected ? " map-event-marker--selected" : ""}`}
      transform={`translate(${x}, ${y})`}
      role="button"
      tabIndex={0}
      aria-label={event.title}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(event.id);
      }}
      onMouseEnter={() => onPointerHover?.(true)}
      onMouseLeave={() => onPointerHover?.(false)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(event.id);
        }
      }}
    >
      <g className="map-pin-float" style={pinFloatMotionStyle(event.id)}>
        <circle className="map-event-marker__hit" r={hitR} cx={0} cy={0} />

        <g className="map-event-marker__stack">
          <g className={iconWrapClass(event)}>
            {event.markerType === "ship" ? (
              <ShipIcon event={event} iconSize={iconSize} />
            ) : (
              <PointIcon event={event} iconSize={iconSize} />
            )}
          </g>
        </g>
      </g>
    </g>
  );
}