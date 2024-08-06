import { Col, Row } from "antd";
import React, { useState } from "react";

export default function AccordionItem({ title, content }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };
  const contentStyle = {
    maxHeight: isOpen ? "1000px" : "0",
    overflow: "hidden",
    transition: "maxHeight 30s ease-in-out !important",
    color: "#475467",
    fontSize: 16,
    lineHeight: 1.5,
    letterSpacing: "normal",
    paddingRight: 20,
    paddingBottom: 10
  };

  return (
    <div className="accordion-item">
      <Row
        className="accordion-header"
        onClick={toggleAccordion}
        style={{
          display: "flex",
          paddingTop: 24,
          paddingBottom: 24,
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        <Col
          sm={18}
          className="accordion-title"
          style={{
            marginTop: "0rem",
            marginBottom: "0rem",
            fontFamily: "Montserrat, sans-serif",
            color: "var(--swatch_f63dbb51)",
            fontSize: "18px",
            fontWeight: 500,
            letterSpacing: "normal",
          }}
        >
          {title}{" "}
        </Col>
        <Col sm={2}></Col>
        <Col sm={4}>
          <span
            className="expand-accordion"
            style={{
              position: "relative",
              display: "flex",
              width: "24px",
              height: "24px",
              fontSize: 24,
              justifyContent: "center",
              alignItems: "center",
              alignSelf: "flex-start",
              border:
                "2px solid hsla(217.77777777777777, 15.08%, 64.90%, 1.00)",
              borderRadius: "50%",
              color: "hsla(217.77777777777777, 15.08%, 64.90%, 1.00)",
            }}
          >
            {isOpen ? "-" : "+"}
          </span>
        </Col>
      </Row>
      {isOpen && (
        <div className="accordion-content" style={contentStyle}>
          {content}
        </div>
      )}
      <div
        className="border-line"
        style={{ borderBottom: "2px solid #F0F2F41A", marginRight: 20 }}
      ></div>
    </div>
  );
}
