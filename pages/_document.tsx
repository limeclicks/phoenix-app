import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html>
      <Head>
        <link
          rel="stylesheet"
          href="https://use.typekit.net/njq2ndz.css"
          crossOrigin="anonymous"
        />
                  {/* <script
            dangerouslySetInnerHTML={{
              __html: `
                var _iub = _iub || [];
                _iub.csConfiguration = {"askConsentAtCookiePolicyUpdate":true,"enableLgpd":true,"enableTcf":true,"enableUspr":true,"floatingPreferencesButtonDisplay":"anchored-center-right","googleAdditionalConsentMode":true,"lang":"en","perPurposeConsent":true,"siteId":3174259,"tcfPurposes":{"2":"consent_only","3":"consent_only","4":"consent_only","5":"consent_only","6":"consent_only","7":"consent_only","8":"consent_only","9":"consent_only","10":"consent_only"},"usprApplies":true,"cookiePolicyId":21048657, "banner":{ "acceptButtonCaptionColor":"#FFFFFF","acceptButtonColor":"#0073CE","acceptButtonDisplay":true,"backgroundColor":"#FFFFFF","closeButtonDisplay":false,"customizeButtonCaptionColor":"#4D4D4D","customizeButtonColor":"#DADADA","customizeButtonDisplay":true,"explicitWithdrawal":true,"fontSizeBody":"12px","listPurposes":true,"position":"float-center","rejectButtonCaptionColor":"#FFFFFF","rejectButtonColor":"#0073CE","rejectButtonDisplay":true,"showPurposesToggles":true,"textColor":"#000000" }};
              `,
            }}
          />
          <script type="text/javascript" src="//cdn.iubenda.com/cs/tcf/stub-v2.js" async />
          <script type="text/javascript" src="//cdn.iubenda.com/cs/tcf/safe-tcf-v2.js" async />
          <script type="text/javascript" src="//cdn.iubenda.com/cs/gpp/stub.js" async />
          <script type="text/javascript" src="//cdn.iubenda.com/cs/iubenda_cs.js" async /> */}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
