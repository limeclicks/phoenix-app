import React, { useState, useRef, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useSelector, useDispatch } from "react-redux";
import Link from "next/link";
import { Alert, Row, Col, Button, Form, Input } from "antd";
import { setLoadingStatus } from "../../store/authSlice";
import { signUp, validateEmailUniqueness } from "../../store/services/auth";
import type { AppDispatch, RootState } from "../../store";
import styles from "../../styles/Signup.module.scss";
import { useRouter } from "next/router";
import { setNotification } from "../../store/notificationSlice";

const AppsumoSignUp = () => {
  const { user, loading, error } = useSelector((s: RootState) => s.auth);
  const dispatch = useDispatch<AppDispatch>();
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [isRecaptchaVerified, setIsRecaptchaVerified] = useState(false);
  const router = useRouter();
  const { code } = router.query;

  useEffect(() => {
    if (user) {
      dispatch(
        setNotification({
          message: "Already Logged In!",
          description: "You are already logged in.",
          type: "warning",
        })
      );
      router.push(
        '/search?query=[]&sort={"featured":-1,"createdAt":-1}',
        undefined,
        { shallow: true }
      );
    }
  }, [user]);

  if (!router.isReady) {
    return null;
  }

  if (!code) {
    return (
      <div className={styles.signupWrapper}>
        <Alert
          message="No AppSumo license found"
          description="We couldn't detect a valid AppSumo code. Please make sure you signed up through the correct link."
          type="error"
          showIcon
        />
      </div>
    );
  }

  const onFinish = (values: any) => {
    dispatch(setLoadingStatus(true));
    const recaptchaValue = recaptchaRef.current?.getValue();
    const payload = { ...values, recaptcha: recaptchaValue, appSumoCode: code };
    dispatch(signUp(payload) as any).then(() => {
      dispatch(
        setNotification({
          message: "Congratulations!",
          description: "You have successfully activated appsumo subscription.",
          type: "success",
        })
      );

      router.push(
        '/search?query=[]&sort={"featured":-1,"createdAt":-1}',
        undefined,
        { shallow: true }
      );
    });
  };

  const onRecaptchaChange = (value: string | null) => {
    setIsRecaptchaVerified(!!value);
  };

  const onFinishFailed = (info: any) => {
    console.log("Sign‑up failed:", info);
  };

  return (
    <div className={`appsumo-redemption ${styles.signupWrapper}`}>
      <h2
        // className="mb-4"
        style={{ marginBottom: "1.5rem" }}
      >
        Create Account
      </h2>
      <Form
        name="appsumo-signup"
        layout="vertical"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Row gutter={12}>
          <Col span={12}>
            <Form.Item
              name="firstName"
              rules={[{ required: true, message: "First name is required" }]}
              hasFeedback
            >
              <Input placeholder="First Name" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="lastName"
              rules={[{ required: true, message: "Last name is required" }]}
              hasFeedback
            >
              <Input placeholder="Last Name" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="email"
          rules={[
            { type: "email", message: "Invalid E‑mail!" },
            { required: true, message: "Please enter your E‑mail" },
            { validator: validateEmailUniqueness() },
          ]}
          hasFeedback
        >
          <Input placeholder="Email" />
        </Form.Item>

        <Row gutter={12}>
          <Col span={12}>
            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Password is required" },
                { min: 8, message: "Min 8 characters" },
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
                { required: true, message: "Please confirm password" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error("Passwords do not match"));
                  },
                }),
              ]}
            >
              <Input.Password placeholder="Confirm Password" />
            </Form.Item>
          </Col>
        </Row>

        {error && (
          <Alert
            message="No AppSumo license found. Please contact support."
            type="error"
            showIcon
            style={{ marginBottom: 16 }}
          />
        )}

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

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            disabled={!isRecaptchaVerified}
            block
          >
            Sign Up & Activate Subscription
          </Button>
        </Form.Item>
      </Form>

      <p
        // className="mt-2 text-center text-sm"
        style={{ marginTop: "0.5rem", textAlign: "center", fontSize: "14px" }}
      >
        By creating an account you agree to{" "}
        <Link href="/termsconditions">Terms of Use</Link> and{" "}
        <Link href="/privacypolicy">Privacy Policy</Link>.
      </p>
    </div>
  );
};

export default AppsumoSignUp;
