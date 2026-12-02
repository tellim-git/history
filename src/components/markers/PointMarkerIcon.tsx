interface PointMarkerIconProps {
  className?: string;
}

/** Future land-based events (markerType: point) */
export function PointMarkerIcon({ className }: PointMarkerIconProps) {
  return (
    <circle className={className} cx="15" cy="15" r="5" fill="currentColor" />
  );
}