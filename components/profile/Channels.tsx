import React, { FC, useState, useEffect } from "react";
import { Form, Row, Col, Input, Button, Modal, Skeleton, message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { InfoCircleOutlined } from "@ant-design/icons";
import { getChannels, createChannel, updateChannel, removeChannel } from "../../store/services/channel";

const Channels = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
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
      const operations: Promise<any>[] = [];

      // Create a map of existing channels by their channel ID for easy lookup
      const existingChannelsMap = new Map();
      channels.forEach((channel, index) => {
        existingChannelsMap.set(index, channel);
      });

      // Handle create and update operations for form channels
      for (let i = 0; i < channelIds.length; i++) {
        const channelId = channelIds[i];
        const existingChannel = existingChannelsMap.get(i);

        if (!existingChannel) {
          // Create new channel - no existing channel at this position
          operations.push(dispatch(createChannel(channelId)).unwrap());
        } else if (existingChannel.channel !== channelId) {
          // Update existing channel - channel ID changed
          operations.push(dispatch(updateChannel({ id: existingChannel._id, channel: channelId })).unwrap());
        }
        // If channel exists and ID is the same, no operation needed
      }

      // Handle delete operations for removed channels
      for (let i = channelIds.length; i < channels.length; i++) {
        const channelToRemove = channels[i];
        if (channelToRemove) {
          operations.push(dispatch(removeChannel(channelToRemove._id)).unwrap());
        }
      }

      // Execute all operations in parallel
      if (operations.length > 0) {
        await Promise.all(operations);
      }

      message.success("Channels updated successfully!");

      // Update the original values to match current form state
      const newOriginalValues: any = {};
      channelIds.forEach((channelId, index) => {
        if (channelId) {
          newOriginalValues[`channelId${index + 1}`] = channelId;
        }
      });
      setOriginalValues(newOriginalValues);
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

      // Only update form if the channels data is different from current form values
      // AND if we're not in the middle of a form submission
      const currentFormValues = form.getFieldsValue();
      const hasChanges = Object.keys(formValues).some(key =>
        formValues[key] !== currentFormValues[key]
      );

      // Check if the current form values match what we expect after a successful submission
      const expectedFormValues = { ...originalValues };
      const formMatchesExpected = Object.keys(expectedFormValues).every(key =>
        currentFormValues[key] === expectedFormValues[key]
      );

      // Only update if there are actual changes AND the form doesn't match our expected state
      // This prevents overwriting the form when channels have been intentionally removed
      if (hasChanges && !formMatchesExpected && !formLoading) {
        setOriginalValues(formValues);
        form.setFieldsValue(formValues);
      }
    } else if (channels && channels.length === 0) {
      // If no channels exist, clear the form only if we're not loading
      if (!formLoading) {
        form.resetFields();
        setOriginalValues({});
      }
    }
  }, [channels, form, originalValues, formLoading]);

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

            {user?.planType === 'commercial' ?
              <>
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
              </>
              : <></>}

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
