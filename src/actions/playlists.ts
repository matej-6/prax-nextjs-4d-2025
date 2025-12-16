"use server";

import { getDb } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function removeSongFromPlaylist(
  playlistId: number,
  songId: number
) {
  const db = getDb();

  await db
    .deleteFrom("playlists_songs")
    .where("playlist_id", "=", playlistId)
    .where("song_id", "=", songId)
    .execute();

  revalidatePath(`/playlist/${playlistId}`);
}

export async function removePlaylist(playlistId: number) {
  const db = getDb();

  await db
    .deleteFrom("playlists_songs")
    .where("playlist_id", "=", playlistId)
    .execute();

  await db.deleteFrom("playlists").where("id", "=", playlistId).execute();

  redirect("/playlists");
}

export async function addSongToPlaylist(songId: number, playlistId: number) {
  const db = getDb();

  const existingSong = await db
    .selectFrom("playlists_songs")
    .where("playlist_id", "=", playlistId)
    .where("song_id", "=", songId)
    .select("id")
    .execute();
  if (existingSong.length !== 0) {
    return;
  }

  await db
    .insertInto("playlists_songs")
    .values({ song_id: songId, playlist_id: playlistId })
    .execute();

  redirect(`/playlist/${playlistId}`);
}
