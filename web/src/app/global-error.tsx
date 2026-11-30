"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect, useState } from "react";
import { fr } from "@codegouvfr/react-dsfr";
import { DsfrHead } from "@codegouvfr/react-dsfr/next-appdir/DsfrHead";
import { getHtmlAttributes } from "@codegouvfr/react-dsfr/next-appdir/getHtmlAttributes";
import { defaultColorScheme } from "@/modules/dsfr/defaultColorScheme";
import { ServerErrorBody } from "@/modules/errors/ServerErrorContent";

// Last-resort error page, shown when the root layout itself crashed: it
// replaces the whole document, so there is no session, no DSFR provider and
// no app header here. Keep it to static DSFR markup and the shared 500 block.
export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  const [reference, setReference] = useState(error.digest);

  useEffect(() => {
    setReference(Sentry.captureException(error) || error.digest);
  }, [error]);

  // Keep the theme react-dsfr already applied: React would drop these
  // attributes when swapping in this <html>, losing dark mode and tripping
  // react-dsfr's theme observer (it asserts `data-fr-theme` is set).
  const themeAttributes =
    typeof document === "undefined"
      ? {}
      : {
          "data-fr-theme":
            document.documentElement.getAttribute("data-fr-theme") ?? undefined,
          "data-fr-scheme":
            document.documentElement.getAttribute("data-fr-scheme") ??
            undefined,
        };

  return (
    <html
      {...getHtmlAttributes({ defaultColorScheme, lang: "fr" })}
      {...themeAttributes}
    >
      <head>
        <title>Erreur inattendue - L’assistant IA des SRDT</title>
        <DsfrHead />
      </head>
      <body>
        <header role="banner" className={fr.cx("fr-header")}>
          {/* Not in react-dsfr's typed class list, but used by its own Header. */}
          <div className="fr-header__body">
            <div className={fr.cx("fr-container")}>
              <div className={fr.cx("fr-header__body-row")}>
                <div className={fr.cx("fr-header__brand", "fr-enlarge-link")}>
                  <div className={fr.cx("fr-header__brand-top")}>
                    <div className={fr.cx("fr-header__logo")}>
                      <p className={fr.cx("fr-logo")}>
                        République
                        <br />
                        Française
                      </p>
                    </div>
                  </div>
                  <div className={fr.cx("fr-header__service")}>
                    {/* A plain link on purpose: a full reload rebuilds the
                        broken root layout from scratch. */}
                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                    <a href="/" title="Accueil - L’assistant IA des SRDT">
                      <p className={fr.cx("fr-header__service-title")}>
                        L’assistant IA des SRDT
                      </p>
                    </a>
                    <p className={fr.cx("fr-header__service-tagline")}>
                      Direction générale du travail
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main className={fr.cx("fr-container")}>
          {/* A full reload: the root layout is broken, re-rendering in place
              would most likely fail again. */}
          <ServerErrorBody
            onRetry={() => window.location.reload()}
            reference={reference}
          />
        </main>
      </body>
    </html>
  );
}
