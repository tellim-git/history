import { artworkPublicSrc } from "../../assets/renaissanceArtworkAssets";

interface SidebarArtworkImageProps {
  fileName: string;
  variant?: "framed" | "sculpture";
  frameStyle?: "renaissance" | "baroque" | "rococo";
  alt: string;
}

export function SidebarArtworkImage({
  fileName,
  variant = "framed",
  frameStyle = "renaissance",
  alt,
}: SidebarArtworkImageProps) {
  const src = artworkPublicSrc(fileName);
  if (variant === "sculpture") {
    return (
      <figure className="sidebar-artwork-sculpture-figure">
        <img className="sidebar-artwork-sculpture-img" src={src} alt={alt} loading="lazy" decoding="async" />
        <span className="sidebar-artwork-sculpture-pedestal" aria-hidden />
      </figure>
    );
  }
  return (
    <figure className="sidebar-artwork-frame-figure">
      <div
        className={`sidebar-artwork-gold-frame${
          frameStyle === "baroque"
            ? " sidebar-artwork-gold-frame--baroque"
            : frameStyle === "rococo"
              ? " sidebar-artwork-gold-frame--rococo"
              : ""
        }`}
      >
        <div className="sidebar-artwork-gold-frame__mat">
          <img className="sidebar-artwork-gold-frame__img" src={src} alt={alt} loading="lazy" decoding="async" />
        </div>
      </div>
    </figure>
  );
}