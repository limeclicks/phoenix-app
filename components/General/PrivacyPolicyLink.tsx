// components/PrivacyPolicyLink.tsx
import React, { useEffect } from 'react';
import useScript from './useScript';

const PrivacyPolicyLink = () => {
  const scriptContent = `(function (w,d) {
    var loader = function () {
      var s = d.createElement("script"), tag = d.getElementsByTagName("script")[0];
      s.src="https://cdn.iubenda.com/iubenda.js";
      tag.parentNode.insertBefore(s,tag);
    };
    if(w.addEventListener){w.addEventListener("load", loader, false);}
    else if(w.attachEvent){w.attachEvent("onload", loader);}
    else{w.onload = loader;}
  })(window, document);`

  useEffect(() => {
    const script = document.createElement('script');
    script.innerText = scriptContent;
    document.body.appendChild(script);
  }, []);

  return (
    <a
      href="https://www.iubenda.com/privacy-policy/21048657"
      title="Privacy Policy"
    >
      Privacy Policy
    </a>
  );
};

export default PrivacyPolicyLink;
