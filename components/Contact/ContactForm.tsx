import React, { useState, useRef } from "react";
import ReCAPTCHA from 'react-google-recaptcha';
import { Button, Checkbox, Col, Form, Input, Row, Select } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store";
import { createCustomQuote } from "../../store/services/contact";
import Image from "next/image";
import handIcon from "../../images/redesign/hand-icon.svg"

const ContactForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [isRecaptchaVerified, setIsRecaptchaVerified] = useState(false);

  const onFinish = (values: any) => {
    const recaptchaValue = recaptchaRef.current?.getValue();
    const payload = { ...values, recaptcha: recaptchaValue };
    dispatch(createCustomQuote(payload));
  };

  const onRecaptchaChange = (value: string | null) => {
    setIsRecaptchaVerified(!!value);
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
    <Form name="contact" layout="inline" onFinish={onFinish} onFinishFailed={ () => setLoading(false) } autoComplete="off">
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
          <Form.Item name="phone" hasFeedback>
            <Input placeholder="Phone Number" />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item name="typeOfUse" className="type-of-content-select">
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
          <Form.Item name="endClient">
            <Input placeholder="End Client" className="end-client-input" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={12} className="mb-3">
        <Col span={24}>
          <Form.Item name="addtionalInfo">
            {/* @ts-ignore */}
            <Input.TextArea rows={4} placeholder="Additional Information" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={12} className="mt-2 mb-3">
        <Col span={24}>
          <Form.Item>
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={process.env.NEXT_PUBLIC_GOOGLE_RECAPTCHA}
              onChange={onRecaptchaChange}
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={12} className="text-center mb-3 mt-3">
        <Col span={6}></Col>
        <Col span={24}>
          <Form.Item className="request-quote-item">
            {/* @ts-ignore */}
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              onClick={() => setLoading(true) }
              disabled={!isRecaptchaVerified}
            >
              <span>
                <span className="pe-2">Request Quote</span>
                <span>
                  <Image
                  src={handIcon}
                  alt="handIcon"
                  width={20}
                    />
                </span>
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
