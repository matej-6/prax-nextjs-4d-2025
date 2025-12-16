"use client";

import { removeSongById } from "@/actions/albums";

export function RemoveSongButton({
  albumId,
  songId,
}: {
  albumId: number;
  songId: number;
}) {
  return (
    <button
      onClick={async () => {
        await removeSongById(albumId, songId);
      }}
      className="btn btn-sm"
    >
      Remove
    </button>
  );
}
