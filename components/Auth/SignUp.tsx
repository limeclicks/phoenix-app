import React, { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useSelector, useDispatch } from "react-redux";
import Link from "next/link";
import { Alert, Row, Col, Button, Form, Input, Select } from "antd";
import signup from "../../styles/Signup.module.scss";
import { setLoadingStatus } from "../../store/authSlice";
import { signUp, validateEmailUniqueness } from "../../store/services/auth";
import { AppDispatch, RootState } from "../../store";

interface IProps {
  changeForm: (type: string) => void;
  onClose?: () => void; // Add this prop
}

const Option = Select.Option;

const SignUp = ({ changeForm, onClose }: IProps) => {
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [isRecaptchaVerified, setIsRecaptchaVerified] = useState(false);

  const contentTypeOptions = [
    { label: "Ads", value: "Ads" },
    { label: "Branded Content", value: "Branded Content" },
    { label: "Films", value: "Films" },
    { label: "Editorials / News", value: "Editorials / News" },
    { label: "TV Programs Or Promos", value: "TV Programs Or Promos" },
    { label: "Radio Shows / Podcast", value: "Radio Shows / Podcast" },
    {
      label: "Wedding / Live Event Slideshow Or Video",
      value: "Wedding / Live Event Slideshow Or Video",
    },
    { label: "Student / Personal Video", value: "Student / Personal Video" },
    { label: "Vlog", value: "Vlog" },
  ];

  const onFinish = (values: any) => {
    dispatch(setLoadingStatus(true));
    const recaptchaValue = recaptchaRef.current?.getValue();
    const payload = { ...values, recaptcha: recaptchaValue };
    // @ts-ignore
    dispatch(signUp(payload));
    // @ts-ignore
    window.fpr("referral", { email: payload.email });
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const onRecaptchaChange = (value: string | null) => {
    setIsRecaptchaVerified(!!value);
  };

  return (
    <>
      <div className={signup.signupWrapper}>
        <div className={signup.signupHeading}>
          <div className={signup.useEmail}>
            <div className={signup.formwrapper}>
              {/* Add close button here */}
              <button
                className={signup.closeBtn}
                onClick={onClose}
                type="button"
              >
                ×
              </button>

              <div className={signup.useEmail}>
                <div className={signup.formHeader}>
                  <h2 style={{ borderBottom: "none" }}>Create Account</h2>
                </div>
                <div className={signup.wrapper}>
                  <Form
                    name="signup"
                    // layout="inline"
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete="off"
                  >
                    <Row
                      gutter={12}
                      className=""
                      style={{ marginBottom: "1rem" }}
                    >
                      <Col span={12}>
                        <Form.Item
                          name="firstName"
                          className=""
                          rules={[
                            {
                              required: true,
                              message: "Please enter first name!",
                            },
                          ]}
                          hasFeedback
                        >
                          <Input placeholder="First Name" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name="lastName"
                          rules={[
                            {
                              required: true,
                              message: "Please enter last name!",
                            },
                          ]}
                          hasFeedback
                        >
                          <Input placeholder="Last Name" />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Row
                      gutter={12}
                      className=""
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
                            { required: true, message: "Please enter E-mail!" },
                            { validator: validateEmailUniqueness() },
                          ]}
                          hasFeedback
                        >
                          <Input placeholder="Email" />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Row
                      gutter={12}
                      className=""
                      style={{ marginBottom: "1rem" }}
                    >
                      <Col span={12}>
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
                      <Col span={12}>
                        <Form.Item
                          name="confirm"
                          dependencies={["password"]}
                          hasFeedback
                          rules={[
                            {
                              required: true,
                              message: "Please confirm your password!",
                            },
                            ({ getFieldValue }) => ({
                              validator(_, value) {
                                if (
                                  !value ||
                                  getFieldValue("password") === value
                                ) {
                                  return Promise.resolve();
                                }
                                return Promise.reject(
                                  new Error("password do not match!")
                                );
                              },
                            }),
                          ]}
                        >
                          <Input.Password placeholder="Confirm password" />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Form.Item
                      name="typeOfContent"
                      // rules={[{ required: true, message: "Please enter type of content you create?" }]}
                      className="type-of-content-select"
                    >
                      <Select
                        placeholder="What type of content do you create?"
                        allowClear
                      >
                        {contentTypeOptions.map((option) => {
                          return (
                            <Option value={option.value} key={option.value}>
                              {option.label}
                            </Option>
                          );
                        })}
                      </Select>
                    </Form.Item>

                    {error !== "" && (
                      <Row
                        gutter={12}
                        //  className="mt-2"
                        style={{ marginTop: "0.5rem" }}
                      >
                        <Col span={24}></Col>
                        <Alert
                          message={error}
                          type="error"
                          style={{ width: "100%" }}
                          showIcon
                        />
                      </Row>
                    )}
                    <Row
                      gutter={12}
                      // className="mt-2 mb-0"
                      style={{ marginTop: "0.5rem", marginBottom: "0rem" }}
                    >
                      <Col span={24}>
                        <Form.Item>
                          <div className={signup.recaptchaWrapper}>
                            <ReCAPTCHA
                              ref={recaptchaRef}
                              sitekey={process.env.NEXT_PUBLIC_GOOGLE_RECAPTCHA}
                              onChange={onRecaptchaChange}
                            />
                          </div>
                        </Form.Item>
                      </Col>
                    </Row>

                    <Row gutter={12}>
                      <Col span={24}>
                        <Form.Item>
                          {/* @ts-ignore */}
                          <Button
                            type="primary"
                            htmlType="submit"
                            className="pop-up-submit"
                            loading={loading}
                            disabled={!isRecaptchaVerified}
                          >
                            Sign Up
                          </Button>
                        </Form.Item>
                      </Col>
                    </Row>
                  </Form>
                </div>
              </div>
              <div className={signup.existingAccount}>
                {/* <div className={signup.or}>
                  <span>OR</span>
                </div>
                <div className={signup.socialBtn}>
                  <a
                    href="javascript:void(0)" className={signup.google + ' ' + signup.signupBtn}
                  >
                    <div>
                      <div className={signup.icon}></div>
                      <span>Continue with Google</span>
                    </div>
                  </a>
                </div> */}
                <div>
                  {/* @ts-ignore */}
                  <p>
                    Already have an account?
                    <a
                      onClick={(e) =>
                        // @ts-ignore
                        changeForm("in")
                      }
                    >
                      Sign in
                    </a>
                  </p>
                </div>
              </div>
              <div className={signup.privacy}>
                {/* By creating an account you agree to Audiosocket’s{" "}
                <TermsConditionsLink /> and{" "} <PrivacyPolicyLink />.          */}
                <Link href={"/termsconditions"}>Terms of Use</Link> and{" "}
                <Link href={"/privacypolicy"}>Privacy Policy.</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
