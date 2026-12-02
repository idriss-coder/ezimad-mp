import { cn } from "cn";

import { COMMUNITY_GOAL } from "@/data/catalog";

const formatter = new Intl.NumberFormat("fr-FR");

/** 4 positions comme un afficheur : 124 → « 0124 ». */
const digits = (value: number) => String(value).padStart(4, "0");

/**
 * Compteur des inscrits, à la manière des pages « bientôt disponible » : nombre d'inscrits / total attendu
 * pour le lancement. La valeur vient toujours de la base : `null` = base indisponible, `undefined` = chargement.
 */
export function RegisteredCounter({ total }: { total: number | null | undefined }) {
  const loading = total === undefined;
  const known = typeof total === "number";

  return (
    <div aria-busy={loading || undefined}>
      <p className="sr-only">
        {loading
          ? "Chargement du compteur."
          : known
            ? `${formatter.format(total)} salariés inscrits sur ${formatter.format(COMMUNITY_GOAL)} attendus.`
            : "Compteur momentanément indisponible."}
      </p>
      <div aria-hidden className="flex flex-col items-center">
        <p className="flex items-baseline gap-2 font-bold tabular-nums sm:gap-3">
          <span
            className={cn("text-[clamp(3.25rem,14vw,5.5rem)] leading-[0.95]", known ? "text-counter" : "text-border")}
          >
            {known ? digits(total) : "----"}
          </span>
          <span className="text-[clamp(1.5rem,6vw,2.5rem)] leading-none text-muted-foreground">
            /&nbsp;{digits(COMMUNITY_GOAL)}
          </span>
        </p>
      </div>
      {!known && !loading && <p className="mt-3 text-sm text-muted-foreground">Compteur momentanément indisponible.</p>}
    </div>
  );
}
