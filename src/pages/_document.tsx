import { Html, Head, Main, NextScript } from "next/document";
import { site } from "@/content/site";

// Runs before the first paint so the stored or system theme applies without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;var e=document.documentElement;e.classList.toggle("dark",d);e.style.colorScheme=d?"dark":"light"}catch(_){}})();`;

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Browser chrome matches the paper of each theme (spec 004 tokens). */}
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#F7F8FA" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#141B26" />
        {site.searchConsole?.googleVerification && (
          <meta name="google-site-verification" content={site.searchConsole.googleVerification} />
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
