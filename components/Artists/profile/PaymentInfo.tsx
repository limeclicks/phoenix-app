import { Button, Col, Form, Input, Row } from "antd";
import React, { useEffect } from 'react';
import { updateArtistProfile } from "../../../store/services/auth";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";

const PaymentInfo = () => {
  const { user, loading } = useSelector((state: RootState) => {
    return state.auth;
  });
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  useEffect(() => {
    if(user) {
      form.setFieldsValue({
        payee: user?.paymentDetails?.payee,
        paypalEmail: user?.paymentDetails?.paypalEmail,
        bankName: user?.paymentDetails?.bankName,
        routing: user.paymentDetails?.routing,
        accountNumber: user.paymentDetails?.accountNumber,
      });
    }
  }, [user]);

  const handleOnFinish = () => {
    form.validateFields().then((values) => {
      const data = {
        paymentDetails: values
      }
      //@ts-ignore
      dispatch(updateArtistProfile(data));
    });
  };

  return (
    <Form
      form={form}
      name="artist-contact-form"
      layout="vertical"
    >
      <Row gutter={12}>
        <Col span={12}>
        <Form.Item
          name="payee"
          rules={[
            {
              required: true,
              message: "Payee nname is required",
            },
          ]}
          label={`Payee Name`}
          hasFeedback
        >
          <Input placeholder={`Payee Name`} />
        </Form.Item>
        </Col>
        <Col span={12}>
        <Form.Item
          name="bankName"
          rules={[
            {
              required: true ,
              message: "Bank name is required",
            },
          ]}
          label={`Bank Name`}
          hasFeedback
        >
          <Input placeholder={`Bank Name`} />
        </Form.Item>
        </Col>
      </Row>
      <Row gutter={12}>
        <Col span={12}>
          <Form.Item
            name="routing"
            rules={[
              {
                required: true,
                message: "Routing number is required",
              },
            ]} 
            label={`Routing`}
            hasFeedback
          >
            <Input placeholder={`Routing number is required`} />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="accountNumber"
            rules={[
              {
                required: true,
                message: "Account number is required",
              },
            ]} 
            label={`Account Number`}
            hasFeedback
          >
            <Input placeholder={`Account Number`} />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12}>
        <Col span={12}>
            <Form.Item
              label="Paypal Email"
              name="paypalEmail"
              rules={[
                {
                  required: true,
                  message: "Paypal email is required",
                },
                {
                  type: "email",
                  message: "E-mail is not valid"
                },
              ]}
              hasFeedback
            >
              <Input placeholder="Paypal Email" />
            </Form.Item>
        </Col>
      </Row>
      <Form.Item>
          <Button type="primary" onClick={handleOnFinish}>
            Save
          </Button>
        </Form.Item>
    </Form>
  )
};

export default PaymentInfo;
