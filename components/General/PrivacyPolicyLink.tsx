// components/PrivacyPolicyLink.tsx
import React from 'react';
import useScript from './useScript';

const PrivacyPolicyLink: React.FC = () => {
  const status = useScript("https://cdn.iubenda.com/iubenda.js");

  return (
    <a
      href="https://www.iubenda.com/privacy-policy/21048657"
      className="iubenda-white iubenda-noiframe iubenda-embed iubenda-noiframe"
      title="Privacy Policy"
    >
      Privacy Policy
    </a>
  );
};

export default PrivacyPolicyLink;
