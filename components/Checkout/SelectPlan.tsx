import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";

const SelectPlan = ({ price, name, value, plan, isAnnual, onClick }) => {
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseOver = () => {
    setIsHovering(true);
  };

  const handleMouseOut = () => {
    setIsHovering(false);
  };
  return (
    <div
      style={{
        border: "2px solid black",
        borderRadius: 50,
        padding: "8px 3px 5px 7px",
        marginTop: 10,
        width: "100%",
        backgroundColor: isHovering ? "#C1D72E" : "white",
        transition: "background-color 0.5s ease",
        boxSizing: "border-box",
      }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseOut}
      onClick={onClick}
    >
      <Row style={{ marginLeft: 5 }}>
        <Col xs={6}>
          <p style={{ fontSize: 14, margin: 0 }}>Select Plan</p>
          <h4>{name}</h4>
        </Col>
        <Col xs={6}>
          <h3 style={{ marginTop: 10, fontWeight: 600, width: "auto" }}>
            ${price}{" "}
            <span style={{ fontSize: 16, fontWeight: 400 }}>/{value}{ plan }{ isAnnual && '*' } </span>
          </h3>
        </Col>
        {/* <Col md={1}></Col> */}
      </Row>
    </div>
  );
};

export default SelectPlan;
