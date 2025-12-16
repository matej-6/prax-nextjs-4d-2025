"use client";

import { removeAlbumById } from "@/actions/albums";

export function RemoveAlbumButton({ id }: { id: number }) {
  return (
    <button
      onClick={async () => {
        await removeAlbumById(id);
      }}
      className="btn btn-xs"
    >
      Delete album and songs
    </button>
  );
}
