import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Alert, Row, Col, Button, Form, Input } from "antd";
import login from "../../styles/Login.module.scss";
import { AppDispatch, RootState } from "../../store";
import { signIn } from "../../store/services/auth";
import { setLoadingStatus } from "../../store/authSlice";
import { useRouter } from "next/router";

interface IProps {
  changeForm: (type: string) => void;
  onClose?: () => void; // Add this prop
}

const SignIn = ({ changeForm, onClose }: IProps) => {
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const { store } = useSelector((state: RootState) => state.stores);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const onFinish = (values: any) => {
    dispatch(setLoadingStatus(true));
    //@ts-ignore
    dispatch(
      signIn({
        username: values.email,
        password: values.password,
        onSuccess: handleSuccess,
      })
    );
  };

  const handleSuccess = (redirectTo = "") => {
    if (redirectTo) {
      router.push(redirectTo);
    }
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
              <h1>Sign In </h1>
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
                  <Row gutter={12} className="mb-10">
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
                        name="password"
                        rules={[
                          {
                            required: true,
                            message: "Please input your password!",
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

                  <div
                    className="Login_forgotPassword__Gbiuz"
                    style={{
                      width: "100%",
                      textAlign: "right",
                      paddingRight: "20px",
                      textDecoration: "underline",
                    }}
                  >
                    {/* @ts-ignore */}
                    <a onClick={(e) => changeForm("forget")}>
                      Forgot password?
                    </a>
                  </div>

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
                          Sign In
                        </Button>
                      </Form.Item>
                    </Col>
                  </Row>
                </Form>
              </div>
              {store && store.internal ? (
                <></>
              ) : (
                <p>
                  Don’t have an account yet?
                  {/* @ts-ignore */}
                  <a onClick={(e) => changeForm("up")}>Sign up</a>
                </p>
              )}
            </div>

            {/* <div className={login.existingAccount}>
              <div className={login.or}>
                <span>OR</span>
              </div>
              <h2>Use an existing account</h2>
              <div className={login.socialBtn}>
                <a href="javascript:void(0)" className={login.google + ' ' + login.loginBtn}
                // onClick={handleGmailLogin}
                >
                  <div>
                    <div className={login.icon}></div>
                    <span>Continue with Google</span>
                  </div>
                </a>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
