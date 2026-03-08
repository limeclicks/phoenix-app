import React from "react";
import { Button, Col, Row } from "antd";
import useWindowResize from "../../hooks/useWindowSize";

const CheckoutCard = ({
  heading,
  description,
  optionIcon,
  onClick,
}: {
  heading: string;
  description: string;
  optionIcon?: JSX.Element;
  onClick: Function;
}) => {
  const isMobile = useWindowResize();
  return (
    <div
      onClick={() => onClick(heading)}
      className="pointerCursor plan-options"
    >
      <Row>
        <Col xs={24} sm={24} md={24} lg={24}>
          <div className="flex-item">
            <h5
              style={{
                fontSize: "1.25rem",
                marginBottom: "0.5rem",
                lineHeight: "1.2",
              }}
            >
              {heading}
            </h5>
            <Button
              type="text"
              style={{
                textDecoration: "none",
                border: "none",
                padding: 0,
              }}
            >
              {optionIcon}
            </Button>
          </div>
          <p className="m-0" style={{ margin: "0" }}>
            {description}
          </p>
        </Col>
      </Row>
    </div>
  );
};
export default CheckoutCard;
