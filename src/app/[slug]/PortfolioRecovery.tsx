import Script from "next/script";
import { recoveryMarkup } from "./recoveryMarkup";

export default function PortfolioRecovery() {
  return (
    <>
      <link rel="stylesheet" href="/portfolio-recovery/base.css" precedence="portfolio" />
      <link rel="stylesheet" href="/portfolio-recovery/robot.css" precedence="portfolio" />
      <link rel="stylesheet" href="/portfolio-recovery/guide.css" precedence="portfolio" />
      <div dangerouslySetInnerHTML={{ __html: recoveryMarkup.replace("<main ", "<main data-gradfolio-recovery=\"true\" ") }} />
      <Script src="/portfolio-recovery/robot.js" strategy="afterInteractive" />
      <Script src="/portfolio-recovery/guide.js" strategy="afterInteractive" />
    </>
  );
}
