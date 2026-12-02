import { useCallback, useState } from "react";
import { EuropeMap } from "./components/EuropeMap";
import { HistorySidebar } from "./components/HistorySidebar";
import { YearTimeline } from "./components/YearTimeline";
import { DEFAULT_YEAR, type YearKey } from "./timeline/years";
import { getYearPage } from "./pages/yearPages";
import { getYearTheme, themeStyle } from "./themes/yearThemes";
import "./styles/variables.css";
import "./styles/layout.css";
import "./styles/eraDecorations.css";
import "./styles/yearPage.css";

export default function App() {
  const [year, setYear] = useState<YearKey>(DEFAULT_YEAR);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const theme = getYearTheme(year);
  const page = getYearPage(year);

  const handleYearChange = useCallback((y: YearKey) => {
    setYear(y);
    setSelectedEventId(null);
  }, []);

  const handleSelectEvent = useCallback((id: string) => {
    setSelectedEventId(id || null);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedEventId(null);
  }, []);

  return (
    <div
      className="app-shell"
      data-era={theme.era}
      data-year={year}
      data-page-id={page.pageId}
      style={themeStyle(year)}
    >
      <header className="site-header">
        <div className="site-header__inner">
          <p className="site-era-caption">{theme.eraCaptionKo}</p>
          <h1 className="site-title">EUROPEAN HISTORY</h1>
          <p className="site-era-label" lang="en">
            {theme.label}
          </p>
          <div className="site-header-ornament" aria-hidden />
        </div>
      </header>
      <YearTimeline year={year} onYearChange={handleYearChange} />
      <div className="main-row">
        <div className="map-column">
          <EuropeMap
            activePageId={page.pageId}
            selectedEventId={selectedEventId}
            onSelectEvent={handleSelectEvent}
            onSeaClick={clearSelection}
          />
        </div>
        <div className="sidebar-column">
          <HistorySidebar
            era={theme.era}
            year={year}
            selectedEventId={selectedEventId}
            onBackToOverview={clearSelection}
          />
        </div>
      </div>
    </div>
  );
}