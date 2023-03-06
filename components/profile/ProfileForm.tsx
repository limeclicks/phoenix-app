import React, { useEffect } from "react";
import { Form, Row, Col, Input, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setLoadingStatus } from "../../store/authSlice";
import { updateProfile } from "../../store/services/auth";

const ProfileForm = () => {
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
          name="Profile Info"
          layout="inline"
          autoComplete="off"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          initialValues={{ ...user }}
        >
          <Row gutter={12} className="mb-3">
            <Col span={12}>
              <h4 className="profileInput">First Name</h4>
              <Form.Item
                name="firstName"
                rules={[
                  { required: true, message: "Please enter first name!" },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="Enter your first name"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <h4 className="profileInput">Last Name</h4>
              <Form.Item
                name="lastName"
                rules={[{ required: true, message: "Please enter last name!" }]}
              >
                <Input
                  className="inputProfile"
                  placeholder="Enter your last name"
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12} className="mb-3">
            <Col span={24}>
              <h4 className="profileInput">Email</h4>
              <Form.Item
                name="email"
                rules={[
                  {
                    type: "email",
                    message: "The input is not valid E-mail!",
                  },
                  {
                    required: true,
                    message: "Please enter Your Email!",
                  },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="Enter your email"
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12} className="mb-3">
            <Col span={12}>
              <h4 className="profileInput">Phone Number</h4>

              <Form.Item
                name="phone"
                rules={[
                  {
                    required: true,
                    message: "Please enter Your Phone number !",
                  },
                ]}
              >
                <Input className="inputProfile" placeholder="Enter phone" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <h4 className="profileInput">Organization</h4>
              <Form.Item
                name="organization"
                rules={[
                  { required: true, message: "Please enter Company name!" },
                ]}
              >
                <Input
                  className="inputProfile"
                  placeholder="Enter company name"
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12} className="mb-3">
            <Col span={12}>
              <h4 className="profileInput">Country</h4>
              <Form.Item
                name="country"
                rules={[
                  { required: true, message: "Please enter Country Name!" },
                ]}
              >
                <Input className="inputProfile" placeholder="Enter country" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <h4 className="profileInput">City</h4>
              <Form.Item
                name="city"
                rules={[{ required: true, message: "Please enter City Name" }]}
              >
                <Input className="inputProfile" placeholder="Enter city" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12} className="mb-3">
            <Col span={12}>
              <h4 className="profileInput">Address</h4>
              <Form.Item
                name="address"
                rules={[
                  { required: true, message: "Please enter Your Address !" },
                ]}
              >
                <Input className="inputProfile" placeholder="Enter here" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <h4 className="profileInput">Postal code</h4>
              <Form.Item
                name="postal"
                rules={[
                  { required: true, message: "Please enter Postal Code" },
                ]}
              >
                <Input className="inputProfile" placeholder="Enter code" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12} className="mb-3">
            <Col span={24}>
              <h4 className="profileInput">YouTube URL</h4>
              <Form.Item
                name="youtubeUrl"
                rules={[
                  { required: true, message: "Enter your Youtube Url !" },
                ]}
              >
                <Input className="inputProfile" placeholder="Enter here" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={24}>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="pop-up-submit"
                  loading={loading}
                >
                  Update Profile
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      )}
    </>
  );
};

export default ProfileForm;
