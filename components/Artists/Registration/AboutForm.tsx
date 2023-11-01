import React from "react";
import { Row, Col, Form, Input } from "antd";
import { validateEmail } from "../../../store/services/auth";

const AboutForm = () => {
  const validateEmailUniqueness = async (_, email: string): Promise<boolean> => {
    const valid = await validateEmail(email);

    if (!valid) {
      return Promise.reject('');
    }

    return Promise.resolve(true);
  };

  return (
    <>
      <Row gutter={12} className="mb-3" style={{ width: '100%' }} >
        <Col span={12}>
          <Form.Item
            label="First Name"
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
            label="Last Name"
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
            label="Email"
            rules={[
              {
                type: "email",
                message: "The input is not valid E-mail!"
              },
              {
                required: true,
                message: "Please enter E-mail!"
              },
              // { validator: validateEmailUniqueness, message: `This email is already associated to an account` }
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
