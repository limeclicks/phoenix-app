import React from "react";
import { Button, Checkbox, Col, Form, Input, Row, Select } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";

const ContactForm: React.FC = () => {
  const onFinish = (values: any) => {
    console.log("Received values of form: ", values);
  };

  const useTypes = [
    { label: "Large Business", value: "Large Business" },
    { label: "Schools", value: "Schools" },
    { label: "Church", value: "Church" },
    { label: "Non-Profit", value: "Non-Profit" },
    { label: "TV or Digital Media", value: "TV or Digital Media" },
    { label: "Film Production Company", value: "Film Production Company" },
    {
      label: "Other",
      value: "Other",
    },
  ];

  return (
    <Form name="contact" layout="inline" onFinish={onFinish} autoComplete="off">
      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item
            name="name"
            rules={[
              {
                required: true,
                message: "Please enter your name!",
              },
            ]}
            hasFeedback
          >
            <Input placeholder="Name" />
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
                message: "The input is not valid E-mail!",
              },
              {
                required: true,
                message: "Please enter E-mail!",
              },
            ]}
            hasFeedback
          >
            <Input placeholder="Email" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item
            name="phoneNumber"
            rules={[
              {
                required: true,
                message: "Please input your phone number!",
              },
            ]}
            hasFeedback
          >
            <Input placeholder="Phone Number" />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item
            name="typeOfUse"
            rules={[{ required: true, message: "Please enter Type of Use?" }]}
            className="type-of-content-select"
          >
            <Select
              placeholder="Type of Use"
              allowClear
              style={{ width: "103%" }}
            >
              {useTypes.map((option) => {
                return (
                  <Select.Option value={option.value} key={option.value}>
                    {option.label}
                  </Select.Option>
                );
              })}
            </Select>
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item
            name="endClient"
            rules={[
              {
                required: true,
                message: "Please input end client!",
              },
            ]}
            hasFeedback
          >
            <Input placeholder="End Client" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item>
            {/* @ts-ignore */}
            <Input.TextArea rows={4} placeholder="Additional Information" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={12} className="text-center mb-3">
        <Col span={6}></Col>
        <Col span={12}>
          <Form.Item>
            {/* @ts-ignore */}
            <Button
              type="primary"
              htmlType="submit"

              // loading={loading}
            >
              <span style={{ fontSize: 16, fontWeight: 500 }}>
                Request Quote <ArrowRightOutlined style={{ fontSize: 14 }} />
              </span>
            </Button>
          </Form.Item>
        </Col>
        <Col span={6}></Col>
      </Row>
    </Form>
  );
};

export default ContactForm;
