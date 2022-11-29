import React from "react";
import RangSlider from "./RangSlider";

const DurationTempo = () => {
  return (
    <div
      style={{
        marginTop: "10px",
        marginLeft: "20px",
        marginBottom: "10px",
        display: "flex",
        justifyContent: "center",
      }}>
      <div
        style={{
          width: "300px",
          height: "100px",
          backgroundColor: "#313438",
          borderColor: " #313438",
        }}>
        <h6
          style={{
            color: " #c1d72e",
            paddingLeft: "50px",
            paddingTop: "10px",
            fontWeight: "700",
          }}>
          Duration
        </h6>
        <div
          style={{
            marginTop: "20px",
            paddingInlineStart: "16px",
            width: "280px",
          }}>
          <RangSlider />
        </div>
      </div>
      <div
        style={{
          width: "300px",
          height: "100px",
          backgroundColor: "#6e7377",
          borderColor: " #313438",
        }}>
        <h6
          style={{
            color: " #c1d72e",
            paddingLeft: "50px",
            paddingTop: "10px",
            fontWeight: "700",
          }}>
          Tempo
        </h6>
      </div>
    </div>
  );
};

export default DurationTempo;
