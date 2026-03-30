import React, { useState, useEffect } from "react";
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

  // Normalize to a UC… channel id if a URL is pasted
  const extractChannelId = (raw?: string) => {
    if (!raw) return undefined;
    const s = String(raw).trim();
    const urlMatch = s.match(
      /(?:https?:\/\/)?(?:www\.)?youtube\.com\/channel\/(UC[a-zA-Z0-9_-]{22})/i
    );
    if (urlMatch) return urlMatch[1];
    const idMatch = s.match(/^(UC[a-zA-Z0-9_-]{22})$/);
    return idMatch ? idMatch[1] : undefined;
  };

  // Initial fetch
  useEffect(() => {
    setApiLoading(true);
    dispatch(getChannels())
      .unwrap()
      .finally(() => setApiLoading(false));
  }, [dispatch]);

  // Keep form in sync with store (guarded to avoid loops)
  useEffect(() => {
    if (!channels) return;

    // Build normalized values for first 3 slots
    const normalized: Record<string, string | undefined> = {
      channelId1: extractChannelId(channels?.[0]?.channel),
      channelId2: extractChannelId(channels?.[1]?.channel),
      channelId3: extractChannelId(channels?.[2]?.channel),
    };

    // Compare with current form state and only set when different
    const current = form.getFieldsValue(["channelId1", "channelId2", "channelId3"]);

    // Helper to strip empty/undefined so we don't toggle endlessly on empties
    const clean = (obj: Record<string, any>) =>
      Object.fromEntries(
        Object.entries(obj).filter(
          ([, v]) => v !== undefined && v !== null && String(v).trim() !== ""
        )
      );

    const changed =
      JSON.stringify(clean(current)) !== JSON.stringify(clean(normalized));

    if (changed && !formLoading) {
      form.setFieldsValue(normalized);
    }

    // If the store has zero channels, clear the form (once)
    if (!formLoading && channels.length === 0) {
      form.resetFields(["channelId1", "channelId2", "channelId3"]);
    }
  }, [channels, form, formLoading]);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  const onFinish = async (values: any) => {
    setFormLoading(true);
    try {
      // Normalize submitted values
      const submittedIds = [
        extractChannelId(values.channelId1),
        extractChannelId(values.channelId2),
        extractChannelId(values.channelId3),
      ].filter(Boolean) as string[];

      const operations: Promise<any>[] = [];

      // Existing channels by index (normalized)
      const existingByIndex: Array<{ _id: string; channel: string } | undefined> =
        [channels?.[0], channels?.[1], channels?.[2]];

      // Create / Update
      for (let i = 0; i < 3; i++) {
        const newId = submittedIds[i]; // may be undefined for empty trailing slots
        const existing = existingByIndex[i];

        const existingIdNorm = extractChannelId(existing?.channel);

        if (!existing && newId) {
          // create new at this "slot"
          operations.push(dispatch(createChannel(newId)).unwrap());
        } else if (existing && newId && existingIdNorm !== newId) {
          // update changed id
          operations.push(
            dispatch(updateChannel({ id: (existing as any)._id, channel: newId })).unwrap()
          );
        } else if (existing && !newId) {
          // this slot was cleared -> remove existing
          operations.push(dispatch(removeChannel((existing as any)._id)).unwrap());
        }
      }

      // If there are more than 3 saved channels for some reason, remove extras
      if (channels.length > 3) {
        for (let i = 3; i < channels.length; i++) {
          const extra = channels[i];
          if (extra?._id) {
            operations.push(dispatch(removeChannel(extra._id)).unwrap());
          }
        }
      }

      if (operations.length) {
        await Promise.all(operations);
      }

      message.success("Channels updated successfully!");

      // Optionally refresh list from server to ensure UI reflects canonical state
      await dispatch(getChannels()).unwrap();
    } catch (error) {
      console.error("Channel update error:", error);
      message.error("Failed to update channels. Please try again.");
    } finally {
      setFormLoading(false);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="security-form-area">
      {apiLoading ? (
        <Skeleton active paragraph={{ rows: 3 }} />
      ) : (
        <Form
          form={form}
          name="YouTubeChannels"
          autoComplete="off"
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          style={{ width: "100%", maxWidth: "600px" }}
        >
          <Row gutter={12} className="mb-3">
            <Col span={24}>
              <h4 className="profileInput">
                YouTube Channel ID 1
                <InfoCircleOutlined
                  className="info"
                  onClick={showModal}
                  style={{ marginLeft: "8px", cursor: "pointer" }}
                />
              </h4>
              <Form.Item
                name="channelId1"
                rules={[
                  { required: true, message: "Please input the first YouTube Channel ID!" },
                  {
                    pattern: /^UC[a-zA-Z0-9_-]{22}$/,
                    message:
                      "Please enter a valid YouTube channel ID (starts with UC followed by 22 characters). For more information, click the info icon.",
                  },
                ]}
                hasFeedback
              >
                <Input placeholder="Enter YouTube Channel ID (e.g., UC_x5XG1OV2P6uZZ5FSM9Ttw)" />
              </Form.Item>
            </Col>

            {user?.planType === "personal" || user?.planType === "commercial" ? (
              <>
                <Col span={24}>
                  <h4 className="profileInput">
                    YouTube Channel ID 2 (Optional)
                    <InfoCircleOutlined
                      className="info"
                      onClick={showModal}
                      style={{ marginLeft: "8px", cursor: "pointer" }}
                    />
                  </h4>
                  <Form.Item
                    name="channelId2"
                    rules={[
                      { required: false },
                      {
                        pattern: /^UC[a-zA-Z0-9_-]{22}$/,
                        message:
                          "Please enter a valid YouTube channel ID (starts with UC followed by 22 characters). For more information, click the info icon.",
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
                      style={{ marginLeft: "8px", cursor: "pointer" }}
                    />
                  </h4>
                  <Form.Item
                    name="channelId3"
                    rules={[
                      { required: false },
                      {
                        pattern: /^UC[a-zA-Z0-9_-]{22}$/,
                        message:
                          "Please enter a valid YouTube channel ID (starts with UC followed by 22 characters). For more information, click the info icon.",
                      },
                    ]}
                    hasFeedback
                  >
                    <Input placeholder="Enter YouTube Channel ID (optional)" />
                  </Form.Item>
                </Col>
              </>
            ) : null}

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
      )}

      <Modal
        title="How to Find Your YouTube Channel ID"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={[
          <Button key="close" onClick={handleCancel}>
            Close
          </Button>,
        ]}
        width={800}
        centered
        maskClosable={false}
      >
        <div className="mb-4">
          <p style={{ fontSize: "16px", marginBottom: "16px" }}>
            Follow these steps to find your YouTube channel ID:
          </p>
          <ol
            style={{
              listStyle: "none",
              padding: 0,
              counterReset: "step-counter",
            }}
          >
            <li
              style={{
                position: "relative",
                paddingLeft: "35px",
                marginBottom: "12px",
                counterIncrement: "step-counter",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: "24px",
                  height: "24px",
                  backgroundColor: "#c1d72e",
                  color: "white",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                {String.fromCharCode(65 + 0)}
              </span>
              Go to your YouTube channel
            </li>
            <li
              style={{
                position: "relative",
                paddingLeft: "35px",
                marginBottom: "12px",
                counterIncrement: "step-counter",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: "24px",
                  height: "24px",
                  backgroundColor: "#c1d72e",
                  color: "white",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                {String.fromCharCode(65 + 1)}
              </span>
              Click more options
            </li>
            <li
              style={{
                position: "relative",
                paddingLeft: "35px",
                marginBottom: "12px",
                counterIncrement: "step-counter",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: "24px",
                  height: "24px",
                  backgroundColor: "#c1d72e",
                  color: "white",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                {String.fromCharCode(65 + 2)}
              </span>
              Locate Share Channel Option
            </li>
            <li
              style={{
                position: "relative",
                paddingLeft: "35px",
                marginBottom: "12px",
                counterIncrement: "step-counter",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: "24px",
                  height: "24px",
                  backgroundColor: "#c1d72e",
                  color: "white",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                {String.fromCharCode(65 + 3)}
              </span>
              Copy the Channel ID
            </li>
          </ol>
        </div>
        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden" }}>
          <iframe
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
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
