"use client";

import { ReactNode } from "react";
import { fr } from "@codegouvfr/react-dsfr";
import { getAssetUrl } from "@codegouvfr/react-dsfr/tools/getAssetUrl";
import ovoid from "@codegouvfr/react-dsfr/dsfr/artwork/background/ovoid.svg";

type Props = {
  title: string;
  /** Small mention under the title, e.g. "Erreur 404". */
  code: string;
  lead: ReactNode;
  children?: ReactNode;
  actions: ReactNode;
  /** A DSFR pictogram (dsfr/artwork/pictograms/...), imported as an asset. */
  pictogram: string | { src: string };
};

/**
 * The DSFR "page d'erreur" template: text and actions on the left, a
 * pictogram on an ovoid background on the right (stacked on mobile).
 * https://www.systeme-de-design.gouv.fr/modeles/pages-d-erreurs
 */
export function ErrorPage({
  title,
  code,
  lead,
  children,
  actions,
  pictogram,
}: Props) {
  const ovoidUrl = getAssetUrl(ovoid);
  const pictogramUrl = getAssetUrl(pictogram);

  return (
    <div
      className={fr.cx(
        "fr-my-7w",
        "fr-mt-md-12w",
        "fr-mb-md-10w",
        "fr-grid-row",
        "fr-grid-row--gutters",
        "fr-grid-row--middle",
        "fr-grid-row--center"
      )}
    >
      <div className={fr.cx("fr-py-0", "fr-col-12", "fr-col-md-6")}>
        <h1>{title}</h1>
        <p className={fr.cx("fr-text--sm", "fr-mb-3w")}>{code}</p>
        <p className={fr.cx("fr-text--lead", "fr-mb-3w")}>{lead}</p>
        {children}
        {actions}
      </div>
      <div
        className={fr.cx(
          "fr-col-12",
          "fr-col-md-3",
          "fr-col-offset-md-1",
          "fr-px-6w",
          "fr-px-md-0",
          "fr-py-0"
        )}
      >
        <svg
          className={fr.cx("fr-responsive-img", "fr-artwork")}
          aria-hidden="true"
          width="160"
          height="200"
          viewBox="0 0 160 200"
        >
          <use
            className={fr.cx("fr-artwork-motif")}
            href={`${ovoidUrl}#artwork-motif`}
          />
          <use
            className={fr.cx("fr-artwork-background")}
            href={`${ovoidUrl}#artwork-background`}
          />
          <g transform="translate(40, 60)">
            <use
              className={fr.cx("fr-artwork-decorative")}
              href={`${pictogramUrl}#artwork-decorative`}
            />
            <use
              className={fr.cx("fr-artwork-minor")}
              href={`${pictogramUrl}#artwork-minor`}
            />
            <use
              className={fr.cx("fr-artwork-major")}
              href={`${pictogramUrl}#artwork-major`}
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
