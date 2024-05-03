import React, { FC } from "react";
import { Form, Row, Col, Input, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setLoadingStatus } from "../../store/authSlice";
import { updatePassword } from "../../store/services/auth";

interface ISecurityProps {
  disabled?: boolean;
}
const Security: FC<ISecurityProps> = ({ disabled }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.auth);
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    dispatch(setLoadingStatus(true));
    dispatch(updatePassword(values));
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center'}}>
        <Form
          form={form}
          name="Profile Security"
          autoComplete="off"
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          disabled={disabled}
          style={{ width: "100%", maxWidth: '600px' }}
        >
          <Row gutter={12} className="mb-3">
            <Col span={24}>
              <Form.Item
                name="original"
                label="Current Password"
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
            </Col>
            <Col span={24}>
              <Form.Item
                name="password"
                label="New Password"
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
            </Col>
            <Col span={24}>
              <Form.Item
                name="confirm"
                label="Confirm New Password"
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
            </Col>
            <Col span={24}>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  disabled={loading || disabled}
                  block
                >
                  Update Password
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
    </div>
  );
};

export default Security;
