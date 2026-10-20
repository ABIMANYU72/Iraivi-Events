import Script from "next/script";
import { features } from "@/config/features";
import { resolveTracking } from "@/lib/tracking";

// IDs are validated by shape before being placed in inline script text.
const SAFE_ID = /^[A-Za-z0-9_-]+$/;

const gtmSnippet = (id: string) =>
  `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!="dataLayer"?"&l="+l:"";j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;f.parentNode.insertBefore(j,f);})(window,document,"script","dataLayer","${id}");`;

const ga4Snippet = (id: string) =>
  `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${id}");`;

const claritySnippet = (id: string) =>
  `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${id}");`;

export function TrackingScripts() {
  const config = resolveTracking({
    isProduction: process.env.NODE_ENV === "production",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim(),
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID?.trim(),
    clarityId: process.env.NEXT_PUBLIC_CLARITY_ID?.trim(),
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim(),
    directGa4: features.DIRECT_GA4,
    directClarity: features.DIRECT_CLARITY,
  });
  const { gtmId, ga4Id, clarityId, gscVerification } = config;

  return (
    <>
      {gscVerification ? <meta name="google-site-verification" content={gscVerification} /> : null}
      {gtmId && SAFE_ID.test(gtmId) ? (
        <>
          <Script id="gtm" strategy="afterInteractive">
            {gtmSnippet(gtmId)}
          </Script>
          <noscript>
            <iframe
              title="Google Tag Manager"
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        </>
      ) : null}
      {ga4Id && SAFE_ID.test(ga4Id) ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
            strategy="afterInteractive"
          />
          <Script id="ga4" strategy="afterInteractive">
            {ga4Snippet(ga4Id)}
          </Script>
        </>
      ) : null}
      {clarityId && SAFE_ID.test(clarityId) ? (
        <Script id="clarity" strategy="afterInteractive">
          {claritySnippet(clarityId)}
        </Script>
      ) : null}
    </>
  );
}
