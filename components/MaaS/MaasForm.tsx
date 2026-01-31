import {
  Button,
  Card,
  Checkbox,
  Col,
  Form,
  Input,
  Radio,
  Row,
  Select,
} from "antd";
import React, { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store";
import { createCustomQuote } from "../../store/services/contact";
import { ArrowRightOutlined } from "@ant-design/icons";
import styles from "../../styles/Signup.module.scss";

const MaasForm = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [isRecaptchaVerified, setIsRecaptchaVerified] = useState(false);

  const onFinish = (values: any) => {
    if (values.botField) {
      console.log("Bot Detected!");
      return;
    }
    const recaptchaValue = recaptchaRef.current?.getValue();
    const payload = { ...values, recaptcha: recaptchaValue };
    dispatch(createCustomQuote(payload));
  };

  const onRecaptchaChange = (value: string | null) => {
    setIsRecaptchaVerified(!!value);
  };

  return (
    <Card className="maas-form-card">
      <h3
        style={{
          fontWeight: 400,
          marginBottom: 30,
          fontSize: "24.5px",
          lineHeight: "1.2",
        }}
      >
        Request MaaS Access
      </h3>
      <Form
        name="massContact"
        layout="inline"
        onFinish={onFinish}
        onFinishFailed={() => setLoading(false)}
        autoComplete="off"
      >
        <Row
          gutter={12}
          // className="mb-3"
          style={{ marginBottom: "1rem" }}
        >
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

        <Row
          gutter={12}
          // className="mb-3"
          style={{ marginBottom: "1rem" }}
        >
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

        <Row
          gutter={12}
          // className="mb-3"
          style={{ marginBottom: "1rem" }}
        >
          <Col span={24}>
            <Form.Item name="phone" hasFeedback>
              <Input placeholder="Phone Number" />
            </Form.Item>
          </Col>
        </Row>

        <Row
          gutter={12}
          // className="mb-3"
          style={{ marginBottom: "1rem" }}
        >
          <Col span={24}>
            <Form.Item name="addtionalInfo">
              {/* @ts-ignore */}
              <Input.TextArea
                rows={4}
                placeholder="Please tell us a little more about your project..."
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ display: "none" }} name="botField">
          <Input />
        </Form.Item>

        <Row gutter={12} className="mt-2 mb-0" style={{ marginTop: "0.5rem" }}>
          <Col span={24}>
            <Form.Item>
              {/* <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={process.env.NEXT_PUBLIC_GOOGLE_RECAPTCHA}
                onChange={onRecaptchaChange}
              /> */}
              <div className={styles.recaptchaWrapper}>
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={process.env.NEXT_PUBLIC_GOOGLE_RECAPTCHA}
                  onChange={onRecaptchaChange}
                />
              </div>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={12} style={{ textAlign: "center", marginBottom: "1rem" }}>
          <Col span={6}></Col>
          <Col span={12}>
            <Form.Item>
              {/* @ts-ignore */}
              <Button
                className="message-button"
                type="primary"
                htmlType="submit"
                loading={loading}
                onClick={() => setLoading(true)}
                disabled={!isRecaptchaVerified}
              >
                <span style={{ fontSize: 16, fontWeight: 500 }}>
                  Send Message <ArrowRightOutlined style={{ fontSize: 14 }} />
                </span>
              </Button>
            </Form.Item>
          </Col>
          <Col span={6}></Col>
        </Row>
      </Form>
    </Card>
  );
};

export default MaasForm;
