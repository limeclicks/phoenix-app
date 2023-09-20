import { Button, Checkbox, Col, Form, Input, Radio, Row, Select } from "antd";
import React, { useState } from "react";

const MaasForm = () => {
  const [form] = Form.useForm();

  return (
    <Form
      layout={"vertical"}
      form={form}
      initialValues={{}}
      style={{
        background: "hsla(0, 0.00%, 100.00%, 1.00)",
        padding: 40,
        borderRadius: 20,
        maxWidth: 610,
      }}
    >
      <Row>
        <Col span={12} style={{ paddingRight: 20 }}>
          <Form.Item
            label="First name"
            style={{
              marginBottom: "8px",
              color: "#344054",
              fontSize: "14px",
              lineHeight: "1.5",
              fontWeight: "500",
            }}
          >
            <Input
              placeholder="First name"
              style={{
                height: "auto",
                minHeight: "44px",
                marginBottom: "0",
                padding: "12px 14px",
                border:
                  "1px solid hsla(216.9230769230769, 16.05%, 84.12%, 1.00)",
                borderRadius: "8px",
                backgroundColor: "hsla(0, 0.00%, 100.00%, 1.00)",
                boxShadow: "rgba(16, 24, 40, 0.05) 0px 1px 2px 0px",
                transitionProperty: "all",
                transitionDuration: "300ms",
                transitionTimingFunction: "ease",
                fontFamily:
                  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
                color: "#101828",
                fontSize: "16px",
                lineHeight: "1.5",
              }}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Last name"
            style={{
              marginBottom: "8px",
              color: "#344054",
              fontSize: "14px",
              lineHeight: "1.5",
              fontWeight: "500",
            }}
          >
            <Input
              placeholder="Last name"
              style={{
                height: "auto",
                minHeight: "44px",
                marginBottom: "0",
                padding: "12px 14px",
                border:
                  "1px solid hsla(216.9230769230769, 16.05%, 84.12%, 1.00)",
                borderRadius: "8px",
                backgroundColor: "hsla(0, 0.00%, 100.00%, 1.00)",
                boxShadow: "rgba(16, 24, 40, 0.05) 0px 1px 2px 0px",
                transitionProperty: "all",
                transitionDuration: "300ms",
                transitionTimingFunction: "ease",
                fontFamily:
                  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
                color: "#101828",
                fontSize: "16px",
                lineHeight: "1.5",
              }}
            />
          </Form.Item>
        </Col>
      </Row>
      <Row style={{ paddingTop: 10 }}>
        <Col span={12} style={{ paddingRight: 20 }}>
          <Form.Item
            label="Email"
            style={{
              marginBottom: "8px",
              color: "#344054",
              fontSize: "14px",
              lineHeight: "1.5",
              fontWeight: "500",
            }}
          >
            <Input
              placeholder="your@company.com"
              style={{
                height: "auto",
                minHeight: "44px",
                marginBottom: "0",
                padding: "12px 14px",
                border:
                  "1px solid hsla(216.9230769230769, 16.05%, 84.12%, 1.00)",
                borderRadius: "8px",
                backgroundColor: "hsla(0, 0.00%, 100.00%, 1.00)",
                boxShadow: "rgba(16, 24, 40, 0.05) 0px 1px 2px 0px",
                transitionProperty: "all",
                transitionDuration: "300ms",
                transitionTimingFunction: "ease",
                color: "#101828",
                fontSize: "16px",
                lineHeight: "1.5",
              }}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Company Name"
            style={{
              marginBottom: "8px",
              color: "#344054",
              fontSize: "14px",
              lineHeight: "1.5",
              fontWeight: "500",
            }}
          >
            <Input
              placeholder="Company Name"
              style={{
                height: "auto",
                minHeight: "44px",
                marginBottom: "0",
                padding: "12px 14px",
                border:
                  "1px solid hsla(216.9230769230769, 16.05%, 84.12%, 1.00)",
                borderRadius: "8px",
                backgroundColor: "hsla(0, 0.00%, 100.00%, 1.00)",
                boxShadow: "rgba(16, 24, 40, 0.05) 0px 1px 2px 0px",
                transitionProperty: "all",
                transitionDuration: "300ms",
                transitionTimingFunction: "ease",
                fontFamily:
                  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
                color: "#101828",
                fontSize: "16px",
                lineHeight: "1.5",
              }}
            />
          </Form.Item>
        </Col>
      </Row>
      <Form.Item
        label="Select"
        style={{
          paddingTop: 10,
          marginBottom: "8px",
          color: "#344054",
          fontSize: "14px",
          lineHeight: "1.5",
          fontWeight: "500",
        }}
      >
        <select
          style={{
            height: "auto",
            minHeight: "44px",
            width: "100%",
            marginBottom: "0",
            padding: "12px 14px",
            border: "1px solid hsla(216.9230769230769, 16.05%, 84.12%, 1.00)",
            borderRadius: "8px",
            backgroundColor: "hsla(0, 0.00%, 100.00%, 1.00)",
            boxShadow: "rgba(16, 24, 40, 0.05) 0px 1px 2px 0px",
            transitionProperty: "all",
            transitionDuration: "300ms",
            transitionTimingFunction: "ease",
            color: "#101828",
            fontSize: "16px",
            lineHeight: "1.5",
          }}
        >
          <option value="1">Select One...</option>
          <option value="2">0-250K</option>
          <option value="3">250K-500K</option>
          <option value="4">500K-1M</option>
          <option value="4">1M+</option>
        </select>
      </Form.Item>
      <Form.Item
        label="Please tell us a little more about your project..."
        style={{
          marginBottom: "8px",
          paddingTop: 10,
          color: "#344054",
          fontSize: "14px",
          lineHeight: "1.5",
          fontWeight: "500",
        }}
      >
        <Input.TextArea
          placeholder="Type your message..."
          style={{
            minHeight: 150,
            width: "100%",
            marginBottom: "0",
            padding: "12px 14px",
            border: "1px solid hsla(216.9230769230769, 16.05%, 84.12%, 1.00)",
            borderRadius: "8px",
            backgroundColor: "hsla(0, 0.00%, 100.00%, 1.00)",
            boxShadow: "rgba(16, 24, 40, 0.05) 0px 1px 2px 0px",
            transitionProperty: "all",
            transitionDuration: "300ms",
            transitionTimingFunction: "ease",
            color: "#101828",
            fontSize: "16px",
            lineHeight: "1.5",
          }}
        />
      </Form.Item>
      <Checkbox
        style={{
          fontSize: 16,
          fontWeight: 500,
          lineHeight: 1.5,
          margin: "10px 0px",
        }}
      >
        You agree to our friendly privacy policy.
      </Checkbox>
      <Form.Item style={{paddingTop: 10}}>
        <Button
          type="primary"
          style={{
            width: "100%",
            borderRadius: 8,
            fontSize: 16,
            fontWeight: 600,
            lineHeight: 1.5,
          }}
        >
          Send Message
        </Button>
      </Form.Item>
    </Form>
  );
};

export default MaasForm;
