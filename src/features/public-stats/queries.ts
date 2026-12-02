import { cacheLife, cacheTag } from "next/cache";

import { COLLECTIONS, getDb } from "@/lib/db/mongo";

import { PUBLIC_STATS_TAG } from "./tags";

/**
 * Nombre de salariés inscrits, calculé sur les données réelles : numéros WhatsApp distincts parmi
 * les inscriptions de la V1 (`ezimad_employees`) et les réservations. Une personne qui réserve deux fois
 * ou qui s'était déjà inscrite n'est comptée qu'une fois.
 * Retourne `null` si la base est indisponible : l'UI n'affiche alors aucun chiffre.
 */
export async function getRegisteredCount(): Promise<number | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PUBLIC_STATS_TAG);

  try {
    const [row] = await (await getDb())
      .collection(COLLECTIONS.employees)
      .aggregate<{ total: number }>([
        { $project: { _id: 0, phone: 1 } },
        { $unionWith: { coll: COLLECTIONS.reservations, pipeline: [{ $project: { _id: 0, phone: 1 } }] } },
        { $group: { _id: "$phone" } },
        { $count: "total" },
      ])
      .toArray();
    return row?.total ?? 0;
  } catch (error) {
    console.error("[ezimarket] getRegisteredCount failed", (error as Error).name);
    return null;
  }
}
