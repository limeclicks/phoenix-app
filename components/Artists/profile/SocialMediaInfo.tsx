import { Button, Col, Form, Input, Row } from "antd";
import React, { useEffect } from "react";
import { regex } from "../../../utils/helpers";
import { updateArtistProfile } from "../../../store/services/auth";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import { updateProfile } from "../../../store/services/profile";

const SocialMediaInfo = ({ activeTab }) => {
  const { user, loading, collaborator } = useSelector((state: RootState) => {
    return state.auth;
  });
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  // getting profile response id
  const current_id = useSelector((state: RootState) => {
    return state.profile?.profiles[0]?._id;
  });
  console.log("current id testing", current_id);

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        tiktokLink: user.tiktokLink,
        facebookLink: user.facebookLink,
        instagramLink: user.instagramLink,
        twitterLink: user.twitterLink,
        webLink: user.webLink,
      });
    }
  }, [user, activeTab]);

  const handleOnFinish = () => {
    form.validateFields().then((values) => {
      const input = {
        ...values,
        id: current_id,
      };
      //@ts-ignore
      // dispatch(updateArtistProfile(input));
      dispatch(updateProfile(input));
    });
  };

  return (
    <Form
      form={form}
      name="artist-profile"
      layout="vertical"
      className="profile-form-vertical"
      disabled={collaborator ? !collaborator?.invite?.canModify : false}
    >
      <Row gutter={[12, 12]}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="tiktokLink"
            rules={[
              {
                pattern: regex.linkValidationRegex,
                message: "Link is not valid",
              },
              {
                pattern: regex.tiktok,
                message: "Not a valid tiktok link",
              },
            ]}
            label={`Tiktok Link`}
            hasFeedback
          >
            <Input placeholder={`Tiktok Link`} />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12}>
          <Form.Item
            name="twitterLink"
            rules={[
              {
                pattern: regex.linkValidationRegex,
                message: "Link is not valid",
              },
              {
                pattern: regex.twitter,
                message: "Not a valid twitter link",
              },
            ]}
            label={`Twitter Link`}
            hasFeedback
          >
            <Input placeholder={`Twitter Link`} />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={[12, 12]}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="facebookLink"
            rules={[
              {
                pattern: regex.linkValidationRegex,
                message: "Facebook Link is not valid",
              },
              {
                pattern: regex.facebook,
                message: "Not a valid facebook link",
              },
            ]}
            label={`Facebook Link`}
            hasFeedback
          >
            <Input placeholder={`Facebook Link`} />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12}>
          <Form.Item
            name="instagramLink"
            rules={[
              {
                pattern: regex.linkValidationRegex,
                message: "Instagram Link is not valid",
              },
              {
                pattern: regex.instagram,
                message: "Not a valid instagram link",
              },
            ]}
            label={`Instagram Link`}
            hasFeedback
          >
            <Input placeholder={`Instagram Link`} />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={[12, 12]}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="webLink"
            rules={[
              {
                pattern: regex.linkValidationRegex,
                message: "Website Link is not valid",
              },
            ]}
            label={`Website Link`}
            hasFeedback
          >
            <Input placeholder={`Website Link`} />
          </Form.Item>
        </Col>
      </Row>
      <Form.Item>
        <Button
          type="primary"
          onClick={handleOnFinish}
          disabled={
            loading || collaborator ? !collaborator?.invite?.canModify : false
          }
        >
          Save
        </Button>
      </Form.Item>
    </Form>
  );
};

export default SocialMediaInfo;
