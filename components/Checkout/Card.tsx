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
                margin: 0,
                marginTop: 5,
                padding: 0,
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16.414"
                height="13.328"
                viewBox="0 0 16.414 13.328"
              >
                <g
                  id="icon-arrow-down"
                  transform="translate(1 11.914) rotate(-90)"
                >
                  <path
                    id="Shape_1938"
                    data-name="Shape 1938"
                    d="M334.432,2393.5v14"
                    transform="translate(-329.182 -2393.497)"
                    fill="none"
                    stroke="#313438"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                  <path
                    id="Shape_1939"
                    data-name="Shape 1939"
                    d="M337.432,2402.5l-5.25-5.25"
                    transform="translate(-332.182 -2388.497)"
                    fill="none"
                    stroke="#313438"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                  <path
                    id="Shape_1940"
                    data-name="Shape 1940"
                    d="M334.432,2402.5l5.25-5.25"
                    transform="translate(-329.182 -2388.497)"
                    fill="none"
                    stroke="#313438"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </g>
              </svg>{" "}
              </Button>
            </div>
            <p>{description}</p>
          </div>
        </Col>
        <Col xs={1}>
          
        </Col>
      </Row>
    </div>
  );
};
export default CheckoutCard;
