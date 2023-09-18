import Image from 'next/image';
import React from 'react'

const MaasCard = ({header, content, image}) => {
  return (
    <div className="maas-card">
      <Image src={image} alt={header} width={395} height={304}/>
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
          textAlign: "center",
          fontWeight: 450,
        }}
      >
        {content}
      </p>{" "}
    </div>
  );
}

export default MaasCard