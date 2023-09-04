import React from "react";
import {
  Col,
  Modal,
  Row,
  Button,
  notification,
  Form,
  Select,
  Input
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { setSubsCancelPopupStatus } from "../../store/authSlice";
import { updateProfile } from "../../store/services/auth";
import { setNotification } from "../../store/notificationSlice";

const Option = Select.Option;
const { TextArea } = Input;

const SubscriptionCancelPopup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [api, contextHolder] = notification.useNotification();
  const { subsCancelPopup } = useSelector((state: RootState) => state.auth);

  const reasons = [
    { label: "Not Using Features", value: "Not Using Features" },
    { label: "Too Expensive", value: "Too Expensive" },
    { label: "Found an Alternative", value: "Found an Alternative" },
    { label: "Temporary Need", value: "Temporary Need" },
    { label: "Poor Customer Service:", value: "Poor Customer Service:" },
    { label: "Unsatisfactory Experience", value: "Unsatisfactory Experience" },
    {
      label: "Content Lacking",
      value: "Content Lacking"
    },
    { label: "Duplicate Account", value: "Duplicate Account" },
    { label: "Other", value: "Other" }
  ];

  const handleCancel = () => {
    dispatch(setSubsCancelPopupStatus(false));
  };

  const onFinish = (values: any) => {
    dispatch(updateProfile(values));
    dispatch(setSubsCancelPopupStatus(false));
    dispatch(
      setNotification({
        message: "Cancellation Request Successfully Submitted!",
        description:
          "Your subscription cancellation request successfully submitted, within 24-48 hours your subscription will be deactivated. Thank you!",
        type: "success"
      })
    );
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <>
      {contextHolder}
      <Modal
        className="download-modal-pop-up"
        title="Cancel Subscription"
        open={subsCancelPopup}
        footer={false}
        onCancel={handleCancel}
        maskClosable={false}
      >
        <Form
          name="Cancel Form"
          layout="vertical"
          autoComplete="off"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
        >
          <Row gutter={12} className="mb-3">
            <Form.Item
              name="subCancelReason"
              label="Cancellation Reason"
              rules={[
                {
                  required: true,
                  message: "Please select the cancellation reason."
                }
              ]}
              style={{ margin: 0 }}
            >
              <Select placeholder="Select cancellation reason" allowClear>
                {reasons.map((option) => {
                  return (
                    <Option value={option.value} key={option.value}>
                      {option.label}
                    </Option>
                  );
                })}
              </Select>
            </Form.Item>
          </Row>
          <Row gutter={12} className="mb-3">
            <Form.Item name="cancellationFeedback" label="Feedback" style={{ margin: 0 }} >
              <TextArea rows={3} placeholder="Please give us your Feedback" />
            </Form.Item>
          </Row>
          <Row gutter={12}>
            <Col span={24}>
              <Form.Item style={{ margin: 0 }} >
                <Button
                  type="primary"
                  htmlType="submit"
                  className="pop-up-submit"
                >
                  Cancel Subscription
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </>
  );
};

export default SubscriptionCancelPopup;
