import { Heart, Sparkles } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageProvider";
import SafeImage from "../ui/SafeImage";
export default function ArtistCard({ artist }) {
  const { music } = useLanguage();
  const showLogo = !artist.image && Boolean(artist.logo);
  return (
    <article className={`artist-card artist-${artist.id}`}>
      <div className={`artist-cover ${showLogo ? 'artist-logo-cover' : ''}`}>
        <SafeImage
          src={artist.image || artist.logo}
          alt={showLogo ? `Logo ${artist.name}` : artist.name}
          className={showLogo ? 'artist-logo-image' : undefined}
          fallback={
            <div className="artist-typography" aria-hidden="true">
              {artist.id === "exo" && <span className="exo-symbol" />}
              {artist.id === "nct" && (
                <span className="nct-pattern">
                  {artist.name}
                  <br />
                  {artist.name}
                  <br />
                  {artist.name}
                </span>
              )}
              {artist.id === "pandas" && (
                <>
                  <Heart className="panda-heart" fill="currentColor" />
                  <span className="panda-type">
                    {artist.coverLines?.[0] || artist.name}
                    <br />
                    <strong>{artist.coverLines?.[1]}</strong>
                  </span>
                </>
              )}
              {artist.id === "taylor" && (
                <>
                  <Sparkles className="taylor-sparkle" />
                  <span className="taylor-type">
                    {artist.coverLines?.[0] || artist.name}
                    <br />
                    <i>{artist.coverLines?.[1]}</i>
                  </span>
                </>
              )}
              {!["pandas", "taylor"].includes(artist.id) && (
                <strong>{artist.name}</strong>
              )}
            </div>
          }
        />
        {!artist.image && <span className="sleeve-label" aria-hidden="true">{music.collectionLabel}</span>}
      </div>
      <div className="artist-label">
        <h3>{artist.name}</h3>
        <p>{artist.note}</p>
        <Heart size={17} aria-hidden="true" />
      </div>
    </article>
  );
}
