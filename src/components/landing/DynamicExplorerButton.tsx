import React from "react";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://univiaschool.vercel.app";

function ExploreUniviaLinkInner(): React.ReactElement {
  return (
    <a
      className="button button--primary button--explore"
      href={APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      lang="fr"
    >
      Explorer UNIVIA
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (s&apos;ouvre dans un nouvel onglet)</span>
    </a>
  );
}

ExploreUniviaLinkInner.displayName = "ExploreUniviaLink";

export default React.memo(ExploreUniviaLinkInner);
