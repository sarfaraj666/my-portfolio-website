"use client";

import { useEffect } from "react";

const portfolioScripts = [
  "/portfolio/app.js?v=nextjs-portfolio",
  "/portfolio/enhancements.js?v=nextjs-portfolio",
  "/portfolio/footer-reveal.js?v=nextjs-portfolio",
  "/portfolio/whatsapp-swipe.js?v=nextjs-portfolio",
];

let portfolioScriptsPromise: Promise<void> | undefined;

function loadPortfolioScripts() {
  if (!portfolioScriptsPromise) {
    portfolioScriptsPromise = portfolioScripts.reduce<Promise<void>>(
      (previous, src) => previous.then(() => new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.async = false;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Unable to load ${src}`));
        document.body.append(script);
      })),
      Promise.resolve(),
    );
  }

  return portfolioScriptsPromise;
}

export default function PortfolioView({ markup }: { markup: string }) {
  useEffect(() => {
    void loadPortfolioScripts().catch((error: unknown) => {
      console.error("Portfolio interactions could not be loaded.", error);
    });
  }, []);

  return <div className="portfolio-entry" dangerouslySetInnerHTML={{ __html: markup }} />;
}
