// import { Col, Row } from "antd";
// import React, { useState } from "react";

// export default function AccordionItem({ title, content }) {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleAccordion = () => {
//     setIsOpen(!isOpen);
//   };
//   const contentStyle = {
//     maxHeight: isOpen ? "1000px" : "0",
//     overflow: "hidden",
//     transition: "maxHeight 30s ease-in-out !important",
//     color: "#475467",
//     fontSize: 16,
//     lineHeight: 1.5,
//     letterSpacing: "normal",
//     paddingRight: 20,
//     paddingBottom: 10,
//   };

//   return (
//     <div className="accordion-item">
//       <Row
//         className="accordion-header"
//         onClick={toggleAccordion}
//         style={{
//           display: "flex",
//           flexDirection: "row",
//           paddingTop: 24,
//           paddingBottom: 24,
//           justifyContent: "space-between",
//           alignItems: "center",
//           cursor: "pointer",
//         }}
//       >
//         <Col
//           sm={18}
//           className="accordion-title"
//           style={{
//             marginTop: "0rem",
//             marginBottom: "0rem",
//             fontFamily: "Montserrat, sans-serif",
//             color: "var(--swatch_f63dbb51)",
//             fontSize: "18px",
//             fontWeight: 500,
//             letterSpacing: "normal",
//           }}
//         >
//           {title}{" "}
//         </Col>
//         <Col sm={2}></Col>
//         <Col sm={4}>
//           <span
//             className="expand-accordion"
//             style={{
//               position: "relative",
//               display: "flex",
//               width: "24px",
//               height: "24px",
//               fontSize: 24,
//               justifyContent: "center",
//               alignItems: "center",
//               alignSelf: "flex-start",
//               border:
//                 "2px solid hsla(217.77777777777777, 15.08%, 64.90%, 1.00)",
//               borderRadius: "50%",
//               color: "hsla(217.77777777777777, 15.08%, 64.90%, 1.00)",
//             }}
//           >
//             {isOpen ? "-" : "+"}
//           </span>
//         </Col>
//       </Row>
//       {isOpen && (
//         <div className="accordion-content" style={contentStyle}>
//           {content}
//         </div>
//       )}
//       <div
//         className="border-line"
//         style={{ borderBottom: "2px solid #F0F2F41A", marginRight: 20 }}
//       ></div>
//     </div>
//   );
// }

import React, { useState } from "react";

export default function AccordionItem({ title, content }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  const contentStyle = {
    maxHeight: isOpen ? "1000px" : "0",
    overflow: "hidden",
    transition: "max-height 0.3s ease-in-out",
    color: "#475467",
    fontSize: 16,
    lineHeight: 1.5,
    letterSpacing: "normal",
    paddingRight: 20,
    paddingBottom: isOpen ? 10 : 0,
  };

  return (
    <div className="accordion-item">
      <div
        className="ant-row accordion-header"
        onClick={toggleAccordion}
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
          cursor: "pointer",
          paddingTop: 24,
          paddingBottom: 24,
        }}
      >
        <div
          className="accordion-title"
          style={{
            flex: 1,
            paddingRight: 16,
            fontSize: 18,
            fontWeight: 500,
            lineHeight: 1.4,
          }}
        >
          {title}
        </div>
        <span
          className="accordion-toggle"
          style={{
            flexShrink: 0,
            width: 24,
            height: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            fontWeight: 300,
            border: "2px solid #c1d72d",
            borderRadius: "50%",
            color: "#c1d72d",
          }}
        >
          {isOpen ? "−" : "+"}
        </span>
      </div>
      <div className="accordion-content" style={contentStyle}>
        {content}
      </div>
      <div
        className="border-line"
        style={{
          borderBottom: "2px solid rgba(240, 242, 244, 0.1)",
          marginRight: 20,
        }}
      />
    </div>
  );
}
