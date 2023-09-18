
import Image from 'next/image';
import React from 'react'

const MaasItem = ({icon, header, content}) => {
  return (
    <div className="maas-item">
      <div className="maas-icon-outline">
        <Image src={icon} alt="chat" />
      </div>
      <h3
        style={{
          fontSize: 20,
          lineHeight: 1.5,
          fontWeight: "bolder",
          letterSpacing: "normal",
          textTransform: "capitalize",
          color: "#101828",
          marginTop: 24,
        }}
      >
        {header}
      </h3>
      <p
        style={{
          padding: "0px 10px",
          fontSize: 16,
          lineHeight: 1.5,
          letterSpacing: "normal",
          color: "#475467",
          maxWidth: 256,
          textAlign: "center",
          fontWeight: 450
        }}
      >
        {content}
      </p>
    </div>
  );
}

export default MaasItem