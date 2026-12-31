import Script from "next/script";
import React from "react";
import { site, siteUrl } from "@/content/site";

// Umami Cloud tracker (spec 003, research R1 and R3): no cookie, loaded after hydration so
// it never delays the page. data-domains counts the production host only, so previews and
// local builds send nothing. Page views, internal navigations included, are automatic.
const Analytics = () => {
  const websiteId = site.analytics.websiteId;
  if (!websiteId) return null;
  return (
    <Script
      // Never the bare "umami" id: browsers expose elements by id on window, so window.umami would be
      // this tag and the tracker would skip defining window.umami.track (custom events lost).
      id="umami-tracker"
      src="https://cloud.umami.is/script.js"
      strategy="afterInteractive"
      data-website-id={websiteId}
      data-domains={new URL(siteUrl).hostname}
      data-exclude-hash="true"
      data-do-not-track="true"
    />
  );
};

export default Analytics;
