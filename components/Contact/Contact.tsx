import React from "react";
import { Col, Row } from "antd";
import { BsPeopleFill } from "react-icons/bs";
import Back from "../Checkout/Back";
import ContactStyles from "../../styles/Contact.module.scss";
import CustomQoute from "./CustomQoute";

const Contact = () => {
  const handleBackButton = () => {
    window.history.back();
  };
  return (
    <div
      className="container contact-us-form"
      style={{ maxWidth: 934, padding: "60px 20px 90px 20px" }}
    >
      <div className="text-center">
        <h1 style={{ fontWeight: 400, marginBottom: 10 }}>
          Standout in a sea of content with remarkable music!
        </h1>
        <p style={{ fontSize: 18 }}>
          Get unlimited music licensing with access to +80,000 songs and over
          24,000 sound effects/sound design.
        </p>
      </div>
      <Back onClick={handleBackButton} />
      <div>
        <Row gutter={16}>
          <Col md={12} xs={24} style={{ padding: 20 }}>
            <Row gutter={8}>
              <Col span={4}>
                <BsPeopleFill fontSize={40} color="#c0d72d" />
              </Col>
              <Col span={20}>
                <h3 style={{ fontWeight: 400 }}>Enterprise Plan</h3>
              </Col>
            </Row>
            <div className={ContactStyles.enterpriseBody}>
              <p>
                Need a plan for a large business (more than 50 employees), a
                team account with multiple seats, or TV, Film, Radio, VOD or
                expanded media rights? Let us customize a license or a plan just
                for you!
              </p>
              <p>Our music is available to license for ALL MEDIA.</p>
              <p>Whatever you’re creating, we’ve got you covered. Just ask!</p>
              <p>
                Please request a custom quote and one of our reps will be in
                touch ASAP.
              </p>
            </div>
          </Col>
          <Col md={12} xs={24}>
            <CustomQoute />
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Contact;
