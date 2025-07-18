import { Button, Col, Form, Input, Row } from "antd";
import React, { useEffect } from "react";
import { regex } from "../../../utils/helpers";
import { updateArtistProfile } from "../../../store/services/auth";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store";
import {
  existingProfile,
  updateProfile,
} from "../../../store/services/profile";
import { ProfileTabs, setActiveTab } from "../../../store/artistSlice";
import { useRouter } from "next/router";
import { toast } from "react-toastify";
import { isEmpty } from "lodash";

const SocialMediaInfo = ({ activeTab }) => {
  const { query } = useRouter();
  const profile_id = query.id;

  console.log("getting id in social media info", profile_id);

  // const { user, loading, collaborator } = useSelector((state: RootState) => {
  //   return state.auth;
  // });
  const dispatch = useDispatch<AppDispatch>();

  const [form] = Form.useForm();

  // getting profile response id
  const current_id = useSelector((state: RootState) => {
    return state.profile?.current?._id;
  });
  console.log("current id testing in social media", current_id);

  useEffect(() => {
    if (profile_id) {
      //@ts-ignore
      dispatch(existingProfile(profile_id));
    }
  }, [profile_id]);

  const currentProfileData = useSelector((state: RootState) => {
    return state.profile.current;
  });

  useEffect(() => {
    if (profile_id) {
      form.setFieldsValue({
        tiktokLink: currentProfileData?.tiktokLink,
        facebookLink: currentProfileData?.facebookLink,
        instagramLink: currentProfileData?.instagramLink,
        twitterLink: currentProfileData?.twitterLink,
        webLink: currentProfileData?.websiteLink,
      });
    }
  }, [currentProfileData, activeTab]);

  const handleOnFinish = () => {
    form.validateFields().then((values) => {
      const { artistName, ...rest } = values;

      // Filter out undefined, null, or empty strings
      const updateData = Object.entries(rest).reduce((acc, [key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          acc[key] = value;
        }
        return acc;
      }, {} as Record<string, any>);

      const id = profile_id || current_id;
      if (!id) {
        toast.error("Profile ID is missing!");
        return;
      }

      if (isEmpty(updateData)) {
        dispatch(setActiveTab(ProfileTabs.Contact));
        return true;
      }

      dispatch(updateProfile({ id, data: updateData }))
        .unwrap()
        .then(() => {
          // toast.success("Profile updated successfully");
          dispatch(setActiveTab(ProfileTabs.Contact));
        })
        .catch(() => {
          toast.error("Profile update failed");
        });
    });
  };

  return (
    <Form
      form={form}
      name="artist-profile"
      layout="vertical"
      className="profile-form-vertical"
    // disabled={collaborator ? !collaborator?.invite?.canModify : false}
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
            name="websiteLink"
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
        // disabled={
        //   loading || collaborator ? !collaborator?.invite?.canModify : false
        // }
        >
          Save
        </Button>
      </Form.Item>
    </Form>
  );
};

export default SocialMediaInfo;
