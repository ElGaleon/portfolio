import { useEffect, useState } from "react";

// ListenBrainz: free and open, public listens need no API key. Spotify is linked from its settings.
const USER = "elgaleon";

interface Track { name: string; artist: string; url?: string; cover?: string }

// The iTunes Search API is free and keyless: it fills the covers ListenBrainz does not have.
async function withCover(track: Track, signal: AbortSignal): Promise<Track> {
  if (track.cover) return track;
  try {
    const res = await fetch(`https://itunes.apple.com/search?media=music&entity=song&limit=1&term=${encodeURIComponent(`${track.artist} ${track.name}`)}`, { signal });
    const art = (await res.json()).results?.[0]?.artworkUrl100;
    return art ? { ...track, cover: art.replace("100x100", "300x300") } : track;
  } catch {
    return track;
  }
}

export function RecentTracks() {
  const [tracks, setTracks] = useState<Track[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.listenbrainz.org/1/user/${USER}/listens?count=3`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then(async (data) => {
        const listens = data?.payload?.listens;
        if (!Array.isArray(listens)) return;
        const base: Track[] = listens.map((l: any) => {
          const meta = l.track_metadata;
          const release = meta.mbid_mapping?.caa_release_mbid;
          return {
            name: meta.track_name,
            artist: meta.artist_name,
            url: meta.additional_info?.origin_url,
            cover: release ? `https://coverartarchive.org/release/${release}/front-250` : undefined,
          };
        });
        setTracks(base);
        setTracks(await Promise.all(base.map((t) => withCover(t, controller.signal))));
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  // No account yet or no data: the section simply does not render.
  if (!tracks.length) return null;
  return (
    <div className="recent-tracks">
      <div className="eyebrow"><span />Recently played</div>
      <ul>{tracks.map((track, i) => (
        <li key={i}>
          <a href={track.url} target="_blank" rel="noreferrer">
            {track.cover ? <span className="recent-media recent-cover"><img src={track.cover} alt="" loading="lazy" /></span> : <span className="recent-cover" />}
            <span className="recent-text"><strong>{track.name}</strong><span>{track.artist}</span></span>
          </a>
        </li>
      ))}</ul>
    </div>
  );
}
