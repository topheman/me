"use client";

import { useState } from "react";

const CV_LINKS = [
  {
    href: "./cv-christophe-rosset.pdf",
    hrefLang: "fr",
    label: "Download CV in French (pdf)",
  },
  {
    href: "./cv-christophe-rosset-en.pdf",
    hrefLang: "en",
    label: "Download CV in English (pdf)",
  },
];

/** Button that reveals the download links of the CV, in French and in English. */
export function ButtonCv({ className = "" }: { className?: string }) {
  const [showPdfLink, setShowPdfLink] = useState(false);

  const sharedClassName = `border-primary text-primary border rounded-full px-2 py-1 transition-opacity duration-300 hover:opacity-70 cursor-pointer text-xs ${className}`;

  if (showPdfLink) {
    return (
      <span className="inline-flex flex-wrap justify-center gap-2">
        {CV_LINKS.map(({ href, hrefLang, label }) => (
          <a
            key={href}
            href={href}
            hrefLang={hrefLang}
            title={label}
            className={sharedClassName}
            rel="nofollow noopener noreferrer"
            target="_blank"
          >
            {label}
          </a>
        ))}
      </span>
    );
  }

  return (
    <span onClick={() => setShowPdfLink(true)} className={sharedClassName}>
      Show CV pdf link
    </span>
  );
}
