"use client";

import { useState } from "react";
import type { Release } from "@/lib/content";

function SoundCloudPlayer({ track }: { track: Release }) {
  const url = new URL("https://w.soundcloud.com/player/");
  url.search = new URLSearchParams({
    url: track.url,
    auto_play: "false",
    show_reposts: "false",
    show_teaser: "false",
  }).toString();

  return <iframe title={`SoundCloud: ${track.title}`} src={url.href} height="166" width="100%" />;
}

export function TrackList({ tracks, labels }: {
  tracks: Release[];
  labels: { load: string; hide: string; open: string };
}) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <ul className="track-list">
      {tracks.map((track) => {
        const open = selected === track.id;

        return (
          <li key={track.id} id={track.id} className="track-entry">
            <div className="track-row">
              <div className="track-info">
                <h3>{track.title}</h3>
                {track.date && <time dateTime={track.date}>{track.date}</time>}
              </div>
              <div className="music-actions">
                <button
                  className="retro-button"
                  type="button"
                  aria-expanded={open}
                  aria-controls={`player-${track.id}`}
                  aria-label={`${open ? labels.hide : labels.load}: ${track.title}`}
                  onClick={() => setSelected(open ? null : track.id)}
                >
                  <span aria-hidden="true">{open ? "−" : "▸"}</span> {open ? labels.hide : labels.load}
                </button>
                <a href={track.url} aria-label={`${labels.open}: ${track.title}`}>{labels.open}</a>
              </div>
            </div>
            <div className="player" id={`player-${track.id}`} hidden={!open}>
              {open && <SoundCloudPlayer track={track} />}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
