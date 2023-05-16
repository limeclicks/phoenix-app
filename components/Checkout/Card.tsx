import React from "react";
import { Button, Card } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import { Col, Row } from "react-bootstrap";
import useWindowResize from "../../hooks/useWindowSize";

const CheckoutCard = ({
  heading,
  description,
  onClick,
}: {
  heading: string;
  description: string;
  onClick: Function;
}) => {
  const isMobile = useWindowResize();
  return (
    <div
      style={{
        marginTop: 15,
        borderRadius: 30,
        border: "1px solid #e8e8e8",
        padding: !isMobile ? "20px 20px 0px 20px" : "15px 15px 0px 15px",
      }}
      onClick={() => onClick(heading)}
      className="pointerCursor"
    >
      <Row style={{ margin: 0, padding: 0 }}>
        <Col xs={11}>
          <div style={{ margin: 0 }}>
            <h5 style={{ fontWeight: 600 }}>{heading}</h5>
            <p style={{ color: "#6e7377", fontSize: 14 }}>{description}</p>
          </div>
        </Col>
        <Col xs={1} style={{}}>
          <Button
            style={{
              textDecoration: "none",
              border: "none",
              margin: 0,
              padding: 0,
            }}
          >
            <ArrowRightOutlined />{" "}
          </Button>
        </Col>
      </Row>
    </div>
  );
};
export default CheckoutCard;
