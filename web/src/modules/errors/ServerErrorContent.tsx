"use client";

import { useState } from "react";
import { fr } from "@codegouvfr/react-dsfr";
import { Button } from "@codegouvfr/react-dsfr/Button";
import { ButtonsGroup } from "@codegouvfr/react-dsfr/ButtonsGroup";
import technicalErrorPictogram from "@codegouvfr/react-dsfr/dsfr/artwork/pictograms/system/technical-error.svg";
import { useAuth } from "@/hooks/use-auth";
import { LayoutWrapper } from "@/modules/layout/LayoutWrapper";
import { SUPPORT_URL } from "@/constants";
import { ErrorPage } from "./ErrorPage";
import styles from "./Errors.module.css";

type Props = {
  onRetry: () => void;
  /** Sentry event id (or Next digest) the support team can look up. */
  reference?: string;
};

type BodyProps = Props & {
  /** Mentions the saved conversations: only makes sense once signed in. */
  signedIn?: boolean;
};

function CopyReference({ reference }: { reference: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
    } catch {
      // Clipboard blocked: the reference stays visible to copy by hand.
    }
  };

  return (
    <div className={styles.reference}>
      <p className={fr.cx("fr-text--sm")}>
        Référence de l’erreur&nbsp;: <code>{reference}</code>
      </p>
      <Button
        size="small"
        priority="tertiary no outline"
        iconId={copied ? "fr-icon-check-line" : "fr-icon-clipboard-line"}
        onClick={copy}
      >
        {copied ? "Copiée" : "Copier"}
      </Button>
    </div>
  );
}

/**
 * The 500 block alone, without the app layout: `global-error` renders it
 * when the root layout itself crashed (no session, so the neutral wording).
 */
export function ServerErrorBody({ onRetry, reference, signedIn }: BodyProps) {
  return (
    <ErrorPage
      title="Erreur inattendue"
      code="Erreur 500"
      lead="Désolé, le service rencontre un problème. Nous travaillons à le résoudre le plus rapidement possible."
      pictogram={technicalErrorPictogram}
      actions={
        <ButtonsGroup
          inlineLayoutWhen="md and up"
          buttons={[
            {
              children: "Réessayer",
              iconId: "fr-icon-refresh-line",
              onClick: onRetry,
            },
            {
              children: "Retour à l’accueil",
              priority: "secondary",
              linkProps: { href: "/" },
            },
            {
              children: "Contacter le support",
              priority: "tertiary",
              iconId: "fr-icon-external-link-line",
              iconPosition: "right",
              linkProps: {
                href: SUPPORT_URL,
                target: "_blank",
                rel: "noopener noreferrer",
              },
            },
          ]}
        />
      }
    >
      <p className={fr.cx("fr-text--sm", "fr-mb-3w")}>
        {signedIn && (
          <>
            Vos conversations enregistrées ne sont pas perdues&nbsp;: vous les
            retrouverez depuis l’accueil.
            <br />
          </>
        )}
        Essayez de réessayer ou revenez un peu plus tard. Si le problème
        persiste, contactez le support en indiquant la référence ci-dessous.
      </p>
      {reference && <CopyReference reference={reference} />}
    </ErrorPage>
  );
}

/**
 * 500 page, between the app header and footer (whose sign-out button
 * already follows the session). No history sidebar on purpose: if the crash
 * comes from the conversation screen, rendering it again here could crash
 * the error page too.
 */
export function ServerErrorContent(props: Props) {
  const { isAuthenticated } = useAuth();

  return (
    <LayoutWrapper>
      <ServerErrorBody {...props} signedIn={isAuthenticated} />
    </LayoutWrapper>
  );
}
