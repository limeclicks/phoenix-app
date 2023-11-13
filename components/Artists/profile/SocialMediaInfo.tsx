import { Button, Col, Form, Input, Row } from "antd";
import React, { useEffect } from 'react';
import { regex } from '../../../utils/helpers';
import { updateArtistProfile } from "../../../store/services/auth";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";

const SocialMediaInfo = () => {
  const { user, loading } = useSelector((state: RootState) => {
    return state.auth;
  });
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  useEffect(() => {
    if(user) {
      form.setFieldsValue({
        tiktokLink: user.tiktokLink,
        facebookLink: user.facebookLink,
        instagramLink: user.instagramLink,
        twitterLink: user.twitterLink,
        webLink: user.webLink
      });
    }
  }, [user]);

  const handleOnFinish = () => {
    form.validateFields().then((values) => {
      //@ts-ignore
      dispatch(updateArtistProfile(values));
    });
  };

  return (
    <Form
      form={form}
      name="artist-profile"
      layout="vertical"
    >
      <Row gutter={12}>
        <Col span={12}>
        <Form.Item
          name="tiktokLink"
          rules={[
            {
              pattern: regex.linkValidationRegex,
              message: "Link is not valid",
            },
          ]}
          label={`Tiktok Link`}
          hasFeedback
        >
          <Input placeholder={`Tiktok Link`} />
        </Form.Item>
        </Col>
        <Col span={12}>
        <Form.Item
          name="twitterLink"
          rules={[
            {
              pattern: regex.linkValidationRegex,
              message: "Link is not valid",
            },
          ]}
          label={`Twitter Link`}
          hasFeedback
        >
          <Input placeholder={`Twitter Link`} />
        </Form.Item>
        </Col>
      </Row>
      <Row gutter={12}>
        <Col span={12}>
          <Form.Item
            name="facebookLink"
            rules={[
              {
                pattern: regex.linkValidationRegex,
                message: "Facebook Link is not valid",
              },
            ]}
            label={`Facebook Link Link`}
            hasFeedback
          >
            <Input placeholder={`Facebook Link`} />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="instagramLink"
            rules={[
              {
                pattern: regex.linkValidationRegex,
                message: "Instagram Link is not valid",
              },
            ]}
            label={`Instagram Link Link`}
            hasFeedback
          >
            <Input placeholder={`Instagram Link`} />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12}>
        <Col span={12}>
          <Form.Item
            name="websiteLink"
            rules={[
              {
                pattern: regex.linkValidationRegex,
                message: "Website Link is not valid",
              },
            ]}
            label={`Website Link Link`}
            hasFeedback
          >
            <Input placeholder={`Website Link`} />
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

export default SocialMediaInfo;
