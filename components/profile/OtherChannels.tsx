import React, { useEffect } from "react";
import { Form, Row, Col, Input, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setLoadingStatus } from "../../store/authSlice";
import { updateProfile } from "../../store/services/auth";

const OtherChannels = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading } = useSelector((state: RootState) => state.auth);

  const onFinish = (values: any) => {
    dispatch(setLoadingStatus(true));
    dispatch(updateProfile(values));
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <>
      {user && (
        <Form
          name="Social Media Channels"
          layout="vertical"
          autoComplete="off"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          initialValues={{ ...user }}
        >
          {/* Primary Social Media Channels */}
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <h4 className="profileInput">Facebook</h4>
              <Form.Item
                name="facebook"
                rules={[
                  {
                    pattern: /^(https?:\/\/)?(www\.)?facebook\.com\/[a-zA-Z0-9.]+$/,
                    message: "Please enter a valid Facebook URL",
                  },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="https://facebook.com/username"
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <h4 className="profileInput">Instagram</h4>
              <Form.Item
                name="instagram"
                rules={[
                  {
                    pattern: /^(https?:\/\/)?(www\.)?instagram\.com\/[a-zA-Z0-9._]+\/?$/,
                    message: "Please enter a valid Instagram URL",
                  },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="https://instagram.com/username"
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <h4 className="profileInput">TikTok</h4>
              <Form.Item
                name="tiktok"
                rules={[
                  {
                    pattern: /^(https?:\/\/)?(www\.)?tiktok\.com\/@[a-zA-Z0-9._]+\/?$/,
                    message: "Please enter a valid TikTok URL",
                  },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="https://tiktok.com/@username"
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <h4 className="profileInput">Twitch</h4>
              <Form.Item
                name="twitch"
                rules={[
                  {
                    pattern: /^(https?:\/\/)?(www\.)?twitch\.tv\/[a-zA-Z0-9_]{4,25}$/,
                    message: "Please enter a valid Twitch URL",
                  },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="https://twitch.tv/username"
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <h4 className="profileInput">Discord</h4>
              <Form.Item
                name="discord"
                rules={[
                  {
                    pattern: /^[a-zA-Z0-9_]{3,32}#[0-9]{4}$/,
                    message: "Please enter a valid Discord username (e.g., username#1234)",
                  },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="username#1234"
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <h4 className="profileInput">Podcast</h4>
              <Form.Item
                name="podcast"
                rules={[
                  {
                    pattern: /^https?:\/\/.+/,
                    message: "Please enter a valid podcast URL",
                  },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="https://your-podcast-url.com"
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col xs={24} sm={24}>
              <h4 className="profileInput">Website</h4>
              <Form.Item
                name="website"
                rules={[
                  {
                    pattern: /^https?:\/\/.+/,
                    message: "Please enter a valid website URL",
                  },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="https://your-website.com"
                />
              </Form.Item>
            </Col>
          </Row>

          {/* Submit Button */}
          <Row gutter={12}>
            <Col span={24}>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="pop-up-submit"
                  loading={loading}
                >
                  Save
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      )}
    </>
  );
};

export default OtherChannels;
