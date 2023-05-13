import React from "react";
import { Card } from "antd";

const SingleTrack = () => {
  return (
    <Card
      style={{
        borderRadius: 30,
        marginTop: 15,
        boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
        maxHeight: 100,
        padding: "0px 10px 10px 10px",
      }}
    >
      <p
        style={{
          fontSize: 18,
          fontWeight: 600,
          margin: 0,
          padding: 0,
        }}
      >
        Single Track
      </p>
      <p style={{ fontSize: 14, margin: 0, padding: 0 }}>
        One-time use pricing available at checkout
      </p>
    </Card>
  );
};

export default SingleTrack;
