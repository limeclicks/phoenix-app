import React, { FC } from "react";
import { Form, Row, Col, Input, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setLoadingStatus } from "../../store/authSlice";
import { updatePassword } from "../../store/services/auth";

interface ISecurityProps {
  disabled?: boolean;
}
const Security: FC<ISecurityProps> = ({disabled}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.auth);
  const [form] = Form.useForm()
  
  const onFinish = (values: any) => {
    dispatch(setLoadingStatus(true));
    dispatch(updatePassword(values))
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <Form
      form={form}
      name="Profile Security"
      layout="inline"
      autoComplete="off"
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      disabled={disabled}
    >
      <Row gutter={12} className="mb-3">
        <h4 className="profileInput">Current Password</h4>
        <Form.Item
          name="original"
          rules={[
            {
              required: true,
              message: "Please input your current password!",
            },
            {
              min: 8,
              message: "Must be minimum 8 characters.",
            },
          ]}
          hasFeedback
        >
          <Input.Password placeholder="Password" />
        </Form.Item>
      </Row>
      <Row gutter={12} className="mb-3">
        <h4 className="profileInput">New Password</h4>
        <Form.Item
          name="password"
          rules={[
            {
              required: true,
              message: "Please input your new password!",
            },
            {
              min: 8,
              message: "Must be minimum 8 characters.",
            },
          ]}
          hasFeedback
        >
          <Input.Password placeholder="Password" />
        </Form.Item>
      </Row>
      <Row gutter={12} className="mb-3">
        <h4 className="profileInput">Confirm New Password</h4>
        <Form.Item
          name="confirm"
          dependencies={["password"]}
          hasFeedback
          rules={[
            {
              required: true,
              message: "Please confirm your new password!",
            },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("password do not match!"));
              },
            }),
          ]}
        >
          <Input.Password placeholder="Confirm password" />
        </Form.Item>
        <Row gutter={12}>
          <Col span={24}>
            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                className="pop-up-submit"
                loading={loading}
                disabled={loading || disabled}
              >
                Update Password
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Row>
    </Form>
  );
};

export default Security;
