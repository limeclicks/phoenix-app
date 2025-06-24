import React, { useEffect } from "react";
import { Form, Row, Col, Input, Button, Modal } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setLoadingStatus } from "../../store/authSlice";
import { updateProfile } from "../../store/services/auth";
import userStyle from "../../styles/User.module.scss";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

const ProfileForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading } = useSelector((state: RootState) => state.auth);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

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
          {user?.appSumoSubStatus ? null :
            <>
              <Row gutter={12} className="mb-3">
                <Col span={12}>
                  <h4 className="profileInput">Phone Number</h4>

                  <Form.Item name="phone">
                    <Input className="inputProfile" placeholder="Enter phone" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <h4 className="profileInput">Organization</h4>
                  <Form.Item
                    name="organization"
                  // rules={[{ required: true, message: 'Please enter Company name!' }]}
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
                  <Form.Item name="country">
                    <Input className="inputProfile" placeholder="Enter country" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <h4 className="profileInput">City</h4>
                  <Form.Item name="city">
                    <Input className="inputProfile" placeholder="Enter city" />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={12} className="mb-3">
                <Col span={12}>
                  <h4 className="profileInput">Address</h4>
                  <Form.Item name="address">
                    <Input className="inputProfile" placeholder="Enter here" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <h4 className="profileInput">Postal code</h4>
                  <Form.Item name="postal">
                    <Input className="inputProfile" placeholder="Enter code" />
                  </Form.Item>
                </Col>
              </Row>
            </>}
          {/* <Row gutter={12} className="mb-3">
            <Col span={24}>
              <h4 className="profileInput">
                Youtube Channel ID
                <a className={userStyle.info} onClick={showModal} style={{ marginLeft: '8px' }}></a>
              </h4>
              <Form.Item
                name="youtubeUrl"
                rules={[
                  {
                    pattern: /^UC[a-zA-Z0-9_-]{22}$/,
                    message: "Please enter a valid YouTube channel ID (starts with UC followed by 22 characters). For more information, click the info icon.",
                  },
                ]}
              >
                <Input className="inputProfile" placeholder="Enter YouTube channel ID" />
              </Form.Item>
            </Col>
          </Row> */}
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

      <Modal
        title="How to Find Your YouTube Channel ID"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={[
          <Button key="close" onClick={handleCancel}>
            Close
          </Button>
        ]}
        width={800}
        centered
      >
        <div className="mb-4">
          <p style={{ fontSize: '16px', marginBottom: '16px' }}>Follow these steps to find your YouTube channel ID:</p>
          <ol style={{
            listStyle: 'none',
            padding: 0,
            counterReset: 'step-counter'
          }}>
            <li style={{
              position: 'relative',
              paddingLeft: '35px',
              marginBottom: '12px',
              counterIncrement: 'step-counter'
            }}>
              <span style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '24px',
                height: '24px',
                backgroundColor: '#c1d72e',
                color: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                {String.fromCharCode(65 + 0)}
              </span>
              Go to your YouTube channel
            </li>
            <li style={{
              position: 'relative',
              paddingLeft: '35px',
              marginBottom: '12px',
              counterIncrement: 'step-counter'
            }}>
              <span style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '24px',
                height: '24px',
                backgroundColor: '#c1d72e',
                color: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                {String.fromCharCode(65 + 1)}
              </span>
              Click more options
            </li>
            <li style={{
              position: 'relative',
              paddingLeft: '35px',
              marginBottom: '12px',
              counterIncrement: 'step-counter'
            }}>
              <span style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '24px',
                height: '24px',
                backgroundColor: '#c1d72e',
                color: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                {String.fromCharCode(65 + 2)}
              </span>
              Locate Share Channel Option
            </li>
            <li style={{
              position: 'relative',
              paddingLeft: '35px',
              marginBottom: '12px',
              counterIncrement: 'step-counter'
            }}>
              <span style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '24px',
                height: '24px',
                backgroundColor: '#c1d72e',
                color: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                {String.fromCharCode(65 + 3)}
              </span>
              Copy the Channel ID
            </li>
          </ol>
        </div>
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
          <iframe
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
            src="https://www.youtube.com/embed/TkrIdtEGTnU"
            title="YouTube video"
            allowFullScreen
          ></iframe>
        </div>
      </Modal>
    </>
  );
};

export default ProfileForm;
