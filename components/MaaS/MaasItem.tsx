import Image from "next/image";
import React from "react";

const MaasItem = ({ icon, header, content }) => {
  return (
    <div className="maas-item">
      <div className="maas-icon-outline">
        <Image src={icon} alt="chat" />
      </div>
      <h3
        style={{
          fontSize: 26,
          lineHeight: 1.5,
          textTransform: "capitalize",
          color: "#101828",
          marginTop: 24,
          padding: "0px 50px",
          fontWeight: 500,
        }}
      >
        {header}
      </h3>
      <p
        style={{
          padding: "0px 10px",
          fontSize: 16,
          lineHeight: 1.5,
          color: "#475467",
          maxWidth: 256,
          textAlign: "center",
          fontWeight: 450,
          marginBottom: 0,
        }}
      >
        {content}
      </p>
    </div>
  );
};

export default MaasItem;
