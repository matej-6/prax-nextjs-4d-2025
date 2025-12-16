"use client";

import { removePlaylist } from "@/actions/playlists";

export function RemovePlaylistButton({ id }: { id: number }) {
  return (
    <button
      onClick={async () => {
        await removePlaylist(id);
      }}
      className="btn"
    >
      Remove
    </button>
  );
}
