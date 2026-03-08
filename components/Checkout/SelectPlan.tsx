import React, { useState } from "react";
import { Col, Row } from "antd";
import Image from "next/image";
import priceIcon from "../../images/redesign/price-plan-icon.svg"

const SelectPlan = ({ price, name, value, isAnnual, onClick }) => {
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
        backgroundColor: isHovering ? "#E1EE8A" : "white",
      }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseOut}
      onClick={onClick}
      className="price-plan-main"
    >
      <Row>
        <Col span={24}>
          <div className="price-wrap-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <h4>{name}<p>Plan</p></h4>
            <div>
              <Image
              src={priceIcon}
              alt="closeIcon"
              width={25}
              />
            </div>
          </div>
          <h3 style={{ marginTop: 10, fontWeight: 600, width: "auto" }}>
            ${price}{" "}
            <span style={{ fontSize: 16, fontWeight: 400 }}>/{value}{ isAnnual && '*' } </span>
          </h3>
        </Col>
      </Row>
    </div>
  );
};

export default SelectPlan;
