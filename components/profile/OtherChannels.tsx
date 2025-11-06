import React, { useEffect } from "react";
import { Form, Row, Col, Input, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setLoadingStatus } from "../../store/authSlice";
import { updateProfile } from "../../store/services/auth";

const OtherChannels = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading } = useSelector((state: RootState) => state.auth);

  // Function to strip query parameters and hash fragments from URLs
  const cleanUrl = (url: string | undefined): string | undefined => {
    if (!url) return url;
    try {
      const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`);
      return `${urlObj.protocol}//${urlObj.host}${urlObj.pathname}`.replace(/\/$/, '');
    } catch {
      // If URL parsing fails, try simple string manipulation
      return url.split('?')[0].split('#')[0].replace(/\/$/, '');
    }
  };

  const onFinish = (values: any) => {
    // Clean all social media URLs before submitting
    const cleanedValues = {
      ...values,
      facebookLink: cleanUrl(values.facebookLink),
      instagramLink: cleanUrl(values.instagramLink),
      tiktokLink: cleanUrl(values.tiktokLink),
      twitterLink: cleanUrl(values.twitterLink),
      discordLink: cleanUrl(values.discordLink),
      podcastLink: cleanUrl(values.podcastLink),
      webLink: cleanUrl(values.webLink),
    };
    dispatch(setLoadingStatus(true));
    dispatch(updateProfile(cleanedValues));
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
                name="facebookLink"
                rules={[
                  {
                    pattern: /^(https?:\/\/)?(www\.)?facebook\.com\/[a-zA-Z0-9.]+\/?(\?[^\s]*)?$/,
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
                name="instagramLink"
                rules={[
                  {
                    pattern: /^(https?:\/\/)?(www\.)?instagram\.com\/[a-zA-Z0-9._]+\/?(\?[^\s]*)?$/,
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
                name="tiktokLink"
                rules={[
                  {
                    pattern: /^(https?:\/\/)?(www\.)?tiktok\.com\/@[a-zA-Z0-9._]+\/?(\?[^\s]*)?$/,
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
              <h4 className="profileInput">Twitter</h4>
              <Form.Item
                name="twitterLink"
                rules={[
                  {
                    pattern: /^(https?:\/\/)?(www\.)?(twitter\.com|x\.com)\/[a-zA-Z0-9_]{1,15}\/?(\?[^\s]*)?$/,
                    message: "Please enter a valid Twitter/X URL",
                  },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="https://twitter.com/username"
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <h4 className="profileInput">Discord</h4>
              <Form.Item
                name="discordLink"
                rules={[
                  {
                    pattern: /^(https?:\/\/)?(www\.)?(discord\.gg\/|discord\.com\/invite\/)[a-zA-Z0-9]+\/?$/,
                    message: "Please enter a valid Discord invite URL",
                  },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="https://discord.gg/invitecode"
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <h4 className="profileInput">Podcast</h4>
              <Form.Item
                name="podcastLink"
                rules={[
                  {
                    pattern: /^https?:\/\/.+/,
                    message: "Please enter a valid podcast URL",
                  },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="https://your-podcast-link.com"
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col xs={24} sm={24}>
              <h4 className="profileInput">Website</h4>
              <Form.Item
                name="webLink"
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
