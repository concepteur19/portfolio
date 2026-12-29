import Link from "next/link";
import React from "react";
import SocialIcon from "@/components/base/SocialIcon";
import { profile } from "@/content/profile";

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
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md text-graphite hover:text-ink"
                >
                  <SocialIcon network={social.network} />
                </Link>
              </li>
            );
          })}
        </ul>
        <p suppressHydrationWarning>
          © {year} {profile.displayName}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
