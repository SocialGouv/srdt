"use client";

import { fr } from "@codegouvfr/react-dsfr";
import { ButtonsGroup } from "@codegouvfr/react-dsfr/ButtonsGroup";
import searchPictogram from "@codegouvfr/react-dsfr/dsfr/artwork/pictograms/digital/search.svg";
import { useAuth } from "@/hooks/use-auth";
import { LayoutWrapper } from "@/modules/layout/LayoutWrapper";
import { ChatHistory } from "@/modules/chat/ChatHistory";
import { useSidebarNav } from "@/modules/chat/useSidebarNav";
import { SUPPORT_URL } from "@/constants";
import chatStyles from "@/modules/chat/Chat.module.css";
import { ErrorPage } from "./ErrorPage";
import styles from "./Errors.module.css";

const TITLE = "Page non trouvée";
const CODE = "Erreur 404";
const LEAD =
  "La page que vous cherchez est introuvable. Excusez-nous pour la gêne occasionnée.";
const CHECK_ADDRESS =
  "Si vous avez saisi l’adresse dans votre navigateur, vérifiez qu’elle est correcte. La page n’est peut-être plus disponible.";

const supportLink = (
  <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">
    Signalez-le au support
  </a>
);

/**
 * Signed in: the error sits inside the app shell (history sidebar on the
 * left, like the FAQ and Nouveautés pages), so the user keeps their
 * conversations, a new conversation, the FAQ and the Nouveautés at hand.
 */
function NotFoundInApp() {
  const sidebar = useSidebarNav();

  return (
    <div
      className={`${chatStyles.chatContainer} ${chatStyles.chatContainerEmpty}`}
    >
      <ChatHistory {...sidebar} currentConversationId="" />

      <div className={chatStyles.chatMainContent}>
        <div className={styles.card}>
          <ErrorPage
            title={TITLE}
            code={CODE}
            lead={LEAD}
            pictogram={searchPictogram}
            actions={
              <ButtonsGroup
                inlineLayoutWhen="md and up"
                buttons={[
                  {
                    children: "Poser une nouvelle question",
                    iconId: "fr-icon-add-line",
                    onClick: sidebar.onNewConversation,
                  },
                  {
                    children: "Consulter l’aide",
                    priority: "secondary",
                    linkProps: { href: "/faq" },
                  },
                ]}
              />
            }
          >
            <p className={fr.cx("fr-text--sm", "fr-mb-5w")}>
              {CHECK_ADDRESS}
              <br />
              Vos conversations sont toujours accessibles dans le panneau de
              gauche. Un lien vous a mené ici par erreur&nbsp;? {supportLink}.
            </p>
          </ErrorPage>
        </div>
      </div>
    </div>
  );
}

/**
 * Signed out: the plain DSFR template, with no trace of the signed-in app
 * (no sidebar, no conversation history). The home page is the sign-in page.
 */
function NotFoundSignedOut() {
  return (
    <ErrorPage
      title={TITLE}
      code={CODE}
      lead={LEAD}
      pictogram={searchPictogram}
      actions={
        <ButtonsGroup
          inlineLayoutWhen="md and up"
          buttons={[
            {
              children: "Retour à l’accueil",
              linkProps: { href: "/" },
            },
          ]}
        />
      }
    >
      <p className={fr.cx("fr-text--sm", "fr-mb-5w")}>
        {CHECK_ADDRESS}
        <br />
        Pour utiliser l’assistant, connectez-vous depuis la page d’accueil. Un
        lien vous a mené ici par erreur&nbsp;? {supportLink}.
      </p>
    </ErrorPage>
  );
}

export function NotFoundContent() {
  // While the session loads, LayoutWrapper's AuthorizationCheck covers the
  // page with its "Chargement..." overlay, so the signed-out version never
  // flashes for a signed-in user. One LayoutWrapper for both versions: only
  // its width changes when the session resolves, nothing remounts.
  const { isAuthenticated } = useAuth();

  return (
    <LayoutWrapper fullWidth={isAuthenticated}>
      {isAuthenticated ? <NotFoundInApp /> : <NotFoundSignedOut />}
    </LayoutWrapper>
  );
}
