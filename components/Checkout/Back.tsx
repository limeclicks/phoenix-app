import { ArrowLeftOutlined } from "@ant-design/icons";
import React from "react";

const Back = ({ onClick }) => {
  return (
    <div
      style={{
        fontSize: 14,
        fontWeight: 500,
        margin: "50px 0px",
        cursor: "pointer",
      }}
      onClick={onClick}
    >
      <ArrowLeftOutlined style={{ marginRight: 5, color: "black" }} />
      Back to Select Plan
    </div>
  );
};

export default Back;
