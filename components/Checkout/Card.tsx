import React from "react";
import { Button, Card } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import { Col, Row } from "react-bootstrap";

const CheckoutCard = ({
  heading,
  description,
  onClick,
}: {
  heading: string;
  description: string;
  onClick: Function;
}) => (
  <Card
    style={{
      marginTop: 15,
      borderRadius: 30,
      maxHeight: 120,
      padding: 0,
    }}
    onClick={() => onClick(heading)}
    className="pointerCursor"
  >
    <Row style={{ margin: 0, padding: 0 }}>
      <Col md={11}>
        <div style={{ margin: 0 }}>
          <h5 style={{ fontWeight: 600 }}>{heading}</h5>
          <p>{description}</p>
        </div>
      </Col>
      <Col md={1} style={{ marginTop: 20 }}>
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
  </Card>
);

export default CheckoutCard;
