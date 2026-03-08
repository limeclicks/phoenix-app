import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Alert, Row, Col, Button, Form, Input } from "antd";
import login from "../../styles/Login.module.scss";
import { AppDispatch, RootState } from "../../store";
import { forget } from "../../store/services/auth";
import { setLoadingStatus } from "../../store/authSlice";

interface IProps {
  changeForm: (type: string) => void;
  onClose?: () => void; // Add this prop
}

const Forget = ({ changeForm, onClose }: IProps) => {
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();

  const onFinish = (values: any) => {
    dispatch(setLoadingStatus(true));
    //@ts-ignore
    dispatch(
      forget({
        email: values.email,
      })
    );
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <>
      <div className={login.loginWrapper}>
        <div className={login.loginHeading}>
          <div className={login.formwrapper}>
            {/* Add close button here */}
            <button className={login.closeBtn} onClick={onClose} type="button">
              ×
            </button>

            <div className={login.formHeader}>
              <h1>Forget Password?</h1>
            </div>
            <div className={login.useEmail}>
              <h2>Use your email address</h2>
              <div className={login.wrapper}>
                <Form
                  name="signup"
                  layout="inline"
                  onFinish={onFinish}
                  onFinishFailed={onFinishFailed}
                  autoComplete="off"
                >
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

                  {error !== "" && (
                    <Row gutter={12}>
                      <Col span={24}>
                        <Alert
                          message={error}
                          type="error"
                          style={{ width: "100%" }}
                          showIcon
                        />
                      </Col>
                    </Row>
                  )}

                  <Row gutter={12}>
                    <Col span={24}>
                      <Form.Item>
                        {/* @ts-ignore */}
                        <Button
                          type="primary"
                          htmlType="submit"
                          className="pop-up-submit"
                          loading={loading}
                        >
                          Send Reset Password Link
                        </Button>
                      </Form.Item>
                    </Col>
                  </Row>
                </Form>
              </div>
              {/* @ts-ignore */}
              <p>
                If you remeber the password?
                <a onClick={(e) => changeForm("in")}>Sign In</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Forget;
