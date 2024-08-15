import React from "react";
import { Button, Card } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import { Col, Row } from "react-bootstrap";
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
        <Col xs={12}>
          <div>
            <div className="flex-item">
              <h5>{heading}</h5>
              <Button
              style={{
                textDecoration: "none",
                border: "none",
                padding: 0,
              }}
            >
              {optionIcon}
            </Button>
            
            </div>
            <p className="m-0">{description}</p>
          </div>
        </Col>
        <Col xs={1}>
          
        </Col>
      </Row>
    </div>
  );
};
export default CheckoutCard;
