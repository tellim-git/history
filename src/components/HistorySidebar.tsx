import { useEffect, useRef } from "react";
import { eventById } from "../data/historicalEvents";
import type { EraId } from "../themes/yearThemes";
import type { YearKey } from "../timeline/years";
import { SidebarOrnament } from "./SidebarOrnament";
import { EraOverview } from "./sidebar/EraOverview";
import { EventDetailView } from "./sidebar/EventDetailView";
import { PersonArchiveDetailView } from "./sidebar/PersonArchiveDetailView";
import { ArtworkDetailView } from "./sidebar/ArtworkDetailView";
import "./HistorySidebar.css";
import "./sidebar/SidebarPanels.css";

interface HistorySidebarProps {
  era: EraId;
  year: YearKey;
  selectedEventId: string | null;
  onBackToOverview: () => void;
}

export function HistorySidebar({
  era,
  year,
  selectedEventId,
  onBackToOverview,
}: HistorySidebarProps) {
  const event = eventById(selectedEventId);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [year, selectedEventId]);

  return (
    <aside className="history-sidebar" aria-label="역사 정보">
      <SidebarOrnament era={era} className="sidebar-ornament--tl" />
      <SidebarOrnament era={era} className="sidebar-ornament--tr" />
      <SidebarOrnament era={era} className="sidebar-ornament--bl" />
      <SidebarOrnament era={era} className="sidebar-ornament--br" />
      <div className="history-sidebar__scroll" ref={scrollRef}>
        {event ? (
          event.markerType === "artwork" ? (
            <ArtworkDetailView event={event} era={era} onBackToOverview={onBackToOverview} />
          ) : event.markerType === "person-archive" || event.markerType === "person-illustration" ? (
            <PersonArchiveDetailView event={event} era={era} onBackToOverview={onBackToOverview} />
          ) : (
            <EventDetailView event={event} era={era} onBackToOverview={onBackToOverview} />
          )
        ) : (
          <EraOverview year={year} era={era} />
        )}
      </div>
    </aside>
  );
}