import Link from "next/link";
import React from "react";
import SocialIcon from "@/components/base/SocialIcon";
import { track } from "@/components/analytics/track";
import { profile } from "@/content/profile";
import { site } from "@/content/site";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-rule">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-pencil md:flex-row md:px-6 lg:px-8">
        <ul className="flex gap-2">
          {profile.socials.map((social) => {
            const isMail = social.network === "email";
            return (
              <li key={social.network}>
                <Link
                  href={social.url}
                  aria-label={social.label}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noopener noreferrer"}
                  onClick={() => track({ name: "contact", canal: social.network, origine: "pied-de-page" })}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md text-graphite hover:text-ink"
                >
                  <SocialIcon network={social.network} />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex flex-col items-center gap-1 md:items-end">
          <p suppressHydrationWarning>
            © {year} {profile.displayName}. Tous droits réservés.
          </p>
          {/* Spec 003, FR-020: say in one sentence how the audience is measured. */}
          <p>{site.privacyNote}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
