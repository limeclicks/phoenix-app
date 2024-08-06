import Image from 'next/image';
import React from 'react'

const MaasCard = ({header, content, image}) => {
  return (
    <div className="maas-card">
      <h3
        style={{
          fontSize: 30,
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
          color: "#1A1C1D",
          textAlign: "center",
          marginBottom: 0,
        }}
      >
        {content}
      </p>{" "}
    </div>
  );
}

export default MaasCard