import Image from "next/image";
import { Col, Row } from "antd";
import prosIcon from "../../images/redesign/pros-icon.svg"
import closeIcon from "../../images/redesign/close-red-icon.svg"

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
        <Col md={12} xs={24}>
          <p style={{ fontSize: 14, fontWeight: 600 }}>
            {" "}
            What it&#39;s good for{" "}
          </p>
          {pros.map((pro) => (
            <Row
              style={{ fontSize: 14, marginBottom: 10, padding: 0, width: "100%" }}
              key={`pro-${pro}`}
              gutter={8}
            >
              <Col span={2}>
                <span>
                  <Image
                    src={prosIcon}
                    alt="prosIcon"
                    width={20}
                  />
                </span>
              </Col>
              <Col span={22}>{pro}</Col>
            </Row>
          ))}
        </Col>
        <Col md={12} xs={24} className="mt-3">
          {" "}
          <p style={{ fontSize: 14, fontWeight: 600 }}>
            {" "}
            What it&#39;s not for{" "}
          </p>
          {cons.map((con) => (
            <Row
              style={{ fontSize: 14, marginBottom: 10, padding: 0 }}
              key={`con-${con}`}
              gutter={8}
            >
              <Col span={2}>
                <span>
                  <Image
                    src={closeIcon}
                    alt="closeIcon"
                    width={20}
                  />
                </span>
              </Col>
              <Col span={22}>{con}</Col>
            </Row>
          ))}
        </Col>
      </Row>
    </>
  );
};
export default ProsCons;
