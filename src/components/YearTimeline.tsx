import { useCallback, useRef, useState } from "react";
import {
  TIMELINE_YEARS,
  type YearKey,
  stepYear,
} from "../timeline/years";
import "./YearTimeline.css";

interface YearTimelineProps {
  year: YearKey;
  onYearChange: (year: YearKey) => void;
}

export function YearTimeline({ year, onYearChange }: YearTimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const dragAccum = useRef(0);
  const [isDragging, setIsDragging] = useState(false);
  const wheelLock = useRef(false);

  const activeIndex = TIMELINE_YEARS.indexOf(year);

  const goStep = useCallback(
    (delta: number) => {
      onYearChange(stepYear(year, delta));
    },
    [year, onYearChange]
  );

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      if (wheelLock.current) return;
      wheelLock.current = true;
      const delta = e.deltaY > 0 || e.deltaX > 0 ? 1 : -1;
      goStep(delta);
      window.setTimeout(() => {
        wheelLock.current = false;
      }, 320);
    },
    [goStep]
  );

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest(".timeline-year-btn")) return;
    dragStartX.current = e.clientX;
    dragAccum.current = 0;
    setIsDragging(true);
    trackRef.current?.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging || dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragAccum.current = dx;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current !== null) {
      const steps = Math.round(-dragAccum.current / 64);
      if (steps !== 0) {
        onYearChange(stepYear(year, steps));
      }
    }
    dragStartX.current = null;
    dragAccum.current = 0;
    setIsDragging(false);
    trackRef.current?.releasePointerCapture(e.pointerId);
  };

  const dragOffset = isDragging ? dragAccum.current * 0.15 : 0;

  return (
    <nav className="year-timeline" aria-label="연도 선택">
      <div
        ref={trackRef}
        className={`timeline-track ${isDragging ? "is-dragging" : ""}`}
        onWheel={handleWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className="timeline-line"
          style={{ transform: `translateY(-50%) translateX(${dragOffset}px)` }}
          aria-hidden
        />
        <div
          className="timeline-years"
          style={{
            transform: `translateX(${dragOffset}px)`,
            gridTemplateColumns: `repeat(${TIMELINE_YEARS.length}, minmax(0, 1fr))`,
          }}
        >
          {TIMELINE_YEARS.map((y, index) => (
            <button
              key={y}
              type="button"
              className={`timeline-year-btn ${y === year ? "is-active" : ""}`}
              style={{ "--year-index": index } as React.CSSProperties}
              onClick={() => onYearChange(y)}
              aria-current={y === year ? "step" : undefined}
            >
              <span className="timeline-year-label">{y}</span>
              <span className="timeline-year-mark" aria-hidden />
            </button>
          ))}
        </div>
        <div
          className="timeline-active-glow"
          style={{
            transform: `translateX(calc(${activeIndex} * (100% / ${TIMELINE_YEARS.length}) + ${dragOffset}px))`,
          }}
          aria-hidden
        />
      </div>
    </nav>
  );
}