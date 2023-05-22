import { CheckOutlined, CloseOutlined } from "@ant-design/icons";
import { Divider } from "antd";
import { Col, Row } from "react-bootstrap";

const ProsCons = () => {
  const pros = [
    "Web streaming on social media (YouTube, Vimeo, Instagram etc)",
    "YouTube monetization for your personal account",
    "Personal video projects, school projects",
  ];
  const cons = [
    "Promoting a product service or brand",
    "Videos created for a business or a client's business",
    "Digital ads",
    "TV, Radio, Video On Demand (Netflix, Hulu, Amazon Prime etc)",
    "Games & Apps",
    "Theatrical release",
  ];
  return (
    <>
      <Row style={{ margin: 0, marginTop: 20, padding: 0, width: "100%" }}>
        <Col md={6}>
          <p style={{ fontSize: 14, fontWeight: 600 }}>
            {" "}
            What it&#39;s good for{" "}
          </p>
          {pros.map((pro) => (
            <Row
              style={{ fontSize: 12, margin: 0, padding: 0, width: "100%" }}
              key={`pro-${pro}`}
            >
              <Col xs={2}>
                <CheckOutlined style={{ color: "green" }} />{" "}
              </Col>
              <Col xs={10}>{pro}</Col>
              <Divider style={{ marginBottom: 10 }} />
            </Row>
          ))}
        </Col>
        <Col md={6}>
          {" "}
          <p style={{ fontSize: 14, fontWeight: 600 }}>
            {" "}
            What it&#39;s not for{" "}
          </p>
          {cons.map((con) => (
            <Row
              style={{ fontSize: 12, margin: 0, padding: 0 }}
              key={`con-${con}`}
            >
              <Col xs={2}>
                <CloseOutlined style={{ color: "red" }} />{" "}
              </Col>
              <Col xs={10}>{con}</Col>
              <Divider style={{ marginBottom: 10 }} />
            </Row>
          ))}
        </Col>
      </Row>
    </>
  );
};
export default ProsCons;
