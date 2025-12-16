"use client";

import { removeSongFromPlaylist } from "@/actions/playlists";
import { useRouter } from "next/navigation";

type Props = {
  playlistId: number;
  songId: number;
};

export function RemovePlaylistSongButton({ playlistId, songId }: Props) {
  return (
    <button
      onClick={async () => {
        console.log("removing...");
        await removeSongFromPlaylist(playlistId, songId);
        console.log("removed song...");
      }}
      className="btn btn-xs"
    >
      Remove song
    </button>
  );
}
