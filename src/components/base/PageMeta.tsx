import Head from "next/head";
import React from "react";
import type { PageMetaView } from "@/content/seo";

// Every tag read by search engines and link previews, in one place (spec 003,
// contracts/public-surface.md). Each tag has a key so Next keeps a single occurrence.
// The title is one expression: React would otherwise write « <!-- --> » inside it (PR #9).
const PageMeta = ({ meta }: { meta: PageMetaView }) => (
  <Head>
    <title>{meta.title}</title>
    <meta key="description" name="description" content={meta.description} />
    {meta.noindex && <meta key="robots" name="robots" content="noindex" />}
    {meta.canonical && <link key="canonical" rel="canonical" href={meta.canonical} />}
    <meta key="og:type" property="og:type" content={meta.type} />
    <meta key="og:site_name" property="og:site_name" content={meta.siteName} />
    <meta key="og:locale" property="og:locale" content="fr_FR" />
    <meta key="og:title" property="og:title" content={meta.title} />
    <meta key="og:description" property="og:description" content={meta.description} />
    {meta.canonical && <meta key="og:url" property="og:url" content={meta.canonical} />}
    <meta key="og:image" property="og:image" content={meta.image.url} />
    <meta key="og:image:width" property="og:image:width" content="1200" />
    <meta key="og:image:height" property="og:image:height" content="630" />
    <meta key="og:image:type" property="og:image:type" content="image/png" />
    <meta key="og:image:alt" property="og:image:alt" content={meta.image.alt} />
    <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
    {meta.twitterCreator && (
      <meta key="twitter:creator" name="twitter:creator" content={meta.twitterCreator} />
    )}
    {meta.jsonLd && (
      <script
        key="json-ld"
        type="application/ld+json"
        // Escaping « < » keeps a « </script> » inside the content from closing the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c") }}
      />
    )}
  </Head>
);

export default PageMeta;
