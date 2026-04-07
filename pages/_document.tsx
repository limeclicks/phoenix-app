import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html>
      <Head>
        {/* Preload TypeKit with font-display swap */}
        <link
          rel="preload"
          href="https://use.typekit.net/njq2ndz.css"
          as="style"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://use.typekit.net/njq2ndz.css"
          crossOrigin="anonymous"
        />
        {/* Slick Carousel Styles — non-render-blocking via preload + lazy apply */}
        <link
          rel="preload"
          href="//cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css"
          as="style"
        />
        <link
          rel="preload"
          href="//cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css"
          as="style"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              function loadSlickCSS(){
                var s1=document.createElement('link');s1.rel='stylesheet';s1.href='//cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css';document.head.appendChild(s1);
                var s2=document.createElement('link');s2.rel='stylesheet';s2.href='//cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css';document.head.appendChild(s2);
              }
              if(document.readyState==='complete')loadSlickCSS();
              else window.addEventListener('load',loadSlickCSS);
            `,
          }}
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

        {/* HelpCrunch settings */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var subdomain = window.location.hostname.split('.')[0];
                var appId = subdomain === 'portal'
                  ? '7ab7d67f-f2a5-4bf6-8c05-c3e6cac33885'
                  : 'a5bb0a39-6bb8-496b-85bb-1d239c33061b';
                window.helpcrunchSettings = {
                  organization: 'audiosocket',
                  appId: appId,
                };
              })();
            `,
          }}
        />

        {/* HelpCrunch loader */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d){
                var hS=w.helpcrunchSettings;
                if(!hS||!hS.organization){return;}
                var widgetSrc='https://embed.helpcrunch.com/sdk.js';
                w.HelpCrunch=function(){w.HelpCrunch.q.push(arguments)};
                w.HelpCrunch.q=[];
                function r(){
                  if (d.querySelector('script[src="' + widgetSrc + '"')) { return; }
                  var s=d.createElement('script');
                  s.async=1;s.type='text/javascript';s.src=widgetSrc;
                  (d.body||d.head).appendChild(s);
                }
                if(d.readyState === 'complete'||hS.loadImmediately){r();}
                else if(w.attachEvent){w.attachEvent('onload',r)}
                else{w.addEventListener('load',r,false)}
              })(window, document);
            `,
          }}
        />

        {/* Termly Cookie Consent */}
        <script
          type="text/javascript"
          src="https://app.termly.io/resource-blocker/f9191998-728d-40a8-aa89-2ff98b936c26?autoBlock=on"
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
