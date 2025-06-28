import React, { FC, useState, useEffect } from "react";
import { Form, Row, Col, Input, Button, Modal, Skeleton, message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { InfoCircleOutlined } from "@ant-design/icons";
import { getChannels, createChannel, updateChannel, removeChannel } from "../../store/services/channel";

const Channels = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.auth);
  const channels = useSelector((state: RootState) => state.channels.channels);
  const [apiLoading, setApiLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [originalValues, setOriginalValues] = useState<any>({});

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const onFinish = async (values: any) => {
    setFormLoading(true);
    try {
      const channelIds = [values.channelId1, values.channelId2, values.channelId3].filter(Boolean);

      // Handle create operations for new channels
      for (let i = 0; i < channelIds.length; i++) {
        const channelId = channelIds[i];
        const originalChannel = channels[i];

        if (!originalChannel) {
          // Create new channel
          await dispatch(createChannel(channelId)).unwrap();
        } else if (originalChannel.channel !== channelId) {
          // Update existing channel
          await dispatch(updateChannel({ id: originalChannel._id, channel: channelId })).unwrap();
        }
      }

      // Handle remove operations for removed channels
      for (let i = channelIds.length; i < channels.length; i++) {
        const channelToRemove = channels[i];
        if (channelToRemove) {
          await dispatch(removeChannel(channelToRemove._id)).unwrap();
        }
      }

      message.success("Channels updated successfully!");
      // Refresh channels after operations
      dispatch(getChannels());
    } catch (error) {
      message.error("Failed to update channels. Please try again.");
      console.error("Channel update error:", error);
    } finally {
      setFormLoading(false);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  useEffect(() => {
    setApiLoading(true);
    dispatch(getChannels())
      .unwrap()
      .finally(() => setApiLoading(false));
  }, [dispatch]);

  // Update form when channels are loaded
  useEffect(() => {
    if (channels && channels.length > 0) {
      const formValues: any = {};
      channels.forEach((channel, index) => {
        if (index < 3) {
          formValues[`channelId${index + 1}`] = channel.channel;
        }
      });
      setOriginalValues(formValues);
      form.setFieldsValue(formValues);
    } else {
      form.resetFields();
      setOriginalValues({});
    }
  }, [channels, form]);

  return (
    <div className="security-form-area">
      {apiLoading ? (
        <Skeleton active paragraph={{ rows: 3 }} />
      ) :
        <Form
          form={form}
          name="YouTubeChannels"
          autoComplete="off"
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          style={{ width: "100%", maxWidth: '600px' }}
        >
          <Row gutter={12} className="mb-3">
            <Col span={24}>
              <h4 className="profileInput">
                YouTube Channel ID 1
                <InfoCircleOutlined
                  className="info"
                  onClick={showModal}
                  style={{ marginLeft: '8px', cursor: 'pointer' }}
                />
              </h4>
              <Form.Item
                name="channelId1"
                rules={[
                  {
                    required: true,
                    message: "Please input the first YouTube Channel ID!",
                  },
                  {
                    pattern: /^UC[a-zA-Z0-9_-]{22}$/,
                    message: "Please enter a valid YouTube channel ID (starts with UC followed by 22 characters). For more information, click the info icon.",
                  },
                ]}
                hasFeedback
              >
                <Input placeholder="Enter YouTube Channel ID (e.g., UC_x5XG1OV2P6uZZ5FSM9Ttw)" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <h4 className="profileInput">
                YouTube Channel ID 2 (Optional)
                <InfoCircleOutlined
                  className="info"
                  onClick={showModal}
                  style={{ marginLeft: '8px', cursor: 'pointer' }}
                />
              </h4>
              <Form.Item
                name="channelId2"
                rules={[
                  {
                    required: false,
                  },
                  {
                    pattern: /^UC[a-zA-Z0-9_-]{22}$/,
                    message: "Please enter a valid YouTube channel ID (starts with UC followed by 22 characters). For more information, click the info icon.",
                  },
                ]}
                hasFeedback
              >
                <Input placeholder="Enter YouTube Channel ID (optional)" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <h4 className="profileInput">
                YouTube Channel ID 3 (Optional)
                <InfoCircleOutlined
                  className="info"
                  onClick={showModal}
                  style={{ marginLeft: '8px', cursor: 'pointer' }}
                />
              </h4>
              <Form.Item
                name="channelId3"
                rules={[
                  {
                    required: false,
                  },
                  {
                    pattern: /^UC[a-zA-Z0-9_-]{22}$/,
                    message: "Please enter a valid YouTube channel ID (starts with UC followed by 22 characters). For more information, click the info icon.",
                  },
                ]}
                hasFeedback
              >
                <Input placeholder="Enter YouTube Channel ID (optional)" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={formLoading}
                  disabled={formLoading}
                  block
                >
                  {channels && channels.length > 0 ? "Update Channel IDs" : "Save Channel IDs"}
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      }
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
    </div>
  );
};

export default Channels;
