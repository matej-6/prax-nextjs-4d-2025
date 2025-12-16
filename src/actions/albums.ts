"use server";

import { getDb } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function removeAlbumById(albumId: number) {
  const db = getDb();

  const songs = await db
    .selectFrom("songs")
    .where("album_id", "=", albumId)
    .select("id")
    .execute();
  for (const song of songs) {
    await db
      .deleteFrom("playlists_songs")
      .where("song_id", "=", song.id)
      .execute();
  }
  await db.deleteFrom("songs").where("album_id", "=", albumId).execute();
  await db.deleteFrom("albums").where("id", "=", albumId).execute();
  redirect("/");
}

export async function removeSongById(albumId: number, songId: number) {
  const db = getDb();

  await db
    .deleteFrom("playlists_songs")
    .where("song_id", "=", songId)
    .execute();

  await db.deleteFrom("songs").where("id", "=", songId).execute();

  revalidatePath(`/album/${albumId}`);
}
