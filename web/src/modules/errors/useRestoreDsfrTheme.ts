"use client";

import { useLayoutEffect } from "react";
import { useIsDark } from "@codegouvfr/react-dsfr/useIsDark";
import { defaultColorScheme } from "@/modules/dsfr/defaultColorScheme";

/**
 * When a page fails to render on the server, React rebuilds the whole
 * document on the client and resets the <html> attributes, wiping the theme
 * react-dsfr had set: the error page loses dark mode and react-dsfr's theme
 * observer throws ("Wrong assertion encountered"). Put the theme back.
 */
export function useRestoreDsfrTheme() {
  const { isDark } = useIsDark();

  useLayoutEffect(() => {
    const html = document.documentElement;
    if (!html.hasAttribute("data-fr-scheme")) {
      html.setAttribute(
        "data-fr-scheme",
        localStorage.getItem("scheme") ?? defaultColorScheme
      );
    }
    if (!html.hasAttribute("data-fr-theme")) {
      html.setAttribute("data-fr-theme", isDark ? "dark" : "light");
    }
  }, [isDark]);
}
