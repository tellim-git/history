import type { YearKey } from "../../timeline/years";
import type { YearPageId } from "../../pages/yearPages";

export type MarkerType =
  | "point"
  | "ship"
  | "person-archive"
  | "person-illustration"
  | "artwork";

export type RenaissanceArtworkPinId =
  | "botticelli-venus"
  | "leonardo-dual"
  | "van-eyck-arnolfini"
  | "donatello-david"
  | "michelangelo-triple"
  | "raphael-school-athens"
  | "titian-venus-urbino"
  | "bruegel-tower-babel";

export type BaroqueArtworkPinId =
  | "caravaggio-calling-matthew"
  | "rubens-descent-cross"
  | "rembrandt-night-watch"
  | "velazquez-las-meninas"
  | "vermeer-girl-pearl";

export type RococoArtworkPinId =
  | "boucher-pompadour"
  | "fragonard-swing"
  | "david-napoleon-alps";

export type ArtworkPinId = RenaissanceArtworkPinId | BaroqueArtworkPinId | RococoArtworkPinId;

export interface ArtworkWorkEntry {
  titleKo: string;
  titleEn: string;
  artistKo: string;
  artistEn: string;
  year: string;
  medium: string;
  style?: string;
  /** Interior location (fresco sites, etc.) */
  location?: string;
  description: string;
  traitTags: string[];
  /** Sidebar image file under public/assets/artworks */
  imageFile?: string;
  /** Map/sidebar: gold frame vs cutout sculpture */
  displayVariant?: "framed" | "sculpture";
}

export interface ArtworkPanel {
  pinId: ArtworkPinId;
  /** Map/sidebar gold frame tone */
  frameStyle?: "renaissance" | "baroque" | "rococo";
  work?: ArtworkWorkEntry;
  artistLifespan?: string;
  artistIntro?: string;
  works?: ArtworkWorkEntry[];
}

export type RococoMonarchIllustration =
  | "peter-the-great"
  | "catherine-ii"
  | "maria-theresa"
  | "frederick-ii";

export type PersonArchivePortrait =
  | "martin-luther"
  | "john-calvin"
  | "henry-viii"
  | "elizabeth-i"
  | "louis-xiv"
  | "philip-ii"
  | "thomas-hobbes"
  | "john-locke"
  | "jean-jacques-rousseau";

export type ShipStyle =
  | "caravel"
  | "santa-maria"
  | "sao-gabriel"
  | "victoria"
  | "east-india-galleon"
  | "mayflower";

export type PointStyle =
  | "dot"
  | "crossed-swords"
  | "wars-of-roses"
  | "gothic-cathedral"
  | "armada-duel"
  | "ninety-five-theses"
  | "royal-supremacy-crown"
  | "jesuit-ihs"
  | "trent-cathedral"
  | "augsburg-peace"
  | "act-of-uniformity"
  | "huguenot-shield-swords"
  | "st-bartholomew-candle"
  | "edict-of-nantes"
  | "thirty-years-war"
  | "westphalia-treaty"
  | "fontainebleau-revocation"
  | "dutch-independence"
  | "austrian-succession-crown"
  | "seven-years-war-shield";

export interface HistoricalEvent {
  id: string;
  era: YearKey;
  pageId: YearPageId;
  year: number;
  country: string;
  countryEnglish: string;
  title: string;
  personEnglish?: string;
  category: string;
  markerType: MarkerType;
  /** Visual variant when markerType is ship */
  shipStyle?: ShipStyle;
  /** Visual variant when markerType is point */
  pointStyle?: PointStyle;
  /** Pin display (WGS84); not used when mapSvgPosition is set */
  latitude: number;
  longitude: number;
  /** Fixed position in map SVG user units (Atlantic archive, etc.) */
  mapSvgPosition?: { x: number; y: number };
  archiveLabel?: { nameKo: string; nameEn: string; countryKo?: string };
  artwork?: ArtworkPanel;
  personArchive?: {
    kind?: "reformation" | "monarch" | "rococo-ruler" | "social-contract";
    portrait?: PersonArchivePortrait;
    illustration?: RococoMonarchIllustration;
    profile: {
      lifespan: string;
      representativeYear?: number;
      reignPeriod?: string;
      region?: string;
      country?: string;
      dynasty?: string;
      epithet?: string;
      reformationType?: string;
      majorWork?: string;
    };
    ideas?: Array<{ title: string; body: string }>;
    ideasHeading?: string;
    activities?: string[];
    activitiesHeading?: string;
    policies?: Array<{ title: string; yearLabel?: string; body: string; footnote?: string }>;
    policiesHeading?: string;
    keywordTags?: string[];
    panel: {
      mainTitle: string;
      mainTitleEn: string;
    };
  };
  actualLocation: string;
  isSymbolicLocation: boolean;
  tooltip: string;
  background: string;
  /** Optional middle section (e.g. war chronology) */
  development?: string;
  description: string;
  /** Optional section after main event (e.g. war outcome) */
  outcome?: string;
  incident?: {
    heading: string;
    body: string;
  };
  keyFigures?: {
    heading: string;
    figures: Array<{
      nameKo: string;
      nameEn: string;
      description: string;
    }>;
  };
  opposingForces?: {
    heading: string;
    sides: Array<{
      nameKo: string;
      nameEn?: string;
      body: string;
    }>;
  };
  /** Two-column faction cards (coalition nations). */
  warFactionCards?: {
    heading: string;
    note?: string;
    sides: Array<{
      nameKo: string;
      nameEn?: string;
      nations: string[];
      variant?: "primary" | "secondary";
    }>;
  };
  /** Individual treaty / settlement blocks (e.g. 1763 Paris & Hubertusburg). */
  treatyHighlights?: {
    heading?: string;
    treaties: Array<{ title: string; items: string[] }>;
  };
  significance: string;
  rivalHouses?: {
    heading: string;
    lancaster: { nameKo: string; nameEn: string };
    york: { nameKo: string; nameEn: string };
  };
  /** Optional callout (e.g. royal patronage) above main sections */
  patronage?: {
    heading: string;
    body: string;
  };
  /** Emphasized principle or motto (e.g. Peace of Augsburg). */
  principleCallout?: {
    heading: string;
    body: string;
  };
  /** Emphasis box placed immediately before the significance section */
  highlightCallout?: {
    heading: string;
    body: string;
  };
  /** Explains relevance on a later-era map (e.g. 1600 reference pin) */
  eraRelevance?: {
    heading: string;
    body: string;
  };
  provisions?: {
    heading: string;
    items: string[];
  };
  /** Compact phase list shown at the start of the development section */
  warChronology?: {
    layout?: "grid" | "vertical";
    phases: Array<{ period: string; label: string }>;
  };
  locationCallout?: {
    items: Array<{ label: string; value: string }>;
  };
  conceptCallout?: {
    heading: string;
    items: string[];
  };
  aftermath?: {
    heading: string;
    body: string;
  };
  sidebar: {
    subtitle: string;
    displayYear: number;
    title: string;
    /** Korean subtitle below main title */
    secondaryTitle?: string;
    personEnglish?: string;
    warPeriod?: string;
    /** Label paired with warPeriod (default: 전쟁 기간) */
    periodLabel?: string;
    backgroundHeading: string;
    developmentHeading?: string;
    descriptionHeading: string;
    outcomeHeading?: string;
    significanceHeading: string;
    /** Small label beside the display year (reference events on later maps) */
    yearContextLabel?: string;
  };
}