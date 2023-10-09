import React from "react";
import { Row, Col, Form, Input } from "antd";

const AboutForm = () => {
  return (
    <>
      <Row gutter={12} className="mb-3" style={{ width: '100%' }} >
        <Col span={12}>
          <Form.Item
            name="firstName"
            rules={[
              {
                required: true,
                message: "Please enter first name!"
              }
            ]}
            hasFeedback
          >
            <Input placeholder="First Name" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="lastName"
            rules={[
              {
                required: true,
                message: "Please enter last name!"
              }
            ]}
            hasFeedback
          >
            <Input placeholder="Last Name" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item
            name="email"
            rules={[
              {
                type: "email",
                message: "The input is not valid E-mail!"
              },
              {
                required: true,
                message: "Please enter E-mail!"
              }
            ]}
            hasFeedback
          >
            <Input placeholder="Email" />
          </Form.Item>
        </Col>
      </Row>
    </>
  );
};

export default AboutForm;
