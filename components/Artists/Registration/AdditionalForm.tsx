import React from "react";
import { Row, Col, Form, Input } from "antd";

const AdditionalForm = () => {
  return (
    <>
      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item name="hearAboutUs" hasFeedback>
            <Input placeholder="How did you hear about us?" />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item name="additionalInfo" hasFeedback>
            <Input placeholder="Any additional info" />
          </Form.Item>
        </Col>
      </Row>
    </>
  );
};

export default AdditionalForm;
