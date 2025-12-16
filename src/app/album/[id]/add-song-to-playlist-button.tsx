"use client";

import { addSongToPlaylist } from "@/actions/playlists";
import { useState } from "react";

type Props = {
  playlists: {
    id: number;
    name: string;
  }[];
  songId: number;
};

export default function AddSongToPlaylistButton({ playlists, songId }: Props) {
  const [selectedPlaylist, setSelectedPlaylist] = useState<number>(
    playlists[0].id
  );

  return (
    <div className="flex items-center justify-center gap-x-1">
      <select
        className="select"
        onChange={(v) => {
          setSelectedPlaylist(parseInt(v.target.value));
        }}
        value={selectedPlaylist}
      >
        {playlists.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>

      <button
        onClick={async () => {
          await addSongToPlaylist(songId, selectedPlaylist);
        }}
        className="btn"
      >
        Add to playlist
      </button>
    </div>
  );
}
