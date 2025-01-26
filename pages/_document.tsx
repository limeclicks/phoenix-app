import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html>
      <Head>
        {/* Existing fonts/styles/scripts */}
        <link
          rel="stylesheet"
          href="https://use.typekit.net/njq2ndz.css"
          crossOrigin="anonymous"
        />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-WW4B9PFP0V"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-WW4B9PFP0V');
            `,
          }}
        />

        {/* FirstPromoter inline script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w) {
                w.fpr = w.fpr || function() {
                  w.fpr.q = w.fpr.q || [];
                  w.fpr.q[arguments[0] === 'set' ? 'unshift' : 'push'](arguments);
                };
              })(window);
              fpr("init", { cid: "tko09p0q" });
              fpr("click");
            `,
          }}
        />

        {/* FirstPromoter external script */}
        <script
          src="https://cdn.firstpromoter.com/fpr.js"
          async
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
