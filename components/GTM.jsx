import Script from "next/script";

export default function GTMScript() {
  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=AW-11496689560"
        strategy="afterInteractive"
      />
      <Script id="google-ads" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'AW-11496689560');
        `}
      </Script>
    </>
  );
}
